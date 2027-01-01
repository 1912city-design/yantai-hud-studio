import { STORIES, UNSEEN_VICTORIAN_JSON, STRESS_PRESETS } from './data/stories.js';
import { getSceneSvg, getPortraitSvg, renderArtworkHtml } from './art/illustrations.js';
import {
  SLOT_KEYS,
  SLOT_META,
  LAYOUT_MODES,
  THEME_CATALOG,
  cloneSlots,
  getThemeSlots,
  computeSlotHashes,
  diffSlotHashes,
  applySlotPatches,
  parseNaturalLanguageInstruction,
  requestLLMPatch,
  analyzeUnseenStory,
} from './engine/patchEngine.js';
import {
  buildStandaloneHtml,
  buildSillyTavernCss,
  buildSlotConfigJson,
  buildCommissionBrief,
} from './engine/exportEngine.js';

const QUICK_PROMPTS = [
  '把对白框改成暗底描金',
  '给立绘加拍立得相框并放大到112%',
  '选项改成双列圆角卡片',
  '顶部状态栏压缩成极简半透明',
  '状态条改成刻度分段仪表并增强高光',
  '把背景暗角拉深并略微虚化',
  '把道具栏改成物证档案标签并开启紧凑显示',
  '放大字号并将主强调色改成古铜鎏金',
];

const CN_NUMERALS = ['壹', '贰', '叁', '肆', '伍', '陆'];

/**
 * Application State
 */
const state = {
  stories: { ...STORIES },
  activeStoryId: 'changan',
  activeThemeId: 'scroll-gold',
  viewport: 'desktop', // 'desktop' | 'mobile'
  activeTab: 'analyze', // 'analyze' | 'refine' | 'slots'
  stressDrawerOpen: false,
  stressPreset: 'normal',
  mobileStatsOpen: false,

  // Playable runtime copy of story data (mutated by gameplay & stress tester)
  runtime: null,

  // Immutable 8-slot history stack for Undo/Redo
  history: [],
  historyIndex: -1,

  // Chat transcript for Tab 2
  chatMessages: [],
};

// DOM References
const els = {
  storySelect: document.getElementById('storySelect'),
  topThemePills: document.getElementById('topThemePills'),
  vpDesktopBtn: document.getElementById('vpDesktopBtn'),
  vpMobileBtn: document.getElementById('vpMobileBtn'),
  stressDrawerBtn: document.getElementById('stressDrawerBtn'),
  stressDrawer: document.getElementById('stressDrawer'),
  stressPresets: document.getElementById('stressPresets'),
  stressSliders: document.getElementById('stressSliders'),
  overflowDiag: document.getElementById('overflowDiag'),
  stageCanvas: document.getElementById('stageCanvas'),
  hudStage: document.getElementById('hudStage'),
  stageStatusLeft: document.getElementById('stageStatusLeft'),
  stageIsolationPill: document.getElementById('stageIsolationPill'),
  quickUndoBtn: document.getElementById('quickUndoBtn'),
  quickRedoBtn: document.getElementById('quickRedoBtn'),

  tabBtns: Array.from(document.querySelectorAll('.tab-btn')),
  tabPanes: {
    analyze: document.getElementById('tab-analyze'),
    refine: document.getElementById('tab-refine'),
    slots: document.getElementById('tab-slots'),
  },

  storyOriginBadge: document.getElementById('storyOriginBadge'),
  storyAnalysisCard: document.getElementById('storyAnalysisCard'),
  inspectorThemeCards: document.getElementById('inspectorThemeCards'),
  layoutModeGrid: document.getElementById('layoutModeGrid'),

  loadVictorianBtn: document.getElementById('loadVictorianBtn'),
  jsonFileInput: document.getElementById('jsonFileInput'),
  customJsonInput: document.getElementById('customJsonInput'),
  parseCustomJsonBtn: document.getElementById('parseCustomJsonBtn'),
  jsonImportError: document.getElementById('jsonImportError'),

  quickPromptChips: document.getElementById('quickPromptChips'),
  refineChatLog: document.getElementById('refineChatLog'),
  refineForm: document.getElementById('refineForm'),
  refineInput: document.getElementById('refineInput'),
  useLlmMode: document.getElementById('useLlmMode'),
  llmEndpoint: document.getElementById('llmEndpoint'),
  llmModel: document.getElementById('llmModel'),
  llmApiKey: document.getElementById('llmApiKey'),

  lastDiffSummary: document.getElementById('lastDiffSummary'),
  slotHashList: document.getElementById('slotHashList'),
  undoBtn: document.getElementById('undoBtn'),
  redoBtn: document.getElementById('redoBtn'),
  resetBaselineBtn: document.getElementById('resetBaselineBtn'),
  historyTimeline: document.getElementById('historyTimeline'),

  // Export & Commission Modal
  exportModalBtn: document.getElementById('exportModalBtn'),
  footerExportBtn: document.getElementById('footerExportBtn'),
  exportModal: document.getElementById('exportModal'),
  closeExportModalBtn: document.getElementById('closeExportModalBtn'),
  exportModalContext: document.getElementById('exportModalContext'),
  exportHtmlFilename: document.getElementById('exportHtmlFilename'),
  exportHtmlSize: document.getElementById('exportHtmlSize'),
  exportHtmlPreview: document.getElementById('exportHtmlPreview'),
  downloadHtmlBtn: document.getElementById('downloadHtmlBtn'),
  exportCssFilename: document.getElementById('exportCssFilename'),
  exportCssSize: document.getElementById('exportCssSize'),
  exportCssPreview: document.getElementById('exportCssPreview'),
  copyCssBtn: document.getElementById('copyCssBtn'),
  downloadCssBtn: document.getElementById('downloadCssBtn'),
  downloadSlotJsonBtn: document.getElementById('downloadSlotJsonBtn'),
  commissionBriefPreview: document.getElementById('commissionBriefPreview'),
  copyBriefBtn: document.getElementById('copyBriefBtn'),
  commissionMailtoLink: document.getElementById('commissionMailtoLink'),
};

let latestExportBundle = null;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getActiveStory() {
  return state.stories[state.activeStoryId];
}

function getCurrentSnapshot() {
  return state.history[state.historyIndex];
}

function getCurrentSlots() {
  return getCurrentSnapshot().slots;
}

function createRuntimeFromStory(story) {
  return {
    nodeId: story.startNode,
    stats: story.stats.map((s) => ({ ...s })),
    buffs: story.buffs.map((b) => ({ ...b })),
    inventory: story.inventory.map((i) => ({ ...i })),
    metaOverride: null,
  };
}

function pushSnapshot({ themeId, slots, label, ops = [], prevHashes = null }) {
  const hashes = computeSlotHashes(slots);
  const diff = prevHashes
    ? diffSlotHashes(prevHashes, hashes)
    : { changedSlots: [], unchangedSlots: [...SLOT_KEYS], summaryText: '基线初始化 · 8 槽位已锁定' };

  // Truncate redo branch when creating a new commit
  if (state.historyIndex < state.history.length - 1) {
    state.history = state.history.slice(0, state.historyIndex + 1);
  }

  state.history.push({
    id: `snap_${Date.now()}_${state.history.length}`,
    step: state.history.length,
    time: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
    themeId,
    slots: cloneSlots(slots),
    hashes,
    prevHashes: prevHashes ? { ...prevHashes } : { ...hashes },
    diff,
    label,
    ops,
  });
  state.historyIndex = state.history.length - 1;
}

/* ==========================================================================
   Story & Theme Lifecycle
   ========================================================================== */

function loadStory(storyId, preferredThemeId = null) {
  const story = state.stories[storyId];
  if (!story) return;

  state.activeStoryId = storyId;
  state.activeThemeId = preferredThemeId || story.defaultTheme || 'scroll-gold';
  state.stressPreset = 'normal';
  state.runtime = createRuntimeFromStory(story);
  state.history = [];
  state.historyIndex = -1;

  const baseSlots = getThemeSlots(state.activeThemeId);
  const themeName = THEME_CATALOG[state.activeThemeId]?.name || state.activeThemeId;

  pushSnapshot({
    themeId: state.activeThemeId,
    slots: baseSlots,
    label: `初始化基线 · ${themeName}`,
    ops: [],
    prevHashes: null,
  });

  state.chatMessages = [
    {
      role: 'agent',
      text: `已载入《${story.title.replace(/[《》]/g, '')}》并启用「${themeName}」材质方案。你可以发送任意局部精修指令，系统仅对目标槽位生成 JSON Patch，并实时输出 8 槽位 FNV-1a 哈希校验结果。`,
      proof: '8 槽位隔离引擎就绪 · 零误伤校验已开启',
      ops: null,
    },
  ];

  els.storySelect.value = storyId;
  renderAll();
}

function switchTheme(themeId) {
  if (!THEME_CATALOG[themeId]) return;
  const prevSnap = getCurrentSnapshot();
  const nextSlots = getThemeSlots(themeId);
  // Preserve current structural layout mode if user explicitly picked one?
  // No — theme switch loads the full tactile baseline cleanly, and user can Undo in 1 click!
  state.activeThemeId = themeId;
  pushSnapshot({
    themeId,
    slots: nextSlots,
    label: `切换主题方向 · ${THEME_CATALOG[themeId].name}`,
    ops: [{ op: 'replace', path: '/theme', value: themeId }],
    prevHashes: prevSnap.hashes,
  });
  renderAll();
}

function applySurgicalPatch({ label, ops, notes = [], source = 'local' }) {
  const prevSnap = getCurrentSnapshot();
  const { nextSlots, appliedOps } = applySlotPatches(prevSnap.slots, ops);

  if (appliedOps.length === 0) {
    state.chatMessages.push({
      role: 'agent',
      text: '当前目标属性已处于该状态，或未识别到可变更的槽位属性。可尝试点击上方快捷精修指令，或明确指明“对白框 / 立绘 / 选项 / 状态条 / 顶部栏 / 道具栏 / 背景 / 字号或强调色”。',
      proof: '0 槽位变更 · 8 槽位哈希 100% 未变',
      ops: null,
    });
    renderChat();
    return;
  }

  pushSnapshot({
    themeId: state.activeThemeId,
    slots: nextSlots,
    label,
    ops: appliedOps,
    prevHashes: prevSnap.hashes,
  });

  const newSnap = getCurrentSnapshot();
  state.chatMessages.push({
    role: 'agent',
    text: (notes.length ? notes.join('；') : label) + (source === 'llm' ? '（通过自有 LLM API 生成）' : ''),
    proof: `${newSnap.diff.summaryText} [${newSnap.diff.changedSlots.join(', ')}]`,
    ops: appliedOps,
  });

  renderAll();
}

/* ==========================================================================
   Data Stress Tester (Step 4)
   ========================================================================== */

function applyStressPreset(presetId) {
  const story = getActiveStory();
  state.stressPreset = presetId;

  if (presetId === 'normal') {
    state.runtime.stats = story.stats.map((s) => ({ ...s }));
    state.runtime.buffs = story.buffs.map((b) => ({ ...b }));
    state.runtime.inventory = story.inventory.map((i) => ({ ...i }));
    state.runtime.metaOverride = null;
  } else if (presetId === 'critical') {
    state.runtime.stats = story.stats.map((s, idx) => ({
      ...s,
      value: idx === 0 ? 0 : Math.min(6, idx * 2),
    }));
    state.runtime.buffs = [
      { label: '濒死失温警戒', tone: 'alert' },
      { label: '更漏将尽 · 危急', tone: 'alert' },
    ];
    state.runtime.metaOverride = null;
  } else if (presetId === 'overflow99999') {
    state.runtime.stats = story.stats.map((s, idx) => ({
      ...s,
      value: idx === 0 ? 99999 : idx === 1 ? -128 : idx === 2 ? 12840 : 4096,
    }));
    state.runtime.metaOverride = null;
  } else if (presetId === 'longtext') {
    state.runtime.metaOverride = {
      location: '长安朱雀大街东侧第三坊宣政殿旧址旁无名青石暗渠雨水汇聚处深巷二层东厢房',
      chapter: '卷玖·超长边界极限压力测试章节标题验证零遮挡不溢出',
      time: '亥时三刻又五分二十九秒 · 极端边界',
    };
    state.runtime.buffs = [
      { label: '秉烛夜行·极暗视野', tone: 'warm' },
      { label: '寒露侵骨·体力缓降', tone: 'cool' },
      { label: '司天监密令加急', tone: 'warm' },
      { label: '坊市宵禁戒严状态', tone: 'alert' },
      { label: '松烟墨痕残留', tone: 'cool' },
      { label: '暗渠回声听觉干扰', tone: 'alert' },
      { label: '证据链完整度提升', tone: 'warm' },
      { label: '第八个极端测试状态标签验证换行', tone: 'cool' },
    ];
    state.runtime.inventory = [
      ...story.inventory,
      {
        id: 'stress_item',
        name: '极端长度物证名称测试：开成三年冬至司天监敕造防伪双龙鎏金铜鱼暗闸密匙编号肆拾贰',
        tag: '极限压测',
        desc: '验证超长道具名不撑破网格。',
      },
    ];
  }

  renderStressDrawer();
  renderHud();
}

function checkHorizontalOverflow() {
  requestAnimationFrame(() => {
    const stage = els.hudStage;
    if (!stage) return;
    let maxOverflow = Math.max(0, Math.round(stage.scrollWidth - stage.clientWidth));
    const root = typeof stage.querySelector === 'function' ? stage.querySelector('.game-hud') || stage : stage;
    if (root && typeof root.getBoundingClientRect === 'function' && typeof root.querySelectorAll === 'function') {
      const rootRect = root.getBoundingClientRect();
      const descendants = root.querySelectorAll(
        '.hud-topbar, .hud-topbar *, .hud-stats-panel *, .hud-dialogue-card, .hud-choice-btn, .hud-inv-item, .hud-buff-chip'
      );
      for (const node of descendants) {
        if (typeof node.getBoundingClientRect !== 'function') continue;
        const r = node.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        const overRight = Math.round(r.right - rootRect.right);
        const overLeft = Math.round(rootRect.left - r.left);
        if (overRight > maxOverflow) maxOverflow = overRight;
        if (overLeft > maxOverflow) maxOverflow = overLeft;
      }
    }
    if (maxOverflow > 1) {
      els.overflowDiag.textContent = `横向溢出: +${maxOverflow}px · 需检查`;
      els.overflowDiag.classList.add('is-warn');
    } else {
      els.overflowDiag.textContent = `横向溢出: 0px · 钳位与换行正常`;
      els.overflowDiag.classList.remove('is-warn');
    }
  });
}

/* ==========================================================================
   Playable Choice Engine
   ========================================================================== */

function handleChoiceSelect(choiceId) {
  const story = getActiveStory();
  const node = story.nodes[state.runtime.nodeId] || story.nodes[story.startNode];
  const choice = (node.choices || []).find((c) => c.id === choiceId);
  if (!choice) return;

  const fx = choice.effects || {};
  if (fx.resetStats) {
    state.runtime = createRuntimeFromStory(story);
    state.stressPreset = 'normal';
  } else {
    if (fx.stats) {
      for (const [statId, delta] of Object.entries(fx.stats)) {
        const target = state.runtime.stats.find((s) => s.id === statId);
        if (target) target.value = Math.round(target.value + delta);
      }
    }
    if (fx.addItem && !state.runtime.inventory.some((i) => i.id === fx.addItem.id)) {
      state.runtime.inventory.push({ ...fx.addItem });
    }
    if (fx.addBuff && !state.runtime.buffs.some((b) => b.label === fx.addBuff.label)) {
      state.runtime.buffs.push({ ...fx.addBuff });
    }
    if (choice.next && story.nodes[choice.next]) {
      state.runtime.nodeId = choice.next;
    }
  }

  renderStressDrawer();
  renderHud();
}

/* ==========================================================================
   Renderers
   ========================================================================== */

function renderAll() {
  renderTopThemePills();
  renderHud();
  renderStageStatusStrip();
  renderStressDrawer();
  renderAnalyzeTab();
  renderChat();
  renderSlotsAndHistoryTab();
}

function renderTopThemePills() {
  const story = getActiveStory();
  const themeIds = story.recommendedThemes || ['scroll-gold', 'hk-noir', 'arctic-sonar'];
  els.topThemePills.innerHTML = themeIds
    .map((id) => {
      const t = THEME_CATALOG[id];
      if (!t) return '';
      const active = id === state.activeThemeId ? 'is-active' : '';
      return `
        <button type="button" class="theme-pill ${active}" data-theme-id="${t.id}" title="${escapeHtml(t.tagline)}">
          <span class="theme-pill-dot" style="background:${t.swatches[0]}; border-color:${t.swatches[3]}"></span>
          <span>${escapeHtml(t.shortName)}</span>
        </button>
      `;
    })
    .join('');
}

function renderStressDrawer() {
  els.stressPresets.innerHTML = Object.values(STRESS_PRESETS)
    .map((p) => {
      const active = state.stressPreset === p.id ? 'is-active' : '';
      return `
        <button type="button" class="stress-preset-btn ${active}" data-stress="${p.id}" title="${escapeHtml(p.description)}">
          ${escapeHtml(p.label)}
        </button>
      `;
    })
    .join('');

  els.stressSliders.innerHTML = state.runtime.stats
    .map((s) => {
      const sliderVal = Math.max(0, Math.min(s.max, s.value));
      return `
        <div class="slider-item">
          <div class="slider-row">
            <span>${escapeHtml(s.label)}</span>
            <span class="slider-val">${s.value}${escapeHtml(s.unit || '')} / ${s.max}</span>
          </div>
          <input
            type="range"
            min="0"
            max="${s.max}"
            value="${sliderVal}"
            data-stat-slider="${escapeHtml(s.id)}"
            aria-label="调整 ${escapeHtml(s.label)} 数值"
          />
        </div>
      `;
    })
    .join('');
}

function renderHud() {
  const story = getActiveStory();
  const snap = getCurrentSnapshot();
  const slots = snap.slots;
  const node = story.nodes[state.runtime.nodeId] || story.nodes[story.startNode];

  const metaLocation = state.runtime.metaOverride?.location || node.location || story.meta.location;
  const metaChapter = state.runtime.metaOverride?.chapter || story.meta.chapter;
  const metaTime = state.runtime.metaOverride?.time || node.time || story.meta.time;
  const metaWeather = story.meta.weather;

  const sceneArtHtml = renderArtworkHtml({
    src: story.assets.backdrop,
    svgHtml: getSceneSvg(story.assets.svgKey),
    alt: `${story.title} 场景原画`,
  });

  const portraitArtHtml = renderArtworkHtml({
    src: story.assets.portrait,
    svgHtml: getPortraitSvg(story.assets.svgKey, story.character.name),
    alt: `${story.character.name} 角色立绘`,
  });

  const statsHtml = state.runtime.stats
    .map((s) => {
      const pct = Math.max(0, Math.min(100, (s.value / (s.max || 100)) * 100));
      const isCritical = s.value <= 10;
      const isOverflow = s.value > s.max || s.value < 0;
      const alertPill = isOverflow
        ? `<span class="stat-alert-tag is-overflow">${s.value < 0 ? 'MIN' : 'MAX'}</span>`
        : isCritical
          ? `<span class="stat-alert-tag is-critical">MIN</span>`
          : '';
      const numericPart = slots.stats.showNumeric
        ? `<span class="hud-stat-num">${alertPill}${s.value}${escapeHtml(s.unit || '')}</span>`
        : alertPill
          ? `<span class="hud-stat-num">${alertPill}</span>`
          : '';

      return `
        <div class="hud-stat-row">
          <div class="hud-stat-head">
            <span class="hud-stat-label">${escapeHtml(s.label)}</span>
            ${numericPart}
          </div>
          <div class="hud-bar-track" role="progressbar" aria-valuenow="${s.value}" aria-valuemin="0" aria-valuemax="${s.max}">
            <div class="hud-bar-fill" style="width:${pct.toFixed(1)}%"></div>
          </div>
        </div>
      `;
    })
    .join('');

  const buffsHtml = state.runtime.buffs
    .map((b) => `<span class="hud-buff-chip" data-tone="${escapeHtml(b.tone || 'cool')}">${escapeHtml(b.label)}</span>`)
    .join('');

  const choicesHtml = (node.choices || [])
    .map((c, idx) => {
      const badgeLabel =
        state.activeThemeId === 'scroll-gold'
          ? CN_NUMERALS[idx] || String(idx + 1)
          : state.activeThemeId === 'hk-noir'
            ? String.fromCharCode(65 + idx)
            : `0${idx + 1}`;
      const featured = slots.choices.highlightFirst && idx === 0 ? 'is-featured' : '';
      return `
        <button type="button" class="hud-choice-btn ${featured}" data-choice-id="${escapeHtml(c.id)}">
          ${slots.choices.showIndexBadge ? `<span class="hud-choice-index">${badgeLabel}</span>` : ''}
          <span class="hud-choice-copy">
            <span class="hud-choice-label">${escapeHtml(c.label)}</span>
            ${c.hint ? `<span class="hud-choice-hint">${escapeHtml(c.hint)}</span>` : ''}
          </span>
        </button>
      `;
    })
    .join('');

  const invHtml = state.runtime.inventory
    .map(
      (item) => `
      <div class="hud-inv-item" title="${escapeHtml(item.desc || item.name)}">
        ${slots.inventory.showTag ? `<span class="hud-inv-tag">${escapeHtml(item.tag || '物证')}</span>` : ''}
        <span class="hud-inv-name">${escapeHtml(item.name)}</span>
      </div>
    `
    )
    .join('');

  const inlineVars = [
    `--hud-accent:${slots.typography.accentColor}`,
    `--hud-dialogue-size:${slots.typography.dialogueSizePx}px`,
    `--hud-line-height:${slots.typography.lineHeight}`,
    `--hud-bg-opacity:${slots.backdrop.imageOpacity}`,
    `--hud-vignette:${slots.backdrop.vignette}`,
    `--hud-bg-blur:${slots.backdrop.blurPx}px`,
    `--hud-grain:${slots.backdrop.grainOpacity}`,
    `--hud-bg-bright:${slots.backdrop.brightness}`,
    `--hud-topbar-opacity:${slots.topbar.opacity}`,
    `--hud-portrait-scale:${(slots.portrait.scale || 100) / 100}`,
  ].join(';');

  els.hudStage.innerHTML = `
    <div
      class="game-hud theme-${escapeHtml(state.activeThemeId)}"
      data-layout="${escapeHtml(slots.portrait.stageLayout)}"
      data-font-preset="${escapeHtml(slots.typography.fontPreset)}"
      data-portrait-filter="${escapeHtml(slots.portrait.filter)}"
      data-topbar-compact="${slots.topbar.compact ? 'true' : 'false'}"
      style="${inlineVars}"
    >
      <!-- Backdrop Slot -->
      <div class="hud-backdrop-wrap" data-slot="backdrop">
        <div class="hud-backdrop-media">${sceneArtHtml}</div>
        <div class="hud-backdrop-vignette"></div>
        <div class="hud-grain-layer"></div>
      </div>

      <div class="hud-inner">
        <!-- Topbar Slot -->
        <header class="hud-topbar" data-slot="topbar">
          <div class="hud-topbar-left">
            ${slots.topbar.showSeal ? `<span class="hud-seal-badge">${escapeHtml(story.character.seal)}</span>` : ''}
            <div class="hud-title-block">
              <span class="hud-chapter-line">${escapeHtml(story.title)} · ${escapeHtml(metaChapter)}</span>
              <span class="hud-location-line">${escapeHtml(metaLocation)}</span>
            </div>
          </div>
          <div class="hud-topbar-right">
            <span class="hud-time-pill hud-topbar-time">${escapeHtml(metaTime)}</span>
            ${slots.topbar.showWeather ? `<span class="hud-weather-pill">${escapeHtml(metaWeather)}</span>` : ''}
          </div>
        </header>

        <!-- Mobile-only collapsible stats drawer toggle -->
        <button type="button" class="hud-mobile-drawer-toggle" id="mobileStatsToggle" aria-expanded="${state.mobileStatsOpen}">
          <span>状态指标 (${state.runtime.stats.length}) · 当前状态 (${state.runtime.buffs.length})</span>
          <span>${state.mobileStatsOpen ? '收起 ▲' : '展开 ▼'}</span>
        </button>

        <!-- Main Body -->
        <div class="hud-body">
          <!-- Left Rail: Portrait Slot + Stats Slot -->
          <div class="hud-left-rail">
            <figure
              class="hud-portrait-card"
              data-slot="portrait"
              data-frame="${escapeHtml(slots.portrait.frameStyle)}"
              data-hidden="${slots.portrait.visible ? 'false' : 'true'}"
            >
              <div class="hud-portrait-box">${portraitArtHtml}</div>
              ${
                slots.portrait.showCaption
                  ? `
                <div class="hud-portrait-meta-wrap">
                  <figcaption class="hud-portrait-caption">
                    <span class="hud-char-name">${escapeHtml(story.character.name)}</span>
                    <span class="hud-char-mood">${escapeHtml(node.mood || story.character.mood)}</span>
                  </figcaption>
                  <div class="hud-char-role">${escapeHtml(story.character.title)}</div>
                </div>
              `
                  : ''
              }
            </figure>

            <section
              class="hud-stats-panel"
              data-slot="stats"
              data-bar-style="${escapeHtml(slots.stats.barStyle)}"
              data-glow="${escapeHtml(slots.stats.glow)}"
              data-compact="${slots.stats.compact ? 'true' : 'false'}"
              data-mobile-collapsed="${state.mobileStatsOpen ? 'false' : 'true'}"
            >
              <div class="hud-panel-kicker">
                <span>角色指标与体征</span>
                <span>${state.runtime.stats.length} 项实时追踪</span>
              </div>
              <div class="hud-stats-grid" data-cols="${slots.stats.columns}">
                ${statsHtml}
              </div>
              ${state.runtime.buffs.length ? `<div class="hud-buff-list">${buffsHtml}</div>` : ''}
            </section>
          </div>

          <!-- Right Stage: Dialogue Slot + Choices Slot + Inventory Slot -->
          <div class="hud-right-stage">
            <article
              class="hud-dialogue-card"
              data-slot="dialogue"
              data-surface="${escapeHtml(slots.dialogue.surfaceStyle)}"
              data-border-accent="${escapeHtml(slots.dialogue.borderAccent)}"
              data-padding="${escapeHtml(slots.dialogue.padding)}"
            >
              ${
                slots.dialogue.showSpeakerTag
                  ? `
                <div class="hud-speaker-row">
                  <span class="hud-speaker-badge">
                    <span>${escapeHtml(node.speaker || story.character.name)}</span>
                    <span class="hud-speaker-role">· ${escapeHtml(node.role || story.character.title)}</span>
                  </span>
                  ${slots.dialogue.showQuoteOrnament ? `<span class="hud-dialogue-quote" aria-hidden="true">“</span>` : ''}
                </div>
              `
                  : ''
              }
              <p class="hud-dialogue-text">${escapeHtml(node.text)}</p>
            </article>

            <section class="hud-choices-section" data-slot="choices" aria-label="互动分支选项">
              <div
                class="hud-choices-grid"
                data-cols="${slots.choices.columns}"
                data-shape="${escapeHtml(slots.choices.buttonShape)}"
                data-density="${escapeHtml(slots.choices.density)}"
              >
                ${choicesHtml}
              </div>
            </section>

            <section
              class="hud-inventory-panel"
              data-slot="inventory"
              data-chip="${escapeHtml(slots.inventory.chipStyle)}"
              data-compact="${slots.inventory.compact ? 'true' : 'false'}"
            >
              <div class="hud-panel-kicker">
                <span>随身线索与物证</span>
                <span>${state.runtime.inventory.length} 件归档</span>
              </div>
              <div class="hud-inventory-grid">${invHtml}</div>
            </section>
          </div>
        </div>
      </div>
    </div>
  `;

  checkHorizontalOverflow();
}

function renderStageStatusStrip() {
  const snap = getCurrentSnapshot();
  const theme = THEME_CATALOG[state.activeThemeId];
  const layout = LAYOUT_MODES.find((l) => l.id === snap.slots.portrait.stageLayout);
  const vpLabel = state.viewport === 'mobile' ? '手机 390×844' : '桌面 1280px';

  els.stageStatusLeft.textContent = `当前主题：${theme?.name || state.activeThemeId} · 布局：${layout?.label || '双栏立绘'} · 视口：${vpLabel}`;
  els.stageIsolationPill.textContent = snap.diff.summaryText;

  const canUndo = state.historyIndex > 0;
  const canRedo = state.historyIndex < state.history.length - 1;
  els.quickUndoBtn.disabled = !canUndo;
  els.quickRedoBtn.disabled = !canRedo;
  els.undoBtn.disabled = !canUndo;
  els.redoBtn.disabled = !canRedo;
}

function renderAnalyzeTab() {
  const story = getActiveStory();
  const slots = getCurrentSlots();

  els.storyOriginBadge.textContent = story.isCustom ? '动态解析未见剧本' : '预置精选作品';

  els.storyAnalysisCard.innerHTML = `
    <div class="analysis-title">${escapeHtml(story.title)}</div>
    <div class="analysis-meta">${escapeHtml(story.genre)} · ${escapeHtml(story.era)}</div>
    <div class="analysis-kv-grid">
      <div class="analysis-kv">
        <div class="analysis-kv-k">核心角色</div>
        <div class="analysis-kv-v">${escapeHtml(story.character.name)}</div>
      </div>
      <div class="analysis-kv">
        <div class="analysis-kv-k">识别指标 / 线索</div>
        <div class="analysis-kv-v">${story.stats.length} 指标 · ${story.inventory.length} 物证</div>
      </div>
    </div>
    <div class="analysis-tags">
      ${(story.toneKeywords || []).map((k) => `<span class="analysis-tag">${escapeHtml(k)}</span>`).join('')}
    </div>
  `;

  const themeIds = story.recommendedThemes || ['scroll-gold', 'hk-noir', 'arctic-sonar'];
  els.inspectorThemeCards.innerHTML = themeIds
    .map((id) => {
      const t = THEME_CATALOG[id];
      if (!t) return '';
      const active = id === state.activeThemeId ? 'is-active' : '';
      return `
        <button type="button" class="theme-card ${active}" data-theme-id="${t.id}">
          <div class="theme-card-top">
            <span class="theme-card-name">${escapeHtml(t.name)}</span>
            <span class="theme-swatches">
              ${t.swatches.map((hex) => `<span class="swatch-dot" style="background:${hex}"></span>`).join('')}
            </span>
          </div>
          <div class="theme-card-sub">${escapeHtml(t.tagline)}</div>
          <div class="theme-card-sub">${escapeHtml(t.materialNote)}</div>
        </button>
      `;
    })
    .join('');

  const curLayout = slots.portrait.stageLayout;
  els.layoutModeGrid.innerHTML = LAYOUT_MODES.map((m) => {
    const active = curLayout === m.id ? 'is-active' : '';
    return `
      <button type="button" class="layout-btn ${active}" data-layout-id="${m.id}">
        <span class="layout-btn-title">${escapeHtml(m.label)}</span>
        <span class="layout-btn-desc">${escapeHtml(m.desc)}</span>
      </button>
    `;
  }).join('');
}

function renderChat() {
  els.quickPromptChips.innerHTML = QUICK_PROMPTS.map(
    (p) => `<button type="button" class="prompt-chip" data-prompt="${escapeHtml(p)}">${escapeHtml(p)}</button>`
  ).join('');

  els.refineChatLog.innerHTML = state.chatMessages
    .map((m) => {
      if (m.role === 'user') {
        return `<div class="chat-msg is-user">${escapeHtml(m.text)}</div>`;
      }
      const opsBlock =
        m.ops && m.ops.length
          ? `<pre class="patch-ops-pre">${escapeHtml(
              m.ops.map((o) => `${o.op.toUpperCase()} ${o.path}: ${JSON.stringify(o.from)} -> ${JSON.stringify(o.value)}`).join('\n')
            )}</pre>`
          : '';
      return `
        <div class="chat-msg is-agent">
          <div>${escapeHtml(m.text)}</div>
          ${m.proof ? `<div class="patch-proof-badge">✓ ${escapeHtml(m.proof)}</div>` : ''}
          ${opsBlock}
        </div>
      `;
    })
    .join('');

  els.refineChatLog.scrollTop = els.refineChatLog.scrollHeight;
}

function renderSlotsAndHistoryTab() {
  const snap = getCurrentSnapshot();
  els.lastDiffSummary.textContent = snap.diff.summaryText;

  els.slotHashList.innerHTML = SLOT_KEYS.map((key) => {
    const meta = SLOT_META[key];
    const isChanged = snap.diff.changedSlots.includes(key);
    const curHash = snap.hashes[key];
    const prevHash = snap.prevHashes[key];
    return `
      <div class="slot-hash-row ${isChanged ? 'is-modified' : ''}">
        <div class="slot-hash-head">
          <div class="slot-name-wrap">
            <span class="slot-key">${key}</span>
            <span class="slot-cn">${escapeHtml(meta.label)}</span>
          </div>
          <span class="slot-status ${isChanged ? 'is-changed' : 'is-same'}">
            ${isChanged ? 'MODIFIED' : 'UNCHANGED'}
          </span>
        </div>
        <div class="slot-hash-codes">
          <span>${isChanged ? `${prevHash} → ${curHash}` : `SHA/FNV: ${curHash}`}</span>
          <span>${isChanged ? '目标槽位已更新' : '100% 未变'}</span>
        </div>
        <details class="slot-details">
          <summary>查看槽位 JSON 状态</summary>
          <pre class="patch-ops-pre">${escapeHtml(JSON.stringify(snap.slots[key], null, 2))}</pre>
        </details>
      </div>
    `;
  }).join('');

  els.historyTimeline.innerHTML = state.history
    .map((item, idx) => {
      const cls = idx === state.historyIndex ? 'is-current' : idx > state.historyIndex ? 'is-future' : '';
      return `
        <button type="button" class="history-item ${cls}" data-snap-idx="${idx}">
          <div class="history-top">
            <span>#${idx} · ${escapeHtml(item.label)}</span>
            <span>${escapeHtml(item.time)}</span>
          </div>
          <div class="history-meta">${escapeHtml(item.diff.summaryText)}</div>
        </button>
      `;
    })
    .reverse()
    .join('');
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */

function setTab(tabName) {
  state.activeTab = tabName;
  els.tabBtns.forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  Object.entries(els.tabPanes).forEach(([k, pane]) => {
    pane.hidden = k !== tabName;
    pane.classList.toggle('is-active', k === tabName);
  });
}

function setViewport(mode) {
  state.viewport = mode;
  els.stageCanvas.dataset.viewport = mode;
  els.vpDesktopBtn.classList.toggle('is-active', mode === 'desktop');
  els.vpMobileBtn.classList.toggle('is-active', mode === 'mobile');
  renderStageStatusStrip();
  checkHorizontalOverflow();
}

function undoHistory() {
  if (state.historyIndex <= 0) return;
  state.historyIndex -= 1;
  state.activeThemeId = getCurrentSnapshot().themeId;
  renderAll();
}

function redoHistory() {
  if (state.historyIndex >= state.history.length - 1) return;
  state.historyIndex += 1;
  state.activeThemeId = getCurrentSnapshot().themeId;
  renderAll();
}

async function handleRefineSubmit(instructionText) {
  const trimmed = (instructionText || '').trim();
  if (!trimmed) return;

  state.chatMessages.push({ role: 'user', text: trimmed });
  renderChat();

  const currentSlots = getCurrentSlots();

  if (els.useLlmMode.checked && els.llmApiKey.value.trim()) {
    try {
      const llmResult = await requestLLMPatch({
        endpoint: els.llmEndpoint.value.trim(),
        apiKey: els.llmApiKey.value.trim(),
        model: els.llmModel.value.trim(),
        instruction: trimmed,
        currentSlots,
      });
      applySurgicalPatch({
        label: trimmed,
        ops: llmResult.ops,
        notes: llmResult.notes,
        source: 'llm',
      });
      return;
    } catch (err) {
      state.chatMessages.push({
        role: 'agent',
        text: `自有 LLM API 调用失败（${err.message}），已自动回退至本地确定性 8 槽位解析器执行。`,
        proof: null,
        ops: null,
      });
    }
  }

  const parsed = parseNaturalLanguageInstruction(trimmed, currentSlots);
  applySurgicalPatch({
    label: trimmed,
    ops: parsed.ops,
    notes: parsed.notes,
    source: 'local',
  });
}

function importCustomJson(rawString) {
  els.jsonImportError.textContent = '';
  try {
    const story = analyzeUnseenStory(rawString);
    state.stories[story.id] = story;

    // Add option to Story Select
    const opt = document.createElement('option');
    opt.value = story.id;
    opt.textContent = `[未见解析] ${story.title}`;
    els.storySelect.appendChild(opt);

    loadStory(story.id, story.defaultTheme);
  } catch (err) {
    els.jsonImportError.textContent = err.message;
  }
}

/* ==========================================================================
   1-Click Export & Commercial Commission Modal
   ========================================================================== */

function refreshExportModalContent() {
  const story = getActiveStory();
  const snap = getCurrentSnapshot();
  const theme = THEME_CATALOG[state.activeThemeId] || THEME_CATALOG['scroll-gold'];

  const htmlBundle = buildStandaloneHtml({
    story,
    themeId: state.activeThemeId,
    slots: snap.slots,
    hashes: snap.hashes,
  });
  const cssBundle = buildSillyTavernCss({
    story,
    themeId: state.activeThemeId,
    slots: snap.slots,
    hashes: snap.hashes,
  });
  const jsonBundle = buildSlotConfigJson({
    story,
    themeId: state.activeThemeId,
    slots: snap.slots,
    hashes: snap.hashes,
  });
  const brief = buildCommissionBrief({
    story,
    themeId: state.activeThemeId,
    slots: snap.slots,
    hashes: snap.hashes,
  });

  latestExportBundle = { htmlBundle, cssBundle, jsonBundle, brief };

  els.exportModalContext.textContent = `当前导出：${story.title} · 主题「${theme.name}」· ${snap.diff.summaryText}`;
  els.exportHtmlFilename.textContent = htmlBundle.filename;
  els.exportHtmlSize.textContent = htmlBundle.sizeLabel;
  els.exportHtmlPreview.textContent = htmlBundle.previewSnippet;

  els.exportCssFilename.textContent = cssBundle.filename;
  els.exportCssSize.textContent = cssBundle.sizeLabel;
  els.exportCssPreview.textContent = cssBundle.content;

  els.commissionBriefPreview.textContent = brief.text;
  els.commissionMailtoLink.href = brief.mailtoUrl;
}

function openExportModal() {
  refreshExportModalContent();
  els.exportModal.hidden = false;
}

function closeExportModal() {
  els.exportModal.hidden = true;
}

function downloadTextFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function copyTextWithFeedback(text, btnEl, copiedLabel) {
  const origLabel = btnEl.dataset.origLabel || btnEl.textContent;
  btnEl.dataset.origLabel = origLabel;
  let copied = false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch (_) {
    copied = false;
  }
  if (!copied) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand('copy');
      ta.remove();
    } catch (_) {
      copied = false;
    }
  }
  btnEl.textContent = copied ? copiedLabel : '请手动全选复制';
  setTimeout(() => {
    btnEl.textContent = origLabel;
  }, 1800);
}

function bindEvents() {
  // Story select
  els.storySelect.addEventListener('change', (e) => {
    loadStory(e.target.value);
  });

  // Top theme pills & Inspector theme cards (delegated)
  const onThemeClick = (e) => {
    const btn = e.target.closest('[data-theme-id]');
    if (!btn) return;
    switchTheme(btn.dataset.themeId);
  };
  els.topThemePills.addEventListener('click', onThemeClick);
  els.inspectorThemeCards.addEventListener('click', onThemeClick);

  // Layout mode buttons (Step 5 — isolated patch on portrait.stageLayout!)
  els.layoutModeGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-layout-id]');
    if (!btn) return;
    const modeId = btn.dataset.layoutId;
    const modeObj = LAYOUT_MODES.find((m) => m.id === modeId);
    applySurgicalPatch({
      label: `切换舞台布局为「${modeObj?.label || modeId}」`,
      ops: [{ op: 'replace', path: '/portrait/stageLayout', value: modeId }],
      notes: [`仅更新 portrait 槽位的舞台骨架为「${modeObj?.label || modeId}」`],
    });
  });

  // Viewport toggle (Step 8)
  els.vpDesktopBtn.addEventListener('click', () => setViewport('desktop'));
  els.vpMobileBtn.addEventListener('click', () => setViewport('mobile'));

  // Stress drawer toggle (Step 4)
  els.stressDrawerBtn.addEventListener('click', () => {
    state.stressDrawerOpen = !state.stressDrawerOpen;
    els.stressDrawer.hidden = !state.stressDrawerOpen;
    els.stressDrawerBtn.setAttribute('aria-expanded', String(state.stressDrawerOpen));
  });

  els.stressPresets.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-stress]');
    if (!btn) return;
    applyStressPreset(btn.dataset.stress);
  });

  els.stressSliders.addEventListener('input', (e) => {
    const input = e.target.closest('[data-stat-slider]');
    if (!input) return;
    const stat = state.runtime.stats.find((s) => s.id === input.dataset.statSlider);
    if (!stat) return;
    stat.value = Number(input.value);
    const valEl = input.closest('.slider-item')?.querySelector('.slider-val');
    if (valEl) valEl.textContent = `${stat.value}${stat.unit || ''} / ${stat.max}`;
    renderHud();
  });

  // HUD interactive clicks (choices + mobile collapsible drawer)
  els.hudStage.addEventListener('click', (e) => {
    const mobileToggle = e.target.closest('#mobileStatsToggle');
    if (mobileToggle) {
      state.mobileStatsOpen = !state.mobileStatsOpen;
      renderHud();
      return;
    }
    const choiceBtn = e.target.closest('[data-choice-id]');
    if (choiceBtn) {
      handleChoiceSelect(choiceBtn.dataset.choiceId);
    }
  });

  // Inspector Tabs
  els.tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  });

  // Unseen Custom JSON Import (Step 9)
  els.loadVictorianBtn.addEventListener('click', () => {
    els.customJsonInput.value = UNSEEN_VICTORIAN_JSON;
    importCustomJson(UNSEEN_VICTORIAN_JSON);
  });

  els.parseCustomJsonBtn.addEventListener('click', () => {
    importCustomJson(els.customJsonInput.value);
  });

  els.jsonFileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      els.customJsonInput.value = content;
      importCustomJson(content);
    };
    reader.readAsText(file);
  });

  // Tab 2: Quick prompts & form submit (Step 6)
  els.quickPromptChips.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-prompt]');
    if (!chip) return;
    handleRefineSubmit(chip.dataset.prompt);
  });

  els.refineForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = els.refineInput.value;
    els.refineInput.value = '';
    handleRefineSubmit(val);
  });

  // Enter submits in chat input (Shift+Enter inserts newline)
  els.refineInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      els.refineForm.requestSubmit();
    }
  });

  // Tab 3 & Footer: Undo / Redo / Reset / Jump to snapshot (Step 7)
  els.quickUndoBtn.addEventListener('click', undoHistory);
  els.quickRedoBtn.addEventListener('click', redoHistory);
  els.undoBtn.addEventListener('click', undoHistory);
  els.redoBtn.addEventListener('click', redoHistory);

  els.resetBaselineBtn.addEventListener('click', () => {
    const prevSnap = getCurrentSnapshot();
    const baseSlots = getThemeSlots(state.activeThemeId);
    pushSnapshot({
      themeId: state.activeThemeId,
      slots: baseSlots,
      label: `重置主题基线 · ${THEME_CATALOG[state.activeThemeId]?.shortName}`,
      ops: [],
      prevHashes: prevSnap.hashes,
    });
    renderAll();
  });

  els.historyTimeline.addEventListener('click', (e) => {
    const item = e.target.closest('[data-snap-idx]');
    if (!item) return;
    const idx = Number(item.dataset.snapIdx);
    if (!Number.isNaN(idx) && idx >= 0 && idx < state.history.length) {
      state.historyIndex = idx;
      state.activeThemeId = getCurrentSnapshot().themeId;
      renderAll();
    }
  });

  // 1-Click Export & Commercial Commission Modal
  els.exportModalBtn.addEventListener('click', openExportModal);
  els.footerExportBtn.addEventListener('click', openExportModal);
  els.closeExportModalBtn.addEventListener('click', closeExportModal);
  els.exportModal.addEventListener('click', (e) => {
    if (e.target === els.exportModal) closeExportModal();
  });
  if (typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.exportModal.hidden) closeExportModal();
    });
  }

  els.downloadHtmlBtn.addEventListener('click', () => {
    if (!latestExportBundle) refreshExportModalContent();
    downloadTextFile(
      latestExportBundle.htmlBundle.filename,
      latestExportBundle.htmlBundle.content,
      'text/html;charset=utf-8'
    );
  });

  els.copyCssBtn.addEventListener('click', () => {
    if (!latestExportBundle) refreshExportModalContent();
    copyTextWithFeedback(latestExportBundle.cssBundle.content, els.copyCssBtn, '✓ 已复制 CSS');
  });

  els.downloadCssBtn.addEventListener('click', () => {
    if (!latestExportBundle) refreshExportModalContent();
    downloadTextFile(
      latestExportBundle.cssBundle.filename,
      latestExportBundle.cssBundle.content,
      'text/css;charset=utf-8'
    );
  });

  els.downloadSlotJsonBtn.addEventListener('click', () => {
    if (!latestExportBundle) refreshExportModalContent();
    downloadTextFile(
      latestExportBundle.jsonBundle.filename,
      latestExportBundle.jsonBundle.content,
      'application/json;charset=utf-8'
    );
  });

  els.copyBriefBtn.addEventListener('click', () => {
    if (!latestExportBundle) refreshExportModalContent();
    copyTextWithFeedback(latestExportBundle.brief.text, els.copyBriefBtn, '✓ 已复制 Brief');
  });
}

// Initialize Studio
bindEvents();
loadStory('changan');

// Optional shareable URL preview state (?story=...&theme=...&viewport=mobile&tab=refine&patch=...&stress=...&unseen=victorian)
(function applyUrlPreviewParams() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('unseen') === 'victorian') {
    els.customJsonInput.value = UNSEEN_VICTORIAN_JSON;
    importCustomJson(UNSEEN_VICTORIAN_JSON);
  } else {
    const storyParam = params.get('story');
    if (storyParam && state.stories[storyParam]) {
      loadStory(storyParam, params.get('theme') || null);
    } else if (params.get('theme') && THEME_CATALOG[params.get('theme')]) {
      switchTheme(params.get('theme'));
    }
  }

  const vp = params.get('viewport');
  if (vp === 'mobile' || vp === 'desktop') {
    setViewport(vp);
  }

  const tab = params.get('tab');
  if (tab && els.tabPanes[tab]) {
    setTab(tab);
  }

  if (params.get('openStress') === '1') {
    state.stressDrawerOpen = true;
    els.stressDrawer.hidden = false;
    els.stressDrawerBtn.setAttribute('aria-expanded', 'true');
  }

  const stress = params.get('stress');
  if (stress && STRESS_PRESETS[stress]) {
    applyStressPreset(stress);
  }

  const patch = params.get('patch');
  if (patch) {
    handleRefineSubmit(patch);
  }
})();
