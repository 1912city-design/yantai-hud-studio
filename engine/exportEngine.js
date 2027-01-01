/**
 * 1-Click Export Engine (`engine/exportEngine.js`)
 * Generates:
 *  1. Standalone self-contained playable HTML5 single file (with active theme + all 8-slot patches + branching JS)
 *  2. SillyTavern / 酒馆 Custom CSS theme pack reflecting exact active theme & 8-slot customizations
 *  3. Deterministic 8-Slot JSON configuration snapshot
 *  4. Pre-filled Commercial Commission / Theme Pack inquiry brief + mailto link
 */

import { getSceneSvg, getPortraitSvg } from '../art/illustrations.js';
import { THEME_CATALOG, LAYOUT_MODES, computeSlotHashes } from './patchEngine.js';

export const COMMISSION_EMAIL = '1912city@proton.me';

function safeSlug(input, fallback = 'story') {
  const cleaned = String(input || '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  return cleaned || fallback;
}

export function formatByteSize(str) {
  let bytes;
  if (typeof TextEncoder !== 'undefined') {
    bytes = new TextEncoder().encode(str).length;
  } else {
    bytes = unescape(encodeURIComponent(str)).length;
  }
  return {
    bytes,
    label: bytes >= 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${bytes} B`,
  };
}

function escapeScriptJson(obj) {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function resolveAssetUrl(relPath) {
  if (!relPath) return null;
  try {
    if (typeof window !== 'undefined' && window.location && /^https?:/.test(window.location.protocol)) {
      return new URL(relPath, window.location.href).href;
    }
  } catch (_) {
    // fallback to relative path
  }
  return relPath;
}

const FONT_STACKS = {
  'editorial-serif': '"Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", Georgia, serif',
  'noir-editorial': '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',
  'technical-mono': '"SFMono-Regular", ui-monospace, "JetBrains Mono", Menlo, Consolas, monospace',
};

const THEME_PALETTES = {
  'scroll-gold': {
    pageBg: '#18201E',
    stageBg: '#F2EAD9',
    text: '#1C221F',
    muted: '#535A54',
    cardBg: 'rgba(249, 244, 232, 0.94)',
    cardBorder: 'rgba(179, 139, 69, 0.62)',
    topbarBg: 'rgba(24, 32, 30, 0.95)',
    topbarText: '#F2EAD9',
    choiceBg: 'rgba(251, 247, 238, 0.96)',
    choiceText: '#1C221F',
    barFill: 'linear-gradient(90deg, #273C35 0%, var(--hud-accent) 100%)',
    vignette: 'linear-gradient(180deg, rgba(242,234,217,0.72) 0%, rgba(242,234,217,0.88) 55%, rgba(235,224,200,0.95) 100%)',
  },
  'hk-noir': {
    pageBg: '#091110',
    stageBg: '#0E1C1A',
    text: '#ECE4D5',
    muted: '#B6ADA0',
    cardBg: 'rgba(24, 20, 17, 0.9)',
    cardBorder: 'rgba(223, 154, 56, 0.3)',
    topbarBg: 'rgba(15, 19, 18, 0.95)',
    topbarText: '#F1E9DA',
    choiceBg: 'linear-gradient(180deg, #25201B 0%, #1A1613 100%)',
    choiceText: '#F1E9DA',
    barFill: 'linear-gradient(90deg, #1D7A5B 0%, var(--hud-accent) 100%)',
    vignette: 'linear-gradient(180deg, rgba(11,22,20,0.68) 0%, rgba(14,24,22,0.82) 52%, rgba(18,15,12,0.95) 100%)',
  },
  'arctic-sonar': {
    pageBg: '#0B0E12',
    stageBg: '#13171D',
    text: '#EDF4FB',
    muted: '#9FB1C3',
    cardBg: 'rgba(29, 36, 46, 0.92)',
    cardBorder: 'rgba(237, 244, 251, 0.14)',
    topbarBg: 'rgba(23, 29, 37, 0.96)',
    topbarText: '#EDF4FB',
    choiceBg: '#1A212B',
    choiceText: '#EDF4FB',
    barFill: 'var(--hud-accent)',
    vignette: 'linear-gradient(180deg, rgba(19,23,29,0.72) 0%, rgba(19,23,29,0.85) 55%, rgba(14,18,24,0.96) 100%)',
  },
  'botanical-herbarium': {
    pageBg: '#101F19',
    stageBg: '#EFE8D8',
    text: '#192620',
    muted: '#4B5A52',
    cardBg: 'rgba(248, 244, 234, 0.94)',
    cardBorder: 'rgba(181, 144, 75, 0.62)',
    topbarBg: 'rgba(21, 40, 32, 0.95)',
    topbarText: '#EFE8D8',
    choiceBg: 'rgba(250, 246, 238, 0.96)',
    choiceText: '#192620',
    barFill: 'linear-gradient(90deg, #1D4434 0%, var(--hud-accent) 100%)',
    vignette: 'linear-gradient(180deg, rgba(239,232,216,0.72) 0%, rgba(239,232,216,0.88) 55%, rgba(232,223,203,0.96) 100%)',
  },
};

function getDialogueSurfaceCss(surfaceStyle, accent) {
  switch (surfaceStyle) {
    case 'dark-gold':
      return { bg: 'rgba(18, 22, 20, 0.94)', color: '#F3EAD8', border: '1.5px solid #C69C4E' };
    case 'frosted-glass':
      return { bg: 'rgba(20, 26, 30, 0.72)', color: '#F1F5F9', border: '1px solid rgba(255, 255, 255, 0.22)' };
    case 'xuan-paper':
      return { bg: 'rgba(246, 239, 225, 0.95)', color: '#1E2420', border: '1.5px solid #B38B45' };
    case 'dossier-walnut':
      return { bg: 'rgba(24, 20, 17, 0.93)', color: '#EDE6D8', border: `1px solid ${accent}` };
    case 'slate-console':
      return { bg: 'rgba(21, 27, 35, 0.94)', color: '#EDF4FB', border: '1px solid rgba(237, 244, 251, 0.16)' };
    case 'vellum-plate':
    default:
      return { bg: 'rgba(242, 236, 222, 0.96)', color: '#1B2820', border: '1.5px solid #B5904B' };
  }
}

function getPortraitFilterCss(filterPreset) {
  switch (filterPreset) {
    case 'warm-paper': return 'sepia(0.14) contrast(1.04) saturate(0.95)';
    case 'fuji-35mm': return 'contrast(1.08) saturate(0.92) hue-rotate(-4deg)';
    case 'arctic-crisp': return 'contrast(1.06) saturate(0.86) brightness(1.02)';
    case 'sepia-subtle': return 'sepia(0.32) contrast(1.04)';
    case 'noir-mono': return 'grayscale(1) contrast(1.24)';
    default: return 'none';
  }
}

/**
 * 1. Build Self-Contained Playable Standalone HTML5 Single File
 */
export function buildStandaloneHtml({ story, themeId, slots, hashes }) {
  const safeThemeId = THEME_PALETTES[themeId] ? themeId : 'scroll-gold';
  const theme = THEME_CATALOG[safeThemeId] || THEME_CATALOG['scroll-gold'];
  const palette = THEME_PALETTES[safeThemeId];
  const slotHashes = hashes || computeSlotHashes(slots);
  const storySlug = safeSlug(story.id, 'custom');
  const filename = `yantai-hud-${storySlug}-${safeThemeId}.html`;

  const embeddedPayload = {
    themeId: safeThemeId,
    themeName: theme.name,
    slots,
    hashes: slotHashes,
    story: {
      id: story.id,
      title: story.title,
      subtitle: story.subtitle,
      character: story.character,
      meta: story.meta,
      stats: story.stats,
      buffs: story.buffs,
      inventory: story.inventory,
      startNode: story.startNode,
      nodes: story.nodes,
      assets: {
        backdropUrl: resolveAssetUrl(story.assets?.backdrop),
        portraitUrl: resolveAssetUrl(story.assets?.portrait),
        sceneSvg: getSceneSvg(story.assets?.svgKey || 'botanical'),
        portraitSvg: getPortraitSvg(story.assets?.svgKey || 'botanical', story.character?.name || ''),
      },
    },
  };

  const fontStack = FONT_STACKS[slots.typography.fontPreset] || FONT_STACKS['editorial-serif'];
  const portraitFilter = getPortraitFilterCss(slots.portrait.filter);
  const safeTitle = String(story.title || '砚台 HUD 独立可玩版').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const content = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle} · ${theme.name}（砚台 HUD 独立导出）</title>
  <!-- Exported by 砚台 HUD 工坊 · 8-Slot Hashes: ${Object.entries(slotHashes).map(([k, v]) => `${k}:${v}`).join(' ')} -->
  <style>
    :root {
      --hud-accent: ${slots.typography.accentColor};
      --hud-dialogue-size: ${slots.typography.dialogueSizePx}px;
      --hud-line-height: ${slots.typography.lineHeight};
      --hud-bg-opacity: ${slots.backdrop.imageOpacity};
      --hud-vignette: ${slots.backdrop.vignette};
      --hud-bg-blur: ${slots.backdrop.blurPx}px;
      --hud-grain: ${slots.backdrop.grainOpacity};
      --hud-bg-bright: ${slots.backdrop.brightness};
      --hud-topbar-opacity: ${slots.topbar.opacity};
      --hud-portrait-scale: ${(slots.portrait.scale || 100) / 100};
      --font-main: ${fontStack};
      --font-mono: "SFMono-Regular", ui-monospace, "JetBrains Mono", Menlo, Consolas, monospace;
    }
    *, *::before, *::after { box-sizing: border-box; }
    html, body {
      margin: 0; padding: 0; min-height: 100%;
      background: ${palette.pageBg};
      color: ${palette.text};
      font-family: var(--font-main);
      -webkit-font-smoothing: antialiased;
    }
    .page-shell {
      max-width: 1080px; margin: 20px auto; padding: 0 14px 28px;
    }
    .game-hud {
      position: relative; overflow: hidden; border-radius: 10px;
      background: ${palette.stageBg}; color: ${palette.text};
      border: ${safeThemeId === 'scroll-gold' || safeThemeId === 'botanical-herbarium' ? `8px solid ${palette.topbarBg}` : `1px solid ${palette.cardBorder}`};
      box-shadow: 0 22px 54px rgba(0, 0, 0, 0.45);
    }
    .hud-backdrop-wrap { position: absolute; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
    .hud-backdrop-media {
      position: absolute; inset: -10px;
      opacity: var(--hud-bg-opacity);
      filter: blur(var(--hud-bg-blur)) brightness(var(--hud-bg-bright));
    }
    .hud-backdrop-media img, .hud-backdrop-media svg,
    .hud-portrait-box img, .hud-portrait-box svg {
      width: 100%; height: 100%; object-fit: cover; display: block;
    }
    .hud-backdrop-vignette { position: absolute; inset: 0; background: ${palette.vignette}; }
    .hud-grain-layer {
      position: absolute; inset: 0; opacity: var(--hud-grain); pointer-events: none;
      filter: url(#${safeThemeId === 'hk-noir' ? 'filmGrainFilter' : 'paperGrainFilter'});
      background: ${safeThemeId === 'hk-noir' ? '#fff' : '#d8caa9'};
      mix-blend-mode: ${safeThemeId === 'hk-noir' ? 'overlay' : 'normal'};
    }
    .hud-inner { position: relative; z-index: 2; display: flex; flex-direction: column; }
    .hud-topbar {
      display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
      padding: ${slots.topbar.compact ? '8px 16px' : '14px 20px'};
      background: ${palette.topbarBg}; color: ${palette.topbarText};
      border-bottom: 2px solid ${palette.cardBorder}; opacity: var(--hud-topbar-opacity);
    }
    .hud-topbar-left { display: flex; align-items: center; gap: 11px; min-width: 0; flex: 1 1 240px; }
    .hud-seal-badge {
      background: var(--hud-accent); color: #f8f1e4; padding: 4px 8px; border-radius: 3px;
      font-size: 11.5px; font-weight: 700; letter-spacing: 0.06em; flex-shrink: 0;
    }
    .hud-title-block { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .hud-chapter-line { font-size: 11.5px; opacity: 0.78; overflow-wrap: anywhere; }
    .hud-location-line { font-size: ${slots.topbar.compact ? '13.5px' : '15px'}; font-weight: 700; overflow-wrap: anywhere; }
    .hud-topbar-right { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; min-width: 0; max-width: 100%; }
    .hud-pill {
      font-size: 11.5px; padding: 4px 9px; border-radius: 4px; white-space: nowrap;
      max-width: 100%; overflow: hidden; text-overflow: ellipsis;
      background: rgba(255,255,255,0.08); border: 1px solid ${palette.cardBorder};
      font-family: ${slots.typography.fontPreset === 'technical-mono' ? 'var(--font-mono)' : 'inherit'};
    }
    .mobile-toggle {
      display: none; width: 100%; border: none; padding: 9px 14px; font-size: 12px; font-weight: 600;
      background: ${palette.cardBg}; color: ${palette.text}; border-bottom: 1px solid ${palette.cardBorder};
      cursor: pointer; align-items: center; justify-content: space-between;
    }
    .hud-body {
      padding: 18px 20px 22px; display: grid; gap: 20px; align-items: start;
      grid-template-columns: 276px minmax(0, 1fr);
    }
    .game-hud[data-layout="cinema-top"] .hud-body { grid-template-columns: minmax(0, 1fr); gap: 16px; }
    .game-hud[data-layout="cinema-top"] .hud-left-rail { display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: 16px; }
    .game-hud[data-layout="minimal-dialogue"] .hud-body { grid-template-columns: minmax(0, 1fr); max-width: 780px; margin: 0 auto; }
    .game-hud[data-layout="minimal-dialogue"] .hud-left-rail { flex-direction: row; align-items: center; flex-wrap: wrap; }
    .game-hud[data-layout="minimal-dialogue"] .hud-portrait-card { width: 92px; }
    .game-hud[data-layout="compact-intel"] .hud-body { grid-template-columns: 248px minmax(0, 1fr); gap: 14px; padding: 14px 16px 18px; }
    .hud-left-rail { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
    .hud-portrait-card { margin: 0; position: relative; }
    .hud-portrait-card[data-hidden="true"] { display: none; }
    .hud-portrait-box { position: relative; aspect-ratio: 3 / 4; overflow: hidden; background: #141918; }
    .hud-portrait-box .art-scale { width: 100%; height: 100%; transform: scale(var(--hud-portrait-scale)); }
    .hud-portrait-box :is(img, svg) { filter: ${portraitFilter}; }
    .hud-portrait-card[data-frame="polaroid-tape"] { background: #ede5d4; color: #1f1b16; padding: 10px 10px 14px; transform: rotate(-1.3deg); box-shadow: 0 12px 26px rgba(0,0,0,0.42); }
    .hud-portrait-card[data-frame="scroll-frame"],
    .hud-portrait-card[data-frame="brass-plate"] { background: #18231e; color: #f2ead9; padding: 8px; border: 1.5px solid #b38b45; }
    .hud-portrait-card[data-frame="sonar-bezel"] { background: #171e27; color: #dbe8f5; padding: 7px; border: 1px solid rgba(237,244,251,0.16); }
    .hud-portrait-caption { display: flex; justify-content: space-between; gap: 8px; padding-top: 8px; font-weight: 700; font-size: 14px; }
    .hud-char-role { font-size: 11px; opacity: 0.76; margin-top: 2px; }
    .hud-stats-panel, .hud-inventory-panel {
      background: ${palette.cardBg}; border: 1px solid ${palette.cardBorder};
      padding: ${slots.stats.compact ? '8px 10px' : '12px 13px'}; border-radius: 4px;
      display: flex; flex-direction: column; gap: ${slots.stats.compact ? '6px' : '10px'};
    }
    .panel-kicker { display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; opacity: 0.75; letter-spacing: 0.06em; }
    .stats-grid { display: grid; grid-template-columns: repeat(${slots.stats.columns}, minmax(0, 1fr)); gap: ${slots.stats.compact ? '6px 8px' : '10px 12px'}; }
    .stat-head { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 4px; font-size: 12px; font-weight: 600; margin-bottom: 4px; }
    .bar-track { position: relative; height: ${slots.stats.compact ? '5px' : '8px'}; border-radius: 2px; overflow: hidden; background: rgba(128,128,128,0.22); }
    .bar-fill { height: 100%; background: ${palette.barFill}; transition: width 0.25s ease; ${slots.stats.glow === 'strong' ? 'box-shadow: 0 0 10px var(--hud-accent);' : ''} }
    .buff-list, .inv-grid { display: flex; flex-wrap: wrap; gap: 6px; }
    .buff-chip, .inv-item { font-size: 11.5px; padding: 3px 8px; border-radius: 3px; border: 1px solid ${palette.cardBorder}; background: rgba(128,128,128,0.08); }
    .inv-tag { font-size: 10px; padding: 1px 5px; border-radius: 2px; background: var(--hud-accent); color: #fff; margin-right: 5px; }
    .hud-right-stage { display: flex; flex-direction: column; gap: 15px; min-width: 0; }
    .dialogue-card {
      padding: ${slots.dialogue.padding === 'compact' ? '13px 16px' : slots.dialogue.padding === 'spacious' ? '26px 28px' : '20px 22px'};
      background: ${getDialogueSurfaceCss(slots.dialogue.surfaceStyle, slots.typography.accentColor).bg};
      color: ${getDialogueSurfaceCss(slots.dialogue.surfaceStyle, slots.typography.accentColor).color};
      border: ${getDialogueSurfaceCss(slots.dialogue.surfaceStyle, slots.typography.accentColor).border};
      ${slots.dialogue.borderAccent === 'gold-double' ? 'box-shadow: inset 0 0 0 4px rgba(179,139,69,0.2);' : ''}
      ${slots.dialogue.borderAccent === 'amber-rule' ? 'border-left: 3px solid var(--hud-accent);' : ''}
      ${slots.dialogue.borderAccent === 'ice-hairline' ? 'border-top: 2px solid var(--hud-accent);' : ''}
    }
    .speaker-row { display: flex; justify-content: space-between; margin-bottom: 10px; font-weight: 700; font-size: 13px; }
    .dialogue-text { margin: 0; font-size: var(--hud-dialogue-size); line-height: var(--hud-line-height); overflow-wrap: anywhere; }
    .choices-grid { display: grid; grid-template-columns: repeat(${slots.choices.columns}, minmax(0, 1fr)); gap: 9px; }
    .choice-btn {
      width: 100%; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 12px;
      padding: ${slots.choices.density === 'compact' ? '9px 12px' : '12px 14px'}; min-height: 48px;
      background: ${palette.choiceBg}; color: ${palette.choiceText};
      border: 1px solid ${palette.cardBorder};
      border-radius: ${slots.choices.buttonShape === 'rounded-card' ? '14px' : slots.choices.buttonShape === 'tactile-key' ? '5px' : '2px'};
      ${slots.choices.buttonShape === 'bamboo-slip' || slots.choices.buttonShape === 'hardware-switch' ? 'border-left: 4px solid var(--hud-accent);' : ''}
      transition: transform 0.14s ease, border-color 0.14s ease;
    }
    .choice-btn:hover { transform: translateY(-1px); border-color: var(--hud-accent); }
    .choice-idx {
      flex-shrink: 0; width: 24px; height: 24px; display: grid; place-items: center;
      background: var(--hud-accent); color: #fff; font-size: 11.5px; font-weight: 700; border-radius: 2px;
    }
    .choice-label { display: block; font-size: 13.5px; font-weight: 600; }
    .choice-hint { display: block; font-size: 11px; opacity: 0.72; margin-top: 2px; }
    .export-foot { text-align: center; font-size: 11px; color: ${palette.muted}; margin-top: 12px; opacity: 0.78; }
    @media (max-width: 640px) {
      .page-shell { margin: 0; padding: 0; }
      .game-hud { border-radius: 0; border-width: 4px; min-height: 100vh; }
      .mobile-toggle { display: flex; }
      .hud-body, .game-hud[data-layout="cinema-top"] .hud-body, .game-hud[data-layout="compact-intel"] .hud-body {
        grid-template-columns: minmax(0, 1fr); padding: 12px; gap: 12px;
      }
      .hud-left-rail, .game-hud[data-layout="cinema-top"] .hud-left-rail { display: flex; flex-direction: column; }
      .hud-portrait-card { display: flex; align-items: center; gap: 11px; transform: none !important; }
      .hud-portrait-box { width: 76px; height: 96px; aspect-ratio: auto; flex-shrink: 0; }
      .hud-stats-panel[data-mobile-collapsed="true"] { display: none; }
      .choices-grid { grid-template-columns: minmax(0, 1fr); }
    }
  </style>
</head>
<body>
  <svg width="0" height="0" style="position:absolute;pointer-events:none" aria-hidden="true">
    <defs>
      <filter id="paperGrainFilter"><feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch"/></filter>
      <filter id="filmGrainFilter"><feTurbulence type="fractalNoise" baseFrequency="1.35" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
    </defs>
  </svg>
  <main class="page-shell">
    <div id="mount"></div>
    <div class="export-foot">由「砚台 HUD 工坊」离线导出 · 主题：${theme.name} · 8槽位确定性隔离架构</div>
  </main>
  <script>
    const DATA = ${escapeScriptJson(embeddedPayload)};
    const CN = ['壹','贰','叁','肆','伍','陆'];
    let runtime = createRuntime();
    let mobileStatsOpen = false;
    function createRuntime() {
      return {
        nodeId: DATA.story.startNode,
        stats: DATA.story.stats.map(s => Object.assign({}, s)),
        buffs: DATA.story.buffs.map(b => Object.assign({}, b)),
        inventory: DATA.story.inventory.map(i => Object.assign({}, i)),
      };
    }
    function esc(v) {
      return String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }
    function mediaHtml(url, svg, alt) {
      if (!url) return svg;
      return '<img src="' + esc(url) + '" alt="' + esc(alt) + '" onerror="this.style.display=\\'none\\';this.nextElementSibling.style.display=\\'block\\';" /><div style="display:none;width:100%;height:100%">' + svg + '</div>';
    }
    function render() {
      const s = DATA.story;
      const slots = DATA.slots;
      const node = s.nodes[runtime.nodeId] || s.nodes[s.startNode];
      const statsHtml = runtime.stats.map(st => {
        const pct = Math.max(0, Math.min(100, (st.value / (st.max || 100)) * 100));
        return '<div><div class="stat-head"><span>' + esc(st.label) + '</span>' +
          (slots.stats.showNumeric ? '<span>' + st.value + esc(st.unit || '') + '</span>' : '') +
          '</div><div class="bar-track"><div class="bar-fill" style="width:' + pct.toFixed(1) + '%"></div></div></div>';
      }).join('');
      const choicesHtml = (node.choices || []).map((c, idx) => {
        const badge = DATA.themeId === 'scroll-gold' ? (CN[idx] || (idx + 1)) : (DATA.themeId === 'hk-noir' ? String.fromCharCode(65 + idx) : ('0' + (idx + 1)));
        return '<button type="button" class="choice-btn" data-choice="' + esc(c.id) + '">' +
          (slots.choices.showIndexBadge ? '<span class="choice-idx">' + badge + '</span>' : '') +
          '<span><span class="choice-label">' + esc(c.label) + '</span>' +
          (c.hint ? '<span class="choice-hint">' + esc(c.hint) + '</span>' : '') + '</span></button>';
      }).join('');
      document.getElementById('mount').innerHTML =
        '<div class="game-hud" data-layout="' + esc(slots.portrait.stageLayout) + '">' +
          '<div class="hud-backdrop-wrap"><div class="hud-backdrop-media">' + mediaHtml(s.assets.backdropUrl, s.assets.sceneSvg, s.title) + '</div><div class="hud-backdrop-vignette"></div><div class="hud-grain-layer"></div></div>' +
          '<div class="hud-inner">' +
            '<header class="hud-topbar"><div class="hud-topbar-left">' +
              (slots.topbar.showSeal ? '<span class="hud-seal-badge">' + esc(s.character.seal) + '</span>' : '') +
              '<div class="hud-title-block"><span class="hud-chapter-line">' + esc(s.title) + ' · ' + esc(s.meta.chapter) + '</span><span class="hud-location-line">' + esc(node.location || s.meta.location) + '</span></div>' +
            '</div><div class="hud-topbar-right"><span class="hud-pill">' + esc(node.time || s.meta.time) + '</span>' +
              (slots.topbar.showWeather ? '<span class="hud-pill">' + esc(s.meta.weather) + '</span>' : '') +
            '</div></header>' +
            '<button type="button" class="mobile-toggle" id="mToggle"><span>状态指标 (' + runtime.stats.length + ') · 状态 (' + runtime.buffs.length + ')</span><span>' + (mobileStatsOpen ? '收起 ▲' : '展开 ▼') + '</span></button>' +
            '<div class="hud-body">' +
              '<div class="hud-left-rail">' +
                '<figure class="hud-portrait-card" data-frame="' + esc(slots.portrait.frameStyle) + '" data-hidden="' + (slots.portrait.visible ? 'false' : 'true') + '">' +
                  '<div class="hud-portrait-box"><div class="art-scale">' + mediaHtml(s.assets.portraitUrl, s.assets.portraitSvg, s.character.name) + '</div></div>' +
                  '<div><figcaption class="hud-portrait-caption"><span>' + esc(s.character.name) + '</span><span style="font-size:11px;opacity:.75">' + esc(node.mood || s.character.mood) + '</span></figcaption><div class="hud-char-role">' + esc(s.character.title) + '</div></div>' +
                '</figure>' +
                '<section class="hud-stats-panel" data-mobile-collapsed="' + (mobileStatsOpen ? 'false' : 'true') + '">' +
                  '<div class="panel-kicker"><span>角色指标</span><span>' + runtime.stats.length + ' 项</span></div>' +
                  '<div class="stats-grid">' + statsHtml + '</div>' +
                  '<div class="buff-list">' + runtime.buffs.map(b => '<span class="buff-chip">' + esc(b.label) + '</span>').join('') + '</div>' +
                '</section>' +
              '</div>' +
              '<div class="hud-right-stage">' +
                '<article class="dialogue-card">' +
                  (slots.dialogue.showSpeakerTag ? '<div class="speaker-row"><span>' + esc(node.speaker || s.character.name) + ' · ' + esc(node.role || s.character.title) + '</span></div>' : '') +
                  '<p class="dialogue-text">' + esc(node.text) + '</p>' +
                '</article>' +
                '<section class="choices-grid">' + choicesHtml + '</section>' +
                '<section class="hud-inventory-panel"><div class="panel-kicker"><span>随身线索与物证</span><span>' + runtime.inventory.length + ' 件</span></div><div class="inv-grid">' +
                  runtime.inventory.map(it => '<span class="inv-item">' + (slots.inventory.showTag ? '<span class="inv-tag">' + esc(it.tag || '物证') + '</span>' : '') + esc(it.name) + '</span>').join('') +
                '</div></section>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }
    document.getElementById('mount').addEventListener('click', function(e) {
      if (e.target.closest('#mToggle')) { mobileStatsOpen = !mobileStatsOpen; render(); return; }
      const btn = e.target.closest('[data-choice]');
      if (!btn) return;
      const node = DATA.story.nodes[runtime.nodeId] || DATA.story.nodes[DATA.story.startNode];
      const ch = (node.choices || []).find(c => c.id === btn.dataset.choice);
      if (!ch) return;
      const fx = ch.effects || {};
      if (fx.resetStats) { runtime = createRuntime(); }
      else {
        if (fx.stats) Object.entries(fx.stats).forEach(([k, d]) => { const st = runtime.stats.find(x => x.id === k); if (st) st.value = Math.round(st.value + d); });
        if (fx.addItem && !runtime.inventory.some(i => i.id === fx.addItem.id)) runtime.inventory.push(Object.assign({}, fx.addItem));
        if (fx.addBuff && !runtime.buffs.some(b => b.label === fx.addBuff.label)) runtime.buffs.push(Object.assign({}, fx.addBuff));
        if (ch.next && DATA.story.nodes[ch.next]) runtime.nodeId = ch.next;
      }
      render();
    });
    render();
  </script>
</body>
</html>`;

  const size = formatByteSize(content);
  const previewLines = content.split('\n').slice(0, 22).join('\n') + '\n  <!-- ... 完整内联样式、剧情分支数据与交互引擎已打包 ... -->';

  return {
    filename,
    content,
    byteSize: size.bytes,
    sizeLabel: size.label,
    previewSnippet: previewLines,
  };
}

/**
 * 2. Build SillyTavern / 酒馆 Custom CSS Theme Pack
 */
export function buildSillyTavernCss({ story, themeId, slots, hashes }) {
  const safeThemeId = THEME_PALETTES[themeId] ? themeId : 'scroll-gold';
  const theme = THEME_CATALOG[safeThemeId] || THEME_CATALOG['scroll-gold'];
  const palette = THEME_PALETTES[safeThemeId];
  const dlg = getDialogueSurfaceCss(slots.dialogue.surfaceStyle, slots.typography.accentColor);
  const fontStack = FONT_STACKS[slots.typography.fontPreset] || FONT_STACKS['editorial-serif'];
  const portraitFilter = getPortraitFilterCss(slots.portrait.filter);
  const slotHashes = hashes || computeSlotHashes(slots);
  const filename = `yantai-sillytavern-${safeThemeId}.css`;

  const paddingCss =
    slots.dialogue.padding === 'compact'
      ? '10px 14px'
      : slots.dialogue.padding === 'spacious'
        ? '22px 26px'
        : '16px 20px';

  const borderExtra =
    slots.dialogue.borderAccent === 'gold-double'
      ? 'box-shadow: inset 0 0 0 3px rgba(179, 139, 69, 0.22), 0 8px 22px rgba(0, 0, 0, 0.24);'
      : slots.dialogue.borderAccent === 'amber-rule'
        ? 'border-left: 3px solid var(--yt-accent) !important;'
        : 'border-top: 2px solid var(--yt-accent) !important;';

  const avatarFrameCss =
    slots.portrait.frameStyle === 'polaroid-tape'
      ? 'padding: 4px 4px 10px; background: #ede5d4; border-radius: 2px; transform: rotate(-1.5deg); box-shadow: 0 6px 16px rgba(0,0,0,0.4);'
      : slots.portrait.frameStyle === 'scroll-frame' || slots.portrait.frameStyle === 'brass-plate'
        ? 'padding: 3px; background: #18201e; border: 1.5px solid #b38b45; border-radius: 2px;'
        : slots.portrait.frameStyle === 'sonar-bezel'
          ? 'padding: 2px; background: #171e27; border: 1px solid var(--yt-accent); border-radius: 3px;'
          : 'border-radius: 10px; border: none;';

  const content = `/* ==========================================================================
   砚台 HUD 工坊 · SillyTavern / 酒馆美化主题包
   作品参考: ${String(story.title || '').replace(/\*\//g, '* /')}
   主题方向: ${theme.name} (${safeThemeId})
   8槽位哈希: ${Object.entries(slotHashes).map(([k, v]) => `${k}=${v}`).join(' | ')}
   使用方法: SillyTavern -> 用户设置 (User Settings) -> Custom CSS -> 粘贴保存
   ========================================================================== */

:root {
  --yt-page-bg: ${palette.pageBg};
  --yt-stage-bg: ${palette.stageBg};
  --yt-surface-bg: ${dlg.bg};
  --yt-surface-text: ${dlg.color};
  --yt-accent: ${slots.typography.accentColor};
  --yt-border: ${palette.cardBorder};
  --yt-font-main: ${fontStack};
  --yt-dialogue-size: ${slots.typography.dialogueSizePx}px;
  --yt-line-height: ${slots.typography.lineHeight};
}

/* 主对话舞台背景与氛围暗角 (Backdrop Slot) */
#sheld,
#chat {
  background-color: var(--yt-stage-bg) !important;
  background-image: radial-gradient(
    ellipse at 50% 40%,
    transparent 28%,
    rgba(8, 10, 10, ${slots.backdrop.vignette}) 100%
  ) !important;
  font-family: var(--yt-font-main) !important;
}

/* 单条角色消息卡片 (Dialogue Slot + Typography Slot) */
#chat .mes {
  margin: 12px 10px !important;
  padding: ${paddingCss} !important;
  background: var(--yt-surface-bg) !important;
  color: var(--yt-surface-text) !important;
  border: ${dlg.border} !important;
  border-radius: ${slots.choices.buttonShape === 'rounded-card' ? '12px' : '4px'} !important;
  ${borderExtra}
  backdrop-filter: ${slots.backdrop.blurPx > 0 ? `blur(${slots.backdrop.blurPx}px)` : 'none'};
}

/* 用户发言气泡轻度区分 */
#chat .mes[is_user="true"] {
  border-color: var(--yt-accent) !important;
  opacity: 0.96;
}

/* 说话人姓名标牌 (Topbar / Speaker Tag) */
#chat .mes .ch_name .name_text {
  color: var(--yt-accent) !important;
  font-weight: 700 !important;
  letter-spacing: 0.04em;
}

/* 对白正文排版 (Typography Slot) */
#chat .mes .mes_block .mes_text {
  color: var(--yt-surface-text) !important;
  font-size: var(--yt-dialogue-size) !important;
  line-height: var(--yt-line-height) !important;
  letter-spacing: 0.015em;
}

/* 角色头像画框与滤镜 (Portrait Slot) */
#chat .mes .mes_avatar img {
  ${avatarFrameCss}
  filter: ${portraitFilter};
  transform: scale(${((slots.portrait.scale || 100) / 100).toFixed(2)});
  transition: transform 0.2s ease, filter 0.2s ease;
}

/* 底部输入台与交互按键 (Choices / Topbar Materiality) */
#send_form {
  background: ${palette.topbarBg} !important;
  border-top: 1.5px solid var(--yt-border) !important;
  opacity: ${slots.topbar.opacity};
}

#send_textarea {
  background: var(--yt-surface-bg) !important;
  color: var(--yt-surface-text) !important;
  border: 1px solid var(--yt-border) !important;
  font-family: var(--yt-font-main) !important;
  font-size: 14.5px !important;
}

#send_but,
.mes_buttons .mes_button:hover {
  color: var(--yt-accent) !important;
}
`;

  const size = formatByteSize(content);
  return {
    filename,
    content,
    byteSize: size.bytes,
    sizeLabel: size.label,
  };
}

/**
 * 3. Build 8-Slot Deterministic JSON Configuration Snapshot
 */
export function buildSlotConfigJson({ story, themeId, slots, hashes }) {
  const safeThemeId = THEME_CATALOG[themeId] ? themeId : 'scroll-gold';
  const slotHashes = hashes || computeSlotHashes(slots);
  const storySlug = safeSlug(story.id, 'custom');
  const filename = `yantai-slots-${storySlug}-${safeThemeId}.json`;

  const payload = {
    schemaVersion: 'yantai-hud-8slot/v2',
    exportedAt: new Date().toISOString(),
    story: {
      id: story.id,
      title: story.title,
      genre: story.genre,
      isCustom: Boolean(story.isCustom),
    },
    themeId: safeThemeId,
    themeName: THEME_CATALOG[safeThemeId]?.name || safeThemeId,
    slotHashes,
    slots,
  };

  const content = JSON.stringify(payload, null, 2);
  const size = formatByteSize(content);
  return {
    filename,
    content,
    byteSize: size.bytes,
    sizeLabel: size.label,
  };
}

/**
 * 4. Build Pre-Filled Commercial Commission & Theme Pack Inquiry Brief
 */
export function buildCommissionBrief({ story, themeId, slots, hashes }) {
  const theme = THEME_CATALOG[themeId] || THEME_CATALOG['scroll-gold'];
  const layout = LAYOUT_MODES.find((m) => m.id === slots.portrait?.stageLayout);
  const slotHashes = hashes || computeSlotHashes(slots);
  const fingerprint = Object.entries(slotHashes)
    .map(([k, v]) => `${k}:${v}`)
    .join(' / ');

  const text = [
    `【砚台 HUD 工坊 · 主题源码包 / 专属定制咨询】`,
    `当前参考作品：${story.title}（${story.genre || '互动叙事'}）`,
    `偏好主题方向：${theme.name}（${theme.id}）`,
    `当前舞台骨架：${layout?.label || slots.portrait?.stageLayout} | 主强调色：${slots.typography?.accentColor}`,
    `8槽位状态指纹：${fingerprint}`,
    `意向方案：[ ] ¥59 创作者高精主题源码包   [ ] ¥499起 专属世界观定制 / 商业 Agent 集成`,
    `补充说明：（请附上你的作品 JSON / 3-5 个美术参考链接或 SillyTavern 宿主环境）`,
  ].join('\n');

  const subject = `[砚台 HUD] 主题包/定制咨询 - ${story.title} (${theme.shortName})`;
  const mailtoUrl = `mailto:${COMMISSION_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

  return {
    email: COMMISSION_EMAIL,
    subject,
    text,
    mailtoUrl,
  };
}
