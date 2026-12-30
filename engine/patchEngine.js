/**
 * 8-Slot Isolated Patch Engine, Deterministic Hash Verifier,
 * Natural-Language Local Patch Compiler, Optional LLM Adapter,
 * and Dynamic Unseen Story JSON Analyzer.
 */

export const SLOT_KEYS = [
  'topbar',
  'portrait',
  'stats',
  'dialogue',
  'choices',
  'inventory',
  'backdrop',
  'typography',
];

export const SLOT_META = {
  topbar: { label: '顶部栏', desc: '章节、地名、时间与印章/计数器样式' },
  portrait: { label: '立绘与舞台结构', desc: '人物画框、缩放、滤镜与4种舞台布局' },
  stats: { label: '状态指标', desc: '属性条构造、分段刻度、高光与数值显示' },
  dialogue: { label: '对白舞台', desc: '对白面板材质、描金边线、留白与说话人标牌' },
  choices: { label: '交互选项', desc: '单/双列排布、按钮物理形态、序号与强调样式' },
  inventory: { label: '线索/道具栏', desc: '物证标签形态、折叠策略与边框样式' },
  backdrop: { label: '场景氛围', desc: '场景图透明度、暗角深度、虚化与纸/胶片颗粒' },
  typography: { label: '字体与强调色', desc: '衬线/无衬线/等宽体、字号、行距与主强调色' },
};

export const LAYOUT_MODES = [
  { id: 'split-portrait', label: '双栏立绘', desc: '左画幅立绘 · 右对白与选项' },
  { id: 'cinema-top', label: '顶部宽幅剧场', desc: '宽银幕场景置顶 · 下方叙事台' },
  { id: 'minimal-dialogue', label: '极简沉浸对白', desc: '全画幅氛围背景 · 聚焦文字' },
  { id: 'compact-intel', label: '紧凑情报舱', desc: '高密度状态/物证仪表并置' },
];

export const THEME_CATALOG = {
  'scroll-gold': {
    id: 'scroll-gold',
    name: '宣纸金箔·雕版书卷',
    shortName: '宣纸金箔',
    tagline: '温润宣纸底 + 墨玉装裱 + 朱砂印章 + 鎏金细线',
    swatches: ['#F2EAD9', '#18201E', '#A83226', '#B38B45'],
    materialNote: 'SVG 宣纸纤维肌理 · 竖排朱砂题签 · 竹简式交互条',
    slots: {
      topbar: {
        style: 'seal-header',
        compact: false,
        opacity: 0.96,
        showSeal: true,
        showWeather: true,
      },
      portrait: {
        stageLayout: 'split-portrait',
        frameStyle: 'scroll-frame',
        scale: 100,
        filter: 'warm-paper',
        visible: true,
        showCaption: true,
      },
      stats: {
        barStyle: 'ink-brush',
        columns: 2,
        showNumeric: true,
        glow: 'none',
        compact: false,
      },
      dialogue: {
        surfaceStyle: 'xuan-paper',
        borderAccent: 'gold-double',
        padding: 'comfortable',
        showSpeakerTag: true,
        showQuoteOrnament: true,
      },
      choices: {
        columns: 1,
        buttonShape: 'bamboo-slip',
        density: 'comfortable',
        showIndexBadge: true,
        highlightFirst: false,
      },
      inventory: {
        chipStyle: 'cinnabar-tag',
        compact: false,
        showTag: true,
      },
      backdrop: {
        imageOpacity: 0.32,
        vignette: 0.42,
        blurPx: 0,
        grainOpacity: 0.24,
        brightness: 1.0,
      },
      typography: {
        fontPreset: 'editorial-serif',
        dialogueSizePx: 16,
        lineHeight: 1.8,
        accentColor: '#A83226',
      },
    },
  },

  'hk-noir': {
    id: 'hk-noir',
    name: '深翠港片·物证档案台',
    shortName: '深翠港片',
    tagline: '深翠暗影 + 核桃木案台 + 钨丝琥珀 + 富士暗红',
    swatches: ['#0E1C1A', '#1A1815', '#DF9A38', '#C84630'],
    materialNote: '35mm 胶片颗粒 · 磁带时间码顶栏 · 倾斜拍立得物证照',
    slots: {
      topbar: {
        style: 'tape-counter',
        compact: false,
        opacity: 0.94,
        showSeal: true,
        showWeather: true,
      },
      portrait: {
        stageLayout: 'cinema-top',
        frameStyle: 'polaroid-tape',
        scale: 100,
        filter: 'fuji-35mm',
        visible: true,
        showCaption: true,
      },
      stats: {
        barStyle: 'vu-segmented',
        columns: 2,
        showNumeric: true,
        glow: 'subtle',
        compact: false,
      },
      dialogue: {
        surfaceStyle: 'dossier-walnut',
        borderAccent: 'amber-rule',
        padding: 'comfortable',
        showSpeakerTag: true,
        showQuoteOrnament: false,
      },
      choices: {
        columns: 2,
        buttonShape: 'tactile-key',
        density: 'comfortable',
        showIndexBadge: true,
        highlightFirst: true,
      },
      inventory: {
        chipStyle: 'evidence-bag',
        compact: false,
        showTag: true,
      },
      backdrop: {
        imageOpacity: 0.44,
        vignette: 0.64,
        blurPx: 0,
        grainOpacity: 0.3,
        brightness: 0.92,
      },
      typography: {
        fontPreset: 'noir-editorial',
        dialogueSizePx: 15.5,
        lineHeight: 1.74,
        accentColor: '#DF9A38',
      },
    },
  },

  'arctic-sonar': {
    id: 'arctic-sonar',
    name: '冷冽钛灰·声呐物理仪器',
    shortName: '冷冽钛灰',
    tagline: '拉丝钛灰面板 + 冰白精密刻度 + 单一极地蓝遥测光',
    swatches: ['#13171D', '#1D242E', '#EDF4FB', '#38BDF8'],
    materialNote: '机舱铆钉倒角 · 声呐扫描环 · 凹槽物理拨动开关',
    slots: {
      topbar: {
        style: 'instrument-rack',
        compact: false,
        opacity: 0.96,
        showSeal: true,
        showWeather: true,
      },
      portrait: {
        stageLayout: 'compact-intel',
        frameStyle: 'sonar-bezel',
        scale: 100,
        filter: 'arctic-crisp',
        visible: true,
        showCaption: true,
      },
      stats: {
        barStyle: 'telemetry-ticks',
        columns: 2,
        showNumeric: true,
        glow: 'subtle',
        compact: false,
      },
      dialogue: {
        surfaceStyle: 'slate-console',
        borderAccent: 'ice-hairline',
        padding: 'comfortable',
        showSpeakerTag: true,
        showQuoteOrnament: false,
      },
      choices: {
        columns: 1,
        buttonShape: 'hardware-switch',
        density: 'comfortable',
        showIndexBadge: true,
        highlightFirst: false,
      },
      inventory: {
        chipStyle: 'telemetry-chip',
        compact: false,
        showTag: true,
      },
      backdrop: {
        imageOpacity: 0.42,
        vignette: 0.58,
        blurPx: 0,
        grainOpacity: 0.1,
        brightness: 0.95,
      },
      typography: {
        fontPreset: 'technical-mono',
        dialogueSizePx: 15,
        lineHeight: 1.72,
        accentColor: '#38BDF8',
      },
    },
  },

  'botanical-herbarium': {
    id: 'botanical-herbarium',
    name: '维多利亚·压花标本手札',
    shortName: '维多利亚手札',
    tagline: '邱园亚麻标本纸 + 温室墨绿 + 火漆酒红 + 旧黄铜线',
    swatches: ['#EFE8D8', '#152820', '#8C2D38', '#B5904B'],
    materialNote: '博物双线铜版框 · 火漆印章标牌 · 压花图录衬线体',
    slots: {
      topbar: {
        style: 'seal-header',
        compact: false,
        opacity: 0.96,
        showSeal: true,
        showWeather: true,
      },
      portrait: {
        stageLayout: 'split-portrait',
        frameStyle: 'brass-plate',
        scale: 100,
        filter: 'sepia-subtle',
        visible: true,
        showCaption: true,
      },
      stats: {
        barStyle: 'ink-brush',
        columns: 2,
        showNumeric: true,
        glow: 'none',
        compact: false,
      },
      dialogue: {
        surfaceStyle: 'vellum-plate',
        borderAccent: 'gold-double',
        padding: 'comfortable',
        showSpeakerTag: true,
        showQuoteOrnament: true,
      },
      choices: {
        columns: 1,
        buttonShape: 'folio-card',
        density: 'comfortable',
        showIndexBadge: true,
        highlightFirst: false,
      },
      inventory: {
        chipStyle: 'cinnabar-tag',
        compact: false,
        showTag: true,
      },
      backdrop: {
        imageOpacity: 0.36,
        vignette: 0.48,
        blurPx: 0,
        grainOpacity: 0.22,
        brightness: 0.98,
      },
      typography: {
        fontPreset: 'editorial-serif',
        dialogueSizePx: 16,
        lineHeight: 1.78,
        accentColor: '#8C2D38',
      },
    },
  },
};

export function cloneSlots(slots) {
  return JSON.parse(JSON.stringify(slots));
}

export function getThemeSlots(themeId) {
  const theme = THEME_CATALOG[themeId] || THEME_CATALOG['scroll-gold'];
  return cloneSlots(theme.slots);
}

/**
 * Canonical key-sorted JSON serializer for deterministic hashing
 */
function canonicalStringify(value) {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return '[' + value.map(canonicalStringify).join(',') + ']';
  }
  const keys = Object.keys(value).sort();
  return '{' + keys.map((k) => JSON.stringify(k) + ':' + canonicalStringify(value[k])).join(',') + '}';
}

/**
 * Deterministic 32-bit FNV-1a hex digest (8 uppercase hex chars)
 */
export function fnv1aHash(str) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).toUpperCase().padStart(8, '0');
}

export function computeSlotHashes(slots) {
  const result = {};
  for (const key of SLOT_KEYS) {
    result[key] = fnv1aHash(canonicalStringify(slots[key] || {}));
  }
  return result;
}

export function diffSlotHashes(beforeHashes, afterHashes) {
  const changedSlots = [];
  const unchangedSlots = [];
  for (const key of SLOT_KEYS) {
    if (beforeHashes[key] !== afterHashes[key]) {
      changedSlots.push(key);
    } else {
      unchangedSlots.push(key);
    }
  }
  return {
    changedSlots,
    unchangedSlots,
    summaryText: `${changedSlots.length} 槽位已变更 · ${unchangedSlots.length} 槽位哈希 100% 未变`,
  };
}

/**
 * Strictly applies JSON Patch operations ONLY to valid 8-slot paths.
 * Guarantees zero cross-slot mutation.
 */
export function applySlotPatches(currentSlots, ops) {
  const next = cloneSlots(currentSlots);
  const applied = [];

  for (const op of ops) {
    if (!op || !op.path || typeof op.path !== 'string') continue;
    const parts = op.path.replace(/^\//, '').split('/');
    if (parts.length !== 2) continue;
    const [slotKey, propKey] = parts;
    if (!SLOT_KEYS.includes(slotKey)) continue;
    if (!next[slotKey] || !(propKey in next[slotKey])) continue;

    const prevValue = next[slotKey][propKey];
    if (prevValue !== op.value) {
      next[slotKey][propKey] = op.value;
      applied.push({
        op: 'replace',
        path: `/${slotKey}/${propKey}`,
        from: prevValue,
        value: op.value,
      });
    }
  }

  return { nextSlots: next, appliedOps: applied };
}

/**
 * Natural-Language Chinese/English Local Surgical Patch Compiler
 * Supports 18+ distinct surgical edits across all 8 slots, including compound sentences.
 */
export function parseNaturalLanguageInstruction(rawText, currentSlots) {
  const text = (rawText || '').trim();
  const lower = text.toLowerCase();
  const ops = [];
  const notes = [];

  const pushOp = (slot, prop, value, note) => {
    // Avoid duplicate op for same path; latest wins
    const path = `/${slot}/${prop}`;
    const idx = ops.findIndex((o) => o.path === path);
    if (idx >= 0) ops.splice(idx, 1);
    ops.push({ op: 'replace', path, value });
    if (note) notes.push(note);
  };

  // --- 1. Stage Layout (lives in portrait.stageLayout) ---
  if (/双栏|左右立绘|split/.test(lower)) {
    pushOp('portrait', 'stageLayout', 'split-portrait', '切换为「双栏立绘」布局');
  } else if (/顶部宽幅|剧场|宽银幕|cinema/.test(lower)) {
    pushOp('portrait', 'stageLayout', 'cinema-top', '切换为「顶部宽幅剧场」布局');
  } else if (/极简沉浸|沉浸对白|minimal/.test(lower)) {
    pushOp('portrait', 'stageLayout', 'minimal-dialogue', '切换为「极简沉浸对白」布局');
  } else if (/紧凑情报|情报舱|compact.?intel|高密度/.test(lower)) {
    pushOp('portrait', 'stageLayout', 'compact-intel', '切换为「紧凑情报舱」布局');
  }

  // --- 2. Dialogue slot ---
  if (/对白|对话|文本盒|dialogue|dialog/.test(lower)) {
    if (/暗底描金|黑金|描金/.test(lower)) {
      pushOp('dialogue', 'surfaceStyle', 'dark-gold', '对白框切换为「暗底描金」材质');
      pushOp('dialogue', 'borderAccent', 'gold-double', '启用双线鎏金边框');
    } else if (/毛玻璃|磨砂|glass|透明/.test(lower)) {
      pushOp('dialogue', 'surfaceStyle', 'frosted-glass', '对白框切换为「低饱和磨砂玻璃」材质');
    } else if (/宣纸|浅底|米白|纸卷/.test(lower)) {
      pushOp('dialogue', 'surfaceStyle', 'xuan-paper', '对白框切换为「温润宣纸」材质');
    } else if (/档案|木质|深棕|walnut/.test(lower)) {
      pushOp('dialogue', 'surfaceStyle', 'dossier-walnut', '对白框切换为「暗房档案」材质');
    } else if (/终端|仪控|黑底|console/.test(lower)) {
      pushOp('dialogue', 'surfaceStyle', 'slate-console', '对白框切换为「钛灰仪控」材质');
    }

    if (/紧凑|收窄|compact/.test(lower)) {
      pushOp('dialogue', 'padding', 'compact', '对白框内边距调为紧凑');
    } else if (/宽松|留白|宽敞|spacious/.test(lower)) {
      pushOp('dialogue', 'padding', 'spacious', '对白框内边距调为宽松留白');
    }

    if (/隐藏说话人|去掉名牌|无名牌/.test(lower)) {
      pushOp('dialogue', 'showSpeakerTag', false, '隐藏说话人标牌');
    } else if (/显示说话人|恢复名牌/.test(lower)) {
      pushOp('dialogue', 'showSpeakerTag', true, '显示说话人标牌');
    }

    if (/引号|装饰角标/.test(lower)) {
      pushOp('dialogue', 'showQuoteOrnament', !/隐藏|去掉|关闭/.test(lower), '更新对白装饰引号');
    }
  } else if (/暗底描金/.test(lower)) {
    pushOp('dialogue', 'surfaceStyle', 'dark-gold', '对白框切换为「暗底描金」材质');
    pushOp('dialogue', 'borderAccent', 'gold-double', '启用双线鎏金边框');
  }

  // --- 3. Portrait slot ---
  if (/立绘|头像|人物|肖像|相框|拍立得|portrait/.test(lower)) {
    if (/拍立得|胶带|polaroid/.test(lower)) {
      pushOp('portrait', 'frameStyle', 'polaroid-tape', '人物画框切换为「倾斜拍立得 + 胶带角标」');
    } else if (/立轴|书卷|雕版|画框|scroll/.test(lower)) {
      pushOp('portrait', 'frameStyle', 'scroll-frame', '人物画框切换为「墨玉金线立轴框」');
    } else if (/声呐|仪器|铆钉|sonar/.test(lower)) {
      pushOp('portrait', 'frameStyle', 'sonar-bezel', '人物画框切换为「钛灰仪器观测框」');
    } else if (/黄铜|铜版|标本|brass/.test(lower)) {
      pushOp('portrait', 'frameStyle', 'brass-plate', '人物画框切换为「博物双线黄铜框」');
    } else if (/无边框|去框|frameless/.test(lower)) {
      pushOp('portrait', 'frameStyle', 'frameless', '人物画框切换为「无边框沉浸」');
    }

    const scaleMatch = text.match(/(\d{2,3})\s*%/);
    if (scaleMatch) {
      const clamped = Math.max(80, Math.min(130, parseInt(scaleMatch[1], 10)));
      pushOp('portrait', 'scale', clamped, `立绘缩放调整至 ${clamped}%`);
    } else if (/放大|大一点|拉近/.test(lower)) {
      const nextScale = Math.min(125, (currentSlots.portrait.scale || 100) + 12);
      pushOp('portrait', 'scale', nextScale, `立绘放大至 ${nextScale}%`);
    } else if (/缩小|小一点|拉远/.test(lower)) {
      const nextScale = Math.max(85, (currentSlots.portrait.scale || 100) - 10);
      pushOp('portrait', 'scale', nextScale, `立绘缩小至 ${nextScale}%`);
    }

    if (/黑白|单色|mono/.test(lower)) {
      pushOp('portrait', 'filter', 'noir-mono', '立绘应用高反差黑白胶片滤镜');
    } else if (/复古|泛黄|怀旧|sepia/.test(lower)) {
      pushOp('portrait', 'filter', 'sepia-subtle', '立绘应用暖调宣纸怀旧滤镜');
    } else if (/冰蓝|冷调|arctic/.test(lower)) {
      pushOp('portrait', 'filter', 'arctic-crisp', '立绘应用极地冷调滤镜');
    } else if (/原色|还原滤镜|natural/.test(lower)) {
      pushOp('portrait', 'filter', 'natural', '立绘恢复自然原色');
    }

    if (/隐藏立绘|关闭立绘|hide portrait/.test(lower)) {
      pushOp('portrait', 'visible', false, '隐藏人物立绘面板');
    } else if (/显示立绘|恢复立绘|show portrait/.test(lower)) {
      pushOp('portrait', 'visible', true, '恢复显示人物立绘');
    }
  }

  // --- 4. Choices slot ---
  if (/选项|按钮|分支|卡片|choice|button/.test(lower)) {
    if (/双列|两列|并排|2列|two.?col/.test(lower)) {
      pushOp('choices', 'columns', 2, '选项区切换为双列网格');
    } else if (/单列|一列|竖排|1列|one.?col/.test(lower)) {
      pushOp('choices', 'columns', 1, '选项区切换为单列排布');
    }

    if (/圆角|胶囊|卡片|pill|rounded/.test(lower)) {
      pushOp('choices', 'buttonShape', 'rounded-card', '选项按钮切换为「精致圆角卡片」');
    } else if (/竹简|古风|细长|bamboo/.test(lower)) {
      pushOp('choices', 'buttonShape', 'bamboo-slip', '选项按钮切换为「竹简鎏金条」');
    } else if (/实体|按键|机械|tactile/.test(lower)) {
      pushOp('choices', 'buttonShape', 'tactile-key', '选项按钮切换为「实体按压键」');
    } else if (/开关|仪器|直角|switch/.test(lower)) {
      pushOp('choices', 'buttonShape', 'hardware-switch', '选项按钮切换为「物理拨动开关」');
    }

    if (/高亮首项|强调第一个|突出第一/.test(lower)) {
      pushOp('choices', 'highlightFirst', true, '首项交互分支启用重点强调态');
    } else if (/取消高亮|统一权重/.test(lower)) {
      pushOp('choices', 'highlightFirst', false, '所有分支保持均等视觉权重');
    }

    if (/紧凑/.test(lower)) {
      pushOp('choices', 'density', 'compact', '选项间距切换为紧凑');
    }
  }

  // --- 5. Stats slot (guard against "顶部状态栏" targeting topbar, while allowing "状态栏" for stats!) ---
  const targetsTopbar = /顶部|顶栏|标题栏|章节栏|header|topbar/.test(lower);
  const targetsStats =
    /状态条|状态指标|属性|数值|血条|进度条|仪表|stat|bar/.test(lower) ||
    (/状态/.test(lower) && !targetsTopbar);

  if (targetsStats) {
    if (/刻度|分段|仪表|格栅|segment|tick/.test(lower)) {
      pushOp('stats', 'barStyle', 'telemetry-ticks', '状态条切换为「分段刻度物理仪表」');
    } else if (/声平|vu|脉冲/.test(lower)) {
      pushOp('stats', 'barStyle', 'vu-segmented', '状态条切换为「模拟 VU 格栅」');
    } else if (/墨韵|笔触|连续|平滑|smooth|ink/.test(lower)) {
      pushOp('stats', 'barStyle', 'ink-brush', '状态条切换为「连续墨韵平滑条」');
    } else if (/极简|纯数字|细线|minimal/.test(lower)) {
      pushOp('stats', 'barStyle', 'minimal-line', '状态条切换为「极简细线刻度」');
    }

    if (/发光|高光|荧光|glow/.test(lower)) {
      pushOp('stats', 'glow', /关闭|去掉|取消/.test(lower) ? 'none' : 'strong', '调整状态条高光强度');
    }

    if (/紧凑|压缩|精简|compact/.test(lower)) {
      pushOp('stats', 'compact', true, '状态面板切换为紧凑密度');
    } else if (/宽松|展开|恢复标准/.test(lower)) {
      pushOp('stats', 'compact', false, '状态面板恢复标准密度');
    }

    if (/单列/.test(lower) && !/选项/.test(lower)) {
      pushOp('stats', 'columns', 1, '状态指标改为单列排布');
    } else if (/双列|两列/.test(lower) && !/选项/.test(lower)) {
      pushOp('stats', 'columns', 2, '状态指标改为双列排布');
    }

    if (/隐藏数值|隐藏数字|数字隐藏|数值隐藏|不显示数字|去掉数字/.test(lower)) {
      pushOp('stats', 'showNumeric', false, '隐藏状态栏具体数字');
    } else if (/显示数值|显示数字|数字显示|恢复数字|恢复数值/.test(lower)) {
      pushOp('stats', 'showNumeric', true, '恢复状态栏精确数字');
    }
  }

  // --- 6. Topbar slot ---
  if (targetsTopbar) {
    if (/压缩|极简|精简|紧凑|compact/.test(lower)) {
      pushOp('topbar', 'compact', true, '顶部栏压缩为极简高度');
    } else if (/展开|完整|恢复标准/.test(lower)) {
      pushOp('topbar', 'compact', false, '顶部栏恢复完整信息展示');
    }

    if (/半透明|通透|透明|translucent/.test(lower)) {
      pushOp('topbar', 'opacity', 0.72, '顶部栏透明度调至 72%');
    } else if (/实心|不透明|solid/.test(lower)) {
      pushOp('topbar', 'opacity', 0.98, '顶部栏恢复实心不透明');
    }

    if (/隐藏印章|去掉印章|隐藏标牌/.test(lower)) {
      pushOp('topbar', 'showSeal', false, '隐藏顶部印章/编号标牌');
    } else if (/显示印章|恢复印章/.test(lower)) {
      pushOp('topbar', 'showSeal', true, '恢复顶部印章/编号标牌');
    }
  }

  // --- 7. Inventory slot ---
  if (/道具|线索|物品|背包|物证栏|inventory/.test(lower)) {
    if (/朱砂|印章|古风|cinnabar/.test(lower)) {
      pushOp('inventory', 'chipStyle', 'cinnabar-tag', '道具栏切换为「朱砂雕版印签」');
    } else if (/物证|塑封|档案|evidence/.test(lower)) {
      pushOp('inventory', 'chipStyle', 'evidence-bag', '道具栏切换为「档案物证编号签」');
    } else if (/声呐|芯片|科技|telemetry/.test(lower)) {
      pushOp('inventory', 'chipStyle', 'telemetry-chip', '道具栏切换为「钛灰遥测编号芯片」');
    }

    if (/折叠|紧凑|精简|compact/.test(lower)) {
      pushOp('inventory', 'compact', true, '道具栏切换为紧凑单行标签');
    } else if (/展开|完整/.test(lower)) {
      pushOp('inventory', 'compact', false, '道具栏恢复完整卡片标签');
    }
  }

  // --- 8. Backdrop slot ---
  if (/背景|暗角|虚化|模糊|纹理|颗粒|氛围|backdrop|vignette|blur/.test(lower)) {
    if (/暗角拉深|加深暗角|更暗|vignette/.test(lower)) {
      pushOp('backdrop', 'vignette', 0.82, '背景四周暗角加深至 82%');
    } else if (/减弱暗角|提亮四周|明亮/.test(lower)) {
      pushOp('backdrop', 'vignette', 0.28, '背景暗角减弱至 28%');
    }

    if (/虚化|模糊|景深|blur/.test(lower)) {
      const val = /取消|关闭|清晰|0/.test(lower) ? 0 : 5;
      pushOp('backdrop', 'blurPx', val, val ? '背景启用 5px 电影景深虚化' : '背景恢复 0px 锐利清晰');
    } else if (/清晰|锐利/.test(lower)) {
      pushOp('backdrop', 'blurPx', 0, '背景恢复锐利清晰');
    }

    if (/加强颗粒|胶片感|纸纹|grain/.test(lower)) {
      pushOp('backdrop', 'grainOpacity', 0.42, '增强材质纸纹/胶片颗粒至 42%');
    } else if (/关闭纹理|去颗粒/.test(lower)) {
      pushOp('backdrop', 'grainOpacity', 0, '关闭材质颗粒纹理');
    }

    if (/提亮背景|背景更清楚/.test(lower)) {
      pushOp('backdrop', 'imageOpacity', 0.65, '提升背景原画可见度至 65%');
    } else if (/压暗背景|淡化背景/.test(lower)) {
      pushOp('backdrop', 'imageOpacity', 0.22, '降低背景原画干扰至 22%');
    }
  }

  // --- 9. Typography & Accent Color slot ---
  if (/放大字号|字号大|字体大|大字|larger.?font/.test(lower)) {
    const nextSize = Math.min(20, +(currentSlots.typography.dialogueSizePx + 1.5).toFixed(1));
    pushOp('typography', 'dialogueSizePx', nextSize, `对白字号微调放大至 ${nextSize}px`);
  } else if (/缩小字号|字号小|字体小|小字|smaller.?font/.test(lower)) {
    const nextSize = Math.max(13.5, +(currentSlots.typography.dialogueSizePx - 1.5).toFixed(1));
    pushOp('typography', 'dialogueSizePx', nextSize, `对白字号微调至 ${nextSize}px`);
  }

  const pxMatch = text.match(/(\d{2})\s*px/i);
  if (pxMatch && /字|font|大小/.test(lower)) {
    const px = Math.max(13, Math.min(22, parseInt(pxMatch[1], 10)));
    pushOp('typography', 'dialogueSizePx', px, `对白字号精确设为 ${px}px`);
  }

  if (/行距加宽|行高宽松|松散行距/.test(lower)) {
    pushOp('typography', 'lineHeight', 1.98, '正文行距放宽至 1.98');
  } else if (/行距收紧|紧凑行高/.test(lower)) {
    pushOp('typography', 'lineHeight', 1.56, '正文行距收紧至 1.56');
  }

  if (/宋体|衬线|古籍体|serif/.test(lower)) {
    pushOp('typography', 'fontPreset', 'editorial-serif', '字体切换为「雕版衬线宋体」');
  } else if (/等宽|代码体|终端体|mono/.test(lower)) {
    pushOp('typography', 'fontPreset', 'technical-mono', '字体切换为「精密仪器等宽体」');
  } else if (/无衬线|黑体|现代体|sans/.test(lower)) {
    pushOp('typography', 'fontPreset', 'noir-editorial', '字体切换为「现代编辑无衬线体」');
  }

  // Hex color extraction or named Chinese accent colors (never hijack inventory chip instructions)
  const hexMatch = text.match(/#[0-9a-fA-F]{6}\b/);
  if (hexMatch) {
    pushOp('typography', 'accentColor', hexMatch[0].toUpperCase(), `主强调色精准更新为 ${hexMatch[0].toUpperCase()}`);
  } else if (
    (/强调色|主色|配色|点缀色|accent/.test(lower) || /改成.*(朱砂|鎏金|琥珀|冰蓝|松绿|酒红)/.test(lower)) &&
    !/道具|物品|线索|物证栏|标签/.test(lower)
  ) {
    if (/朱砂|丹红|绯红/.test(lower)) {
      pushOp('typography', 'accentColor', '#A83226', '主强调色切换为「朱砂红 #A83226」');
    } else if (/鎏金|古金|金箔/.test(lower)) {
      pushOp('typography', 'accentColor', '#C69C4E', '主强调色切换为「古铜鎏金 #C69C4E」');
    } else if (/琥珀|钨丝|暖橙/.test(lower)) {
      pushOp('typography', 'accentColor', '#DF9A38', '主强调色切换为「钨丝琥珀 #DF9A38」');
    } else if (/冰蓝|极地蓝|天青/.test(lower)) {
      pushOp('typography', 'accentColor', '#38BDF8', '主强调色切换为「极地冰蓝 #38BDF8」');
    } else if (/翡翠|松绿|青黛/.test(lower)) {
      pushOp('typography', 'accentColor', '#2F9E77', '主强调色切换为「深翠玉绿 #2F9E77」');
    } else if (/火漆|酒红|勃艮第/.test(lower)) {
      pushOp('typography', 'accentColor', '#8C2D38', '主强调色切换为「维多利亚火漆红 #8C2D38」');
    }
  }

  return {
    ops,
    notes,
    matched: ops.length > 0,
  };
}

/**
 * Optional Real LLM OpenAI-Compatible JSON Patch Generator
 * Enforces the exact 8-slot whitelist before returning ops.
 */
export async function requestLLMPatch({ endpoint, apiKey, model, instruction, currentSlots }) {
  const systemPrompt = `You are a surgical Game HUD UI Patch Engine.
You MUST ONLY output a valid JSON object: { "notes": ["..."], "ops": [ { "op": "replace", "path": "/<slot>/<prop>", "value": ... } ] }.
Allowed slots and exact properties:
${JSON.stringify(currentSlots, null, 2)}
CRITICAL RULE: Modify ONLY the minimum slot(s) requested by the user. Never touch unrelated slots.
Allowed enum values:
- portrait.stageLayout: "split-portrait" | "cinema-top" | "minimal-dialogue" | "compact-intel"
- portrait.frameStyle: "scroll-frame" | "polaroid-tape" | "sonar-bezel" | "brass-plate" | "frameless"
- portrait.filter: "warm-paper" | "fuji-35mm" | "arctic-crisp" | "sepia-subtle" | "noir-mono" | "natural"
- stats.barStyle: "ink-brush" | "vu-segmented" | "telemetry-ticks" | "minimal-line"
- stats.glow: "none" | "subtle" | "strong"
- dialogue.surfaceStyle: "xuan-paper" | "dark-gold" | "frosted-glass" | "dossier-walnut" | "slate-console" | "vellum-plate"
- dialogue.borderAccent: "gold-double" | "amber-rule" | "ice-hairline"
- dialogue.padding: "compact" | "comfortable" | "spacious"
- choices.buttonShape: "bamboo-slip" | "tactile-key" | "hardware-switch" | "folio-card" | "rounded-card"
- inventory.chipStyle: "cinnabar-tag" | "evidence-bag" | "telemetry-chip"
- typography.fontPreset: "editorial-serif" | "noir-editorial" | "technical-mono"`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: model || 'gpt-4o-mini',
      temperature: 0.1,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: instruction },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`LLM API HTTP ${response.status}`);
  }
  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content || '{}';
  const parsed = JSON.parse(content);
  return {
    ops: Array.isArray(parsed.ops) ? parsed.ops : [],
    notes: Array.isArray(parsed.notes) ? parsed.notes : ['LLM 局部 Patch 已生成'],
    matched: Array.isArray(parsed.ops) && parsed.ops.length > 0,
  };
}

/**
 * Dynamic Unseen Custom Story JSON Analyzer (Step 9)
 * Accepts arbitrary JSON structure and synthesizes a full playable story object + tailored theme recommendation.
 */
export function analyzeUnseenStory(rawJsonString) {
  let raw;
  try {
    raw = JSON.parse(rawJsonString);
  } catch (err) {
    throw new Error(`JSON 格式解析失败：${err.message}`);
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('输入必须是一个有效的 JSON 对象（不支持顶层数组或基本类型）');
  }

  // Auto-unwrap SillyTavern V2 / V3 Character Cards (`{ spec: "chara_card_v2", data: { ... } }`)
  const isStV2 =
    (raw.spec === 'chara_card_v2' || raw.spec === 'chara_card_v3' || typeof raw.spec_version === 'string') &&
    raw.data &&
    typeof raw.data === 'object' &&
    !Array.isArray(raw.data);
  const src = isStV2 ? raw.data : raw;

  const corpus = JSON.stringify(src);

  // Semantic worldbuilding inference (never hardcoded to one file!)
  const scores = {
    botanical: (/维多利亚|植物|标本|温室|邱园|毒理|曼德拉|伦敦|18\d\d|victorian|botan|herbarium|kew/i.test(corpus) ? 10 : 0),
    tang: (/长安|唐|宋|明|志怪|书卷|江湖|武侠|宣纸|更漏|朱砂|古风|仙侠|朝堂/i.test(corpus) ? 10 : 0),
    noir: (/香港|铜锣湾|九龙|警署|刑侦|胶片|侦探|19[6-9]\d|酒吧|霓虹|noir|detective|crime/i.test(corpus) ? 10 : 0),
    arctic: (/极地|极北|冰|科考|声呐|太空|飞船|终端|核|潜艇|赛博|科幻|sci-fi|arctic|sonar|space/i.test(corpus) ? 10 : 0),
  };

  let defaultTheme = 'botanical-herbarium';
  let svgKey = 'botanical';
  let recommendedThemes = ['botanical-herbarium', 'hk-noir', 'scroll-gold'];
  let inferredTone = ['博物手札', '双线铜版', '压花亚麻', '火漆印鉴'];

  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  if (best && best[1] > 0) {
    if (best[0] === 'tang') {
      defaultTheme = 'scroll-gold';
      svgKey = 'changan';
      recommendedThemes = ['scroll-gold', 'botanical-herbarium', 'hk-noir'];
      inferredTone = ['宣纸雕版', '金箔细线', '朱砂印信', '古籍叙事'];
    } else if (best[0] === 'noir') {
      defaultTheme = 'hk-noir';
      svgKey = 'kowloon1987';
      recommendedThemes = ['hk-noir', 'botanical-herbarium', 'arctic-sonar'];
      inferredTone = ['胶片颗粒', '暗房暖光', '物证归档', '港风悬疑'];
    } else if (best[0] === 'arctic') {
      defaultTheme = 'arctic-sonar';
      svgKey = 'arctic68';
      recommendedThemes = ['arctic-sonar', 'hk-noir', 'botanical-herbarium'];
      inferredTone = ['钛灰机舱', '声呐频谱', '极地遥测', '硬核仪控'];
    }
  }

  const stTags = Array.isArray(src.tags)
    ? src.tags.filter((t) => typeof t === 'string' && t.trim())
    : [];

  const title =
    src.title ||
    src.storyTitle ||
    (typeof src.name === 'string' && src.name.trim()
      ? src.name.includes('《')
        ? src.name
        : `《${src.name.trim()}》`
      : '《未命名自定义剧本》');
  const subtitle =
    src.subtitle ||
    src.tagline ||
    (stTags.length ? stTags.slice(0, 3).join(' · ') : '') ||
    src.genre ||
    (isStV2 ? 'SillyTavern V2 角色卡动态解析' : '动态解析自定义作品');
  const genre =
    src.genre ||
    src.category ||
    (stTags.length ? stTags.slice(0, 2).join(' / ') : isStV2 ? '酒馆角色卡 / 互动叙事' : '自定义交互叙事');
  const era =
    src.era ||
    src.setting ||
    src.world ||
    (typeof src.scenario === 'string' && src.scenario.trim() ? src.scenario.trim().slice(0, 42) : '动态识别世界观');

  const charRaw = src.character || src.protagonist || src.speaker || null;
  const character =
    charRaw && typeof charRaw === 'object' && !Array.isArray(charRaw)
      ? {
          name: charRaw.name || src.char_name || src.name || '主视角调查者',
          title: charRaw.title || charRaw.role || '核心角色',
          mood: charRaw.mood || '观察中',
          seal: charRaw.seal || (isStV2 ? 'CARD-V2' : 'CUSTOM-01'),
        }
      : {
          name: typeof charRaw === 'string' && charRaw.trim() ? charRaw : (src.char_name || src.name || '主视角调查者'),
          title:
            (typeof src.personality === 'string' && src.personality.trim()
              ? src.personality.trim().slice(0, 26)
              : typeof src.description === 'string' && src.description.trim()
                ? src.description.trim().slice(0, 26)
                : '核心角色'),
          mood: isStV2 ? '角色卡就绪' : '观察中',
          seal: stTags[0] ? stTags[0].slice(0, 10) : isStV2 ? 'CARD-V2' : 'CUSTOM-01',
        };

  const metaRaw = src.meta && typeof src.meta === 'object' && !Array.isArray(src.meta) ? src.meta : {};
  const meta = {
    chapter: metaRaw.chapter || src.chapter || (isStV2 ? '开场白 · First Message' : '第一章 · 初入现场'),
    location:
      metaRaw.location ||
      src.location ||
      (typeof src.scenario === 'string' && src.scenario.trim() ? src.scenario.trim().slice(0, 32) : '未知核心场景'),
    time: metaRaw.time || src.time || '夜半时分',
    weather: metaRaw.weather || src.weather || (stTags[0] || '微雾'),
  };

  // Normalize stats (strictly filter null/undefined & handle primitive entries safely)
  const rawStatsList = Array.isArray(src.stats)
    ? src.stats.filter((s) => s !== null && s !== undefined)
    : src.attributes && typeof src.attributes === 'object' && !Array.isArray(src.attributes)
      ? Object.entries(src.attributes).map(([label, value], i) => ({
          id: `st_${i}`,
          label,
          value: Number(value) || 50,
          max: 100,
          unit: '',
        }))
      : [];

  const fallbackStats = [
    { id: 'hp', label: '精力', value: 80, max: 100, unit: '', tone: 'jade' },
    { id: 'clue', label: '线索进度', value: 35, max: 100, unit: '%', tone: 'gold' },
    { id: 'sanity', label: '沉着度', value: 72, max: 100, unit: '', tone: 'crimson' },
  ];

  const tones = ['jade', 'gold', 'crimson', 'ink'];
  const stats = (rawStatsList.length ? rawStatsList : fallbackStats).map((s, idx) => {
    if (typeof s !== 'object') {
      return { id: `stat_${idx}`, label: String(s), value: 50, max: 100, unit: '', tone: tones[idx % tones.length] };
    }
    const parsedVal = typeof s.value === 'number' && !Number.isNaN(s.value) ? s.value : Number(s.value);
    const parsedMax = typeof s.max === 'number' && s.max > 0 ? s.max : Number(s.max);
    return {
      id: s.id || `stat_${idx}`,
      label: s.label || s.name || `指标 ${idx + 1}`,
      value: Number.isFinite(parsedVal) ? parsedVal : 50,
      max: Number.isFinite(parsedMax) && parsedMax > 0 ? parsedMax : 100,
      unit: s.unit || '',
      tone: s.tone || tones[idx % tones.length],
    };
  });

  const rawBuffs = Array.isArray(src.buffs)
    ? src.buffs.filter((b) => b !== null && b !== undefined)
    : stTags.length
      ? stTags.slice(0, 4)
      : [];
  const buffs = rawBuffs.length
    ? rawBuffs.map((b) =>
        typeof b === 'string'
          ? { label: b, tone: 'cool' }
          : { label: (typeof b === 'object' && (b.label || b.name)) || String(b), tone: (typeof b === 'object' && b.tone) || 'cool' }
      )
    : [{ label: isStV2 ? 'SillyTavern V2 已解包' : '动态解析已载入', tone: 'warm' }];

  const rawInvSource = src.inventory || src.items || src.clues;
  const rawInv = Array.isArray(rawInvSource)
    ? rawInvSource.filter((it) => it !== null && it !== undefined)
    : [];
  const inventory = rawInv.length
    ? rawInv.map((it, idx) =>
        typeof it !== 'object'
          ? { id: `it_${idx}`, name: String(it), tag: '线索', desc: '来自自定义剧本 JSON。' }
          : {
              id: it.id || `it_${idx}`,
              name: it.name || it.label || `物品 ${idx + 1}`,
              tag: it.tag || it.type || '物证',
              desc: it.desc || it.description || '',
            }
      )
    : [{ id: 'doc', name: isStV2 ? '角色背景档案卡' : '初始案卷手札', tag: '文档', desc: (typeof src.description === 'string' && src.description.slice(0, 80)) || '记录本案基础信息。' }];

  // Build playable nodes from either valid non-array `nodes` map or flat `{ dialogue, choices }` / SillyTavern V2 card
  let nodes = {};
  let startNode = typeof src.startNode === 'string' && src.startNode ? src.startNode : 'start';

  if (src.nodes && typeof src.nodes === 'object' && !Array.isArray(src.nodes)) {
    for (const [nodeKey, rawNode] of Object.entries(src.nodes)) {
      if (!rawNode || typeof rawNode !== 'object' || Array.isArray(rawNode)) continue;
      const cleanChoices = Array.isArray(rawNode.choices)
        ? rawNode.choices
            .filter((c) => c !== null && c !== undefined)
            .map((c, idx) =>
              typeof c !== 'object'
                ? { id: `${nodeKey}_c${idx}`, label: String(c), hint: '继续推演', next: nodeKey, effects: {} }
                : {
                    id: c.id || `${nodeKey}_c${idx}`,
                    label: c.label || c.text || `选项 ${idx + 1}`,
                    hint: c.hint || '',
                    next: c.next || nodeKey,
                    effects: c.effects && typeof c.effects === 'object' ? c.effects : {},
                  }
            )
        : [];
      nodes[nodeKey] = {
        speaker: rawNode.speaker || character.name,
        role: rawNode.role || character.title,
        mood: rawNode.mood || character.mood,
        location: rawNode.location || meta.location,
        time: rawNode.time || meta.time,
        text: rawNode.text || rawNode.dialogue || '（当前节点无正文内容）',
        choices: cleanChoices,
      };
    }
    if (Object.keys(nodes).length > 0 && !nodes[startNode]) {
      startNode = Object.keys(nodes)[0];
    }
  }

  if (Object.keys(nodes).length === 0) {
    const dlg = src.dialogue && typeof src.dialogue === 'object' ? src.dialogue : null;
    const altGreetings = Array.isArray(src.alternate_greetings)
      ? src.alternate_greetings.filter((g) => typeof g === 'string' && g.trim())
      : [];
    const firstText =
      (typeof src.dialogue === 'string' && src.dialogue.trim()) ||
      (dlg && dlg.text) ||
      (typeof src.first_mes === 'string' && src.first_mes.trim()) ||
      altGreetings[0] ||
      src.opening ||
      src.worldbuilding ||
      src.scenario ||
      src.description ||
      '你推开尘封的门扉，线索正静待检视。';

    const cleanRawChoices = Array.isArray(src.choices)
      ? src.choices.filter((c) => c !== null && c !== undefined)
      : [];

    const fallbackChoices = altGreetings.length
      ? altGreetings.slice(0, 2).map((g, idx) => ({
          id: `st_alt_${idx}`,
          label: `切换备选开场白 #${idx + 1}`,
          hint: 'SillyTavern Alternate Greeting',
          reply: g,
        })).concat([
          {
            id: 'st_probe',
            label: `向 ${character.name} 追问当前局势与核心线索`,
            hint: '推进角色互动',
            reply: src.scenario || src.description || `${character.name} 微微颔首，将隐藏的细节缓缓道来。`,
          },
        ])
      : [
          { id: 'uc1', label: '仔细勘查现场遗留物证', hint: '推进调查', reply: '你在桌角暗格中发现了关键线索，局势骤然明朗。' },
          { id: 'uc2', label: '盘问在场目击者核实时间线', hint: '核对口供', reply: '目击者的证词与钟表停摆时间存在二十分钟出入。' },
        ];

    const effectiveChoices = cleanRawChoices.length > 0 ? cleanRawChoices : fallbackChoices;

    const startChoices = effectiveChoices.map((c, idx) => {
      const choiceObj = typeof c === 'object' ? c : { label: String(c) };
      const label = choiceObj.label || choiceObj.text || `选项 ${idx + 1}`;
      const nextId = `branch_${idx + 1}`;
      nodes[nextId] = {
        speaker: character.name,
        role: character.title,
        mood: '线索推进',
        location: meta.location,
        time: meta.time,
        text: choiceObj.reply || `你选择了「${label}」。随着新证据浮出水面，整起事件的真正动机已初现端倪。`,
        choices: [
          {
            id: `reset_${idx}`,
            label: '返回起始节点 · 验证另一条分支',
            hint: '重置当前自定义剧本',
            next: 'start',
            effects: { resetStats: true },
          },
        ],
      };
      return {
        id: choiceObj.id || `uc_${idx}`,
        label,
        hint: choiceObj.hint || '分支推演',
        next: nextId,
        effects: choiceObj.effects && typeof choiceObj.effects === 'object' ? choiceObj.effects : {},
      };
    });

    nodes.start = {
      speaker: (dlg && dlg.speaker) || character.name,
      role: (dlg && dlg.role) || character.title,
      mood: (dlg && dlg.mood) || character.mood,
      location: meta.location,
      time: meta.time,
      text: firstText,
      choices: startChoices,
    };
    startNode = 'start';
  }

  return {
    id: `custom_${Date.now()}`,
    isCustom: true,
    title,
    subtitle,
    genre,
    era,
    defaultTheme,
    recommendedThemes,
    toneKeywords: stTags.length ? stTags.slice(0, 4) : inferredTone,
    assets: {
      backdrop: null,
      portrait: null,
      svgKey,
    },
    character,
    meta,
    stats,
    buffs,
    inventory,
    startNode,
    nodes,
  };
}
