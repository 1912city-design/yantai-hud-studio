/**
 * Preloaded Interactive Story Datasets & Unseen Custom JSON Sample
 * Each story features rich branching scenes, stats, inventory clues, status buffs,
 * bespoke asset bindings (with graceful SVG fallbacks), and worldbuilding metadata.
 */

export const STORIES = {
  changan: {
    id: 'changan',
    title: '《朱雀坊·长安夜录》',
    subtitle: '晚唐志怪悬疑 · 开成三年冬',
    genre: '晚唐志怪 / 官署探案',
    era: '公元 838 年 · 长安朱雀门外',
    defaultTheme: 'scroll-gold',
    recommendedThemes: ['scroll-gold', 'hk-noir', 'arctic-sonar'],
    toneKeywords: ['宣纸雕版', '金箔朱砂', '雨夜提灯', '司天监卷宗'],
    assets: {
      backdrop: 'assets/changan_bg.jpg',
      portrait: 'assets/changan_portrait.jpg',
      svgKey: 'changan',
    },
    character: {
      name: '沈砚之',
      title: '司天监·夜巡录事',
      mood: '沉静警觉',
      seal: '司天夜巡',
    },
    meta: {
      chapter: '卷二 · 铜漏失声',
      location: '朱雀坊·旧茶寮回廊',
      time: '亥时三刻 · 细雨',
      weather: '霜雾低垂',
    },
    stats: [
      { id: 'vitality', label: '气血', value: 82, max: 100, unit: '', tone: 'crimson' },
      { id: 'insight', label: '灵识', value: 68, max: 100, unit: '', tone: 'gold' },
      { id: 'hourglass', label: '更漏余刻', value: 45, max: 100, unit: '刻', tone: 'jade' },
      { id: 'reputation', label: '坊间声望', value: 61, max: 100, unit: '', tone: 'ink' },
    ],
    buffs: [
      { label: '秉烛夜行', tone: 'warm' },
      { label: '寒露侵衣', tone: 'cool' },
    ],
    inventory: [
      { id: 'lantern', name: '八角青铜提灯', tag: '照明', desc: '内燃龙脑松脂，遇阴瘴则焰转青蓝。' },
      { id: 'seal', name: '朱砂镇纸印', tag: '凭信', desc: '司天监敕造铜印，可启封坊间禁门。' },
      { id: 'scroll', name: '残缺《太白阴经》', tag: '典籍', desc: '夹页批注朱雀渠暗闸方位。' },
      { id: 'hairpin', name: '沾墨银簪', tag: '物证', desc: '自茶寮阶下拾得，簪尾刻有胡商徽记。' },
    ],
    startNode: 'n1',
    nodes: {
      n1: {
        speaker: '沈砚之',
        role: '夜巡录事',
        mood: '凝神察看',
        location: '朱雀坊·旧茶寮回廊',
        time: '亥时三刻 · 细雨',
        text: '细雨打湿了青砖，檐下三盏朱红灯笼却纹丝不动——分明无风，火芯却向西北方倾了半寸。茶寮门缝里渗出一缕极淡的沉水香，混着刚研磨不久的松烟墨味。案卷上写着，失踪的更夫最后一次敲梆，便是在这处水廊转角。',
        choices: [
          {
            id: 'c1',
            label: '举起青铜提灯，贴近门缝辨认沉水香去向',
            hint: '灵识 +8 · 消耗更漏 6 刻',
            next: 'n2_香踪',
            effects: { stats: { insight: 8, hourglass: -6 }, addItem: { id: 'ash', name: '冷金香灰纸包', tag: '物证', desc: '宫廷尚香局特制，寻常坊市绝无流出。' } },
          },
          {
            id: 'c2',
            label: '亮出朱砂镇纸印，叩响侧廊暗门唤出守夜掌柜',
            hint: '坊间声望 +6 · 气血 -4',
            next: 'n2_叩门',
            effects: { stats: { reputation: 6, vitality: -4 }, addBuff: { label: '官署威仪', tone: 'warm' } },
          },
          {
            id: 'c3',
            label: '绕行石阶暗渠，核对《太白阴经》批注的闸口',
            hint: '灵识 +5 · 更漏 -10',
            next: 'n2_暗渠',
            effects: { stats: { insight: 5, hourglass: -10 }, addItem: { id: 'key', name: '铜鱼暗闸匙', tag: '机关', desc: '半浸在渠水中，齿痕尚新。' } },
          },
        ],
      },
      'n2_香踪': {
        speaker: '沈砚之',
        role: '夜巡录事',
        mood: '灯焰转青',
        location: '旧茶寮·二楼格扇屏风后',
        time: '亥时四刻 · 雨势渐密',
        text: '提灯刚近门槛，灯芯倏然泛起一层清冷的青晕。格扇后面并无茶客，唯有一张紫檀矮几，几面摊开着未干的《长安百坊水脉图》，朱砂笔迹正停在朱雀渠第三孔石桥处，笔锋犹带湿意——写字之人离去不过半盏茶功夫。',
        choices: [
          {
            id: 'c4',
            label: '以冷金香灰拓下水脉图夹层暗纹',
            hint: '灵识 +10 · 解锁关键线索',
            next: 'n3_真相初现',
            effects: { stats: { insight: 10 }, addItem: { id: 'rubbing', name: '水脉夹层拓片', tag: '铁证', desc: '显露子夜引水入坊的真正时辰。' } },
          },
          {
            id: 'c5',
            label: '顺窗台湿足印追往柳巷石桥',
            hint: '气血 -8 · 更漏 +6',
            next: 'n3_石桥对峙',
            effects: { stats: { vitality: -8, hourglass: 6 } },
          },
        ],
      },
      'n2_叩门': {
        speaker: '老掌柜·崔三',
        role: '旧茶寮东家',
        mood: '神色惶然',
        location: '旧茶寮·侧廊灯影下',
        time: '亥时四刻 · 细雨',
        text: '木闩吱呀退开半尺，崔三瞥见你掌心那方司天监朱砂铜印，指节微微发抖，压低嗓音道：“录事大人，今晚子时前千万别去听更鼓——刚才有个披黑绨斗篷的胡商，拿三锭开元金饼包下了整座水廊，只为借我屋后那口枯井听水声……”',
        choices: [
          {
            id: 'c6',
            label: '出示沾墨银簪，追问胡商真容与暗语',
            hint: '坊间声望 +8 · 灵识 +6',
            next: 'n3_真相初现',
            effects: { stats: { reputation: 8, insight: 6 } },
          },
          {
            id: 'c7',
            label: '即刻封锁后院枯井，调坊丁守住桥头',
            hint: '气血 -5 · 坊间声望 +10',
            next: 'n3_石桥对峙',
            effects: { stats: { vitality: -5, reputation: 10 } },
          },
        ],
      },
      'n2_暗渠': {
        speaker: '沈砚之',
        role: '夜巡录事',
        mood: '洞察机微',
        location: '朱雀渠·石桥拱洞',
        time: '子时初刻 · 渠水暗涌',
        text: '冰凉的渠水漫过青苔石阶。你借着提灯微光摸到水下暗闸，原本锈死的铁环竟被桐油润得极滑。闸槽内卡着半截断掉的更夫竹梆，梆心被人用细银丝缠了一枚西域铜铃——水闸一启，钟鼓楼报时声便会被渠底回音吞没。',
        choices: [
          {
            id: 'c8',
            label: '拆下西域铜铃，持证直赴茶寮对质',
            hint: '灵识 +12 · 声望 +5',
            next: 'n3_真相初现',
            effects: { stats: { insight: 12, reputation: 5 } },
          },
          {
            id: 'c9',
            label: '反锁铜鱼暗闸匙，伏击折返之人',
            hint: '气血 -6 · 更漏 +12',
            next: 'n3_石桥对峙',
            effects: { stats: { vitality: -6, hourglass: 12 } },
          },
        ],
      },
      'n3_真相初现': {
        speaker: '沈砚之',
        role: '夜巡录事',
        mood: '水落石出',
        location: '朱雀坊·钟楼长阶',
        time: '子时二刻 · 雨歇云开',
        text: '案情如拨云见月：有人借司天监冬至校准铜漏之机，意图用暗渠回声篡改子时更鼓，掩护禁榷银车出城。灯芯重新转为温润的琥珀色，远处的朱雀门在薄雾中显出巍峨轮廓。你可以继续推演下一折，或重回亥时三刻验证不同分支。',
        choices: [
          {
            id: 'c10',
            label: '重返亥时三刻 · 重新推演朱雀坊夜案',
            hint: '重置当前剧情节点',
            next: 'n1',
            effects: { resetStats: true },
          },
        ],
      },
      'n3_石桥对峙': {
        speaker: '沈砚之',
        role: '夜巡录事',
        mood: '执灯截道',
        location: '柳巷石桥·灯影交错处',
        time: '子时二刻 · 寒风骤起',
        text: '石桥另一端的黑影听见铜锁闭合的脆响，脚步猛然一滞。八角青铜提灯的暖光铺满雨后桥面，将那人袖口隐约露出的尚香局暗纹照得纤毫毕现。“更鼓未绝，阁下还要往哪里走？”',
        choices: [
          {
            id: 'c11',
            label: '重返亥时三刻 · 换一条线索路径复盘',
            hint: '重置当前剧情节点',
            next: 'n1',
            effects: { resetStats: true },
          },
        ],
      },
    },
  },

  kowloon1987: {
    id: 'kowloon1987',
    title: '《铜锣湾 1987·胶片物证》',
    subtitle: '港风刑侦推理 · 1987 年 11 月台风夜',
    genre: '港风刑侦 / 胶片物证推理',
    era: '1987 年 · 香港铜锣湾警署重案组',
    defaultTheme: 'hk-noir',
    recommendedThemes: ['hk-noir', 'arctic-sonar', 'scroll-gold'],
    toneKeywords: ['深翠暗房', '钨丝台灯', '富士400胶片', '磁带录证'],
    assets: {
      backdrop: 'assets/kowloon_bg.jpg',
      portrait: 'assets/kowloon_portrait.jpg',
      svgKey: 'kowloon1987',
    },
    character: {
      name: '周嘉仪',
      title: '港岛重案组 · 督察 WPC-418',
      mood: '冷峻克制',
      seal: 'CASE #87-114',
    },
    meta: {
      chapter: '档案卷 04 · 凌晨两点十七分',
      location: '铜锣湾警署·物证室 B 座',
      time: '1987-11-14 · 02:17',
      weather: '三号风球 · 暴雨',
    },
    stats: [
      { id: 'clues', label: '线索完整度', value: 54, max: 100, unit: '%', tone: 'amber' },
      { id: 'trust', label: '线人信任', value: 72, max: 100, unit: '', tone: 'jade' },
      { id: 'pressure', label: '警署压力', value: 38, max: 100, unit: '', tone: 'crimson' },
      { id: 'stamina', label: '体力续航', value: 76, max: 100, unit: '', tone: 'steel' },
    ],
    buffs: [
      { label: '暴雨通宵值班', tone: 'cool' },
      { label: '上峰限期 48h', tone: 'alert' },
    ],
    inventory: [
      { id: 'film', name: '富士 400 未冲洗底片', tag: '物证 A', desc: '从轩尼诗道冲印店暗格截获，共 14 格。' },
      { id: 'tape', name: 'TDK 录音声带 #07', tag: '物证 B', desc: '录有凌晨 01:40 码头吊机声与粤语暗号。' },
      { id: 'ticket', name: '铜锣湾当铺票据', tag: '票证', desc: '典当物为一块停在 2:15 的精工机械表。' },
      { id: 'notebook', name: '沾雨牛皮纸笔记', tag: '口供', desc: '记录三名目击者对红色的士车牌的矛盾证词。' },
    ],
    startNode: 'k1',
    nodes: {
      k1: {
        speaker: '周嘉仪',
        role: '重案组督察',
        mood: '审视卷宗',
        location: '铜锣湾警署·物证室 B 座',
        time: '1987-11-14 · 02:17',
        text: '翡翠绿罩银行灯把桌面烤得微微发烫，百叶窗外的霓虹在雨水里糊成红绿两团光斑。刚送进来的 TDK 磁带转到第 38 秒时，背景里分明混着电车叮叮声——可报案人坚称通话发生在大屿山码头。有人在剪接时间线。',
        choices: [
          {
            id: 'kc1',
            label: '将磁带接上慢放机，比对电车班次时刻表',
            hint: '线索完整度 +14% · 体力 -6',
            next: 'k2_声纹',
            effects: { stats: { clues: 14, stamina: -6 }, addItem: { id: 'tram', name: '01:55 跑马地电车路单', tag: '核查', desc: '证实录音地点距轩尼诗道不足两百米。' } },
          },
          {
            id: 'kc2',
            label: '冒雨直奔轩尼诗道冲印店，提前取出富士底片',
            hint: '线人信任 +10 · 警署压力 +8',
            next: 'k2_暗房',
            effects: { stats: { trust: 10, pressure: 8 }, addBuff: { label: '风衣浸透', tone: 'cool' } },
          },
          {
            id: 'kc3',
            label: '拨通黑胶座机，向法证科催调当铺机械表指纹',
            hint: '线索完整度 +9% · 警署压力 -5',
            next: 'k2_法证',
            effects: { stats: { clues: 9, pressure: -5 } },
          },
        ],
      },
      'k2_声纹': {
        speaker: '周嘉仪',
        role: '重案组督察',
        mood: '锁定破绽',
        location: '铜锣湾警署·监听室',
        time: '1987-11-14 · 02:41',
        text: '磁带转速压低到 0.5x，叮叮声后半拍竟夹着一段极轻的拨盘电话挂断音。你顺手翻开沾雨笔记，发现当铺票据背面的编号与冲印店取片单完全连号——证人与嫌犯根本坐在同一间茶餐厅的卡座里。',
        choices: [
          {
            id: 'kc4',
            label: '签发紧急拘捕令，突查波斯富街通宵茶餐厅',
            hint: '线索完整度 +18% · 结案推进',
            next: 'k3_收网',
            effects: { stats: { clues: 18, pressure: -10 } },
          },
          {
            id: 'kc5',
            label: '暗中通知线人阿杰守住后巷，放长线钓幕后买家',
            hint: '线人信任 +12 · 警署压力 +6',
            next: 'k3_暗巷',
            effects: { stats: { trust: 12, pressure: 6 } },
          },
        ],
      },
      'k2_暗房': {
        speaker: '线人·阿杰',
        role: '冲印店学徒',
        mood: '压低帽檐',
        location: '轩尼诗道·老式暗房门口',
        time: '1987-11-14 · 02:48',
        text: '铁闸门只拉起一尺半，安全灯的暗红光照出阿杰手里的显影夹：“周督察，第 11 格底片洗出来不是货柜车，是港岛湾仔码头的私家游艇，船舷边站着你们警署档案科那个姓陈的文员……”',
        choices: [
          {
            id: 'kc6',
            label: '封存第 11 格底片并护送阿杰回安全屋',
            hint: '线索完整度 +20% · 线人信任 +8',
            next: 'k3_收网',
            effects: { stats: { clues: 20, trust: 8 }, addItem: { id: 'photo11', name: '第11格显影照片', tag: '关键物证', desc: '清晰拍到游艇编号与内部接应者侧影。' } },
          },
        ],
      },
      'k2_法证': {
        speaker: '法证科·梁医生',
        role: '高级化验师',
        mood: '电话电流声',
        location: '铜锣湾警署·物证室 B 座',
        time: '1987-11-14 · 02:39',
        text: '黑胶听筒里传来翻纸声：“表盖内侧没有油墨，只有海盐结晶和一种老式暗房定影液残留。嘉仪，这块表两小时前还在铜锣湾海滨附近停摆。”',
        choices: [
          {
            id: 'kc7',
            label: '将表盖编号与冲印店底片袋交叉比对',
            hint: '线索完整度 +16%',
            next: 'k3_收网',
            effects: { stats: { clues: 16 } },
          },
        ],
      },
      'k3_收网': {
        speaker: '周嘉仪',
        role: '重案组督察',
        mood: '尘埃落定',
        location: '维多利亚港·避风塘堤岸',
        time: '1987-11-14 · 04:10',
        text: '台风眼过境前夕，雨丝突然稀落下来。物证袋里的富士底片、TDK 磁带与精工表在探照灯下连成闭环。无线电里传来行动组到位回报，你扣好风衣领口，按下录音机停止键。',
        choices: [
          {
            id: 'kc8',
            label: '倒带至 02:17 · 重演物证室推演',
            hint: '重置当前剧情节点',
            next: 'k1',
            effects: { resetStats: true },
          },
        ],
      },
      'k3_暗巷': {
        speaker: '周嘉仪',
        role: '重案组督察',
        mood: '守株待兔',
        location: '波斯富街·霓虹雨巷',
        time: '1987-11-14 · 03:52',
        text: '红色士的尾灯在湿滑路面上拉出长长倒影。阿杰从骑楼柱后打出双闪暗号，真正的幕后买家正提着铝制胶片箱走入包围圈。',
        choices: [
          {
            id: 'kc9',
            label: '倒带至 02:17 · 重演物证室推演',
            hint: '重置当前剧情节点',
            next: 'k1',
            effects: { resetStats: true },
          },
        ],
      },
    },
  },

  arctic68: {
    id: 'arctic68',
    title: '《极北 68°N·科考回波》',
    subtitle: '极地硬核生存 · 巴伦支海冰缘站',
    genre: '极地硬核生存 / 水声科考',
    era: '2029 年极夜 · 北溟号破冰科考船',
    defaultTheme: 'arctic-sonar',
    recommendedThemes: ['arctic-sonar', 'hk-noir', 'scroll-gold'],
    toneKeywords: ['冷冽钛灰', '声呐扫描', '极夜仪表舱', '冰蓝遥测'],
    assets: {
      backdrop: 'assets/arctic_bg.jpg',
      portrait: 'assets/arctic_portrait.jpg',
      svgKey: 'arctic68',
    },
    character: {
      name: '林静澜',
      title: '北溟号 · 首席水声工程师',
      mood: '高度专注',
      seal: 'UNIT-06 · 68°N',
    },
    meta: {
      chapter: 'LOG 09 · 冰下 320Hz 脉冲',
      location: '北溟号·主舰桥水声观测席',
      time: 'UTC 23:42 · -34°C',
      weather: '浮冰压境 · 能见度 120m',
    },
    stats: [
      { id: 'hull', label: '舱体气密', value: 91, max: 100, unit: '%', tone: 'ice' },
      { id: 'temp', label: '核心体温', value: 74, max: 100, unit: '%', tone: 'amber' },
      { id: 'power', label: '反应堆余电', value: 58, max: 100, unit: 'MW', tone: 'jade' },
      { id: 'snr', label: '声呐信噪比', value: 83, max: 100, unit: 'dB', tone: 'ice' },
    ],
    buffs: [
      { label: '极夜磁暴干扰', tone: 'alert' },
      { label: '三级浮冰挤压', tone: 'cool' },
    ],
    inventory: [
      { id: 'spectrum', name: '320Hz 异常回波谱', tag: '遥测', desc: '每 17.4 秒重复一次，非已知洋流或鲸群频段。' },
      { id: 'icecore', name: '冰芯采样管 #B4', tag: '样本', desc: '在 -42 米冰层含异常铁镍微粒。' },
      { id: 'cipher', name: '卫星加密应急密匙', tag: '通讯', desc: '仅限气象窗口开启后 180 秒内发报。' },
      { id: 'heatpack', name: '化学应急暖融剂', tag: '生存', desc: '可为观测窗除霜或恢复核心体温。' },
    ],
    startNode: 'a1',
    nodes: {
      a1: {
        speaker: '林静澜',
        role: '首席水声工程师',
        mood: '紧盯频谱',
        location: '北溟号·主舰桥水声观测席',
        time: 'UTC 23:42 · -34°C',
        text: '防弹舷窗边缘已经结出两厘米厚的白霜。冰层下方 410 米处，被动阵列连续第四次捕捉到 320Hz 窄带脉冲——相位完全锁死，不像冰脊断裂，倒像一台沉没多年的自主浮标正在试图校准方位。但此时主动发射声呐会瞬间吃掉 12MW 备用电。',
        choices: [
          {
            id: 'ac1',
            label: '切入被动窄带滤波，静默三角定位声源坐标',
            hint: '声呐信噪比 +10dB · 核心体温 -6%',
            next: 'a2_定位',
            effects: { stats: { snr: 10, temp: -6 }, addItem: { id: 'coords', name: '68°14.8N 冰下坐标', tag: '锁定', desc: '距船艏右舷 1.4 海里，深度 412 米。' } },
          },
          {
            id: 'ac2',
            label: '启动主动声呐全频扫描，穿透冰层绘制三维回波',
            hint: '余电 -14MW · 舱体气密 -4% · 瞬间获取全貌',
            next: 'a2_主动扫频',
            effects: { stats: { power: -14, hull: -4, snr: 14 } },
          },
          {
            id: 'ac3',
            label: '先向轮机长申请调高舱室供暖，待磁暴减弱后再测',
            hint: '核心体温 +12% · 余电 -6MW',
            next: 'a2_稳态休整',
            effects: { stats: { temp: 12, power: -6 } },
          },
        ],
      },
      'a2_定位': {
        speaker: '林静澜',
        role: '首席水声工程师',
        mood: '确认信号',
        location: '北溟号·主舰桥水声观测席',
        time: 'UTC 00:08 · -36°C',
        text: '三组水听器相位交汇在右舷 1.4 海里处。滤波后的波形剥离了浮冰摩擦噪声，露出一串 1978 年苏联极地漂流站专用的莫尔斯识别码——它被冰架封存了半个世纪，直到今晚冰缝裂开才重新浮到水层通道里。',
        choices: [
          {
            id: 'ac4',
            label: '下放 AUV 无人潜航器，回收黑匣子与历史冰海数据',
            hint: '任务达成 · 可复盘其他策略',
            next: 'a3_回收',
            effects: { stats: { snr: 5, power: -5 } },
          },
        ],
      },
      'a2_主动扫频': {
        speaker: '林静澜',
        role: '首席水声工程师',
        mood: '警报闪烁',
        location: '北溟号·声呐主控台',
        time: 'UTC 23:55 · -35°C',
        text: '冰蓝色三维地形图在屏幕中瞬间展开：冰下是一座倾斜 22 度的圆柱形旧式科考浮标残骸。高功率声波震落了船艏一块悬冰，舰体发出沉闷的金属呻吟，但残骸的完整测绘数据已经落盘。',
        choices: [
          {
            id: 'ac5',
            label: '切换低功耗巡航，下放机械臂打捞核心存储舱',
            hint: '任务达成 · 气密检查通过',
            next: 'a3_回收',
            effects: { stats: { hull: 4 } },
          },
        ],
      },
      'a2_稳态休整': {
        speaker: '林静澜',
        role: '首席水声工程师',
        mood: '平稳待机',
        location: '北溟号·主舰桥观测席',
        time: 'UTC 00:19 · -33°C',
        text: '暖风重新拂过仪表盘，舷窗霜层化开一线透明视野。磁暴峰值过去后，被动声呐屏幕自发清晰起来，那道 320Hz 脉冲稳定如钟摆，静候着下一次应答。',
        choices: [
          {
            id: 'ac6',
            label: '锁定坐标并部署无人潜航器打捞信标',
            hint: '稳健推进任务',
            next: 'a3_回收',
            effects: { stats: { snr: 8 } },
          },
        ],
      },
      'a3_回收': {
        speaker: '林静澜',
        role: '首席水声工程师',
        mood: '记录归档',
        location: '北溟号·湿实验室对接舱',
        time: 'UTC 02:14 · 极光微现',
        text: '带着海冰碎屑的钛合金浮标被吊上甲板，外壳编号依然清晰可辨。半个世纪前的北冰洋温盐剖面记录完整保存于磁带舱内，极夜天际隐约浮起一缕淡青色极光。',
        choices: [
          {
            id: 'ac7',
            label: '重置观测日志 · 返回 UTC 23:42 重新决策',
            hint: '重置当前剧情节点',
            next: 'a1',
            effects: { resetStats: true },
          },
        ],
      },
    },
  },
};

/**
 * Unseen Custom Story JSON (Step 9 Validation)
 * Not pre-baked into STORIES; dynamically analyzed & themed on the fly when imported!
 */
export const UNSEEN_VICTORIAN_JSON = JSON.stringify(
  {
    title: '《邱园 1894·曼德拉草标本失窃案》',
    subtitle: '维多利亚植物学谋杀案 · 伦敦皇家植物园',
    genre: '维多利亚悬疑 / 植物毒理推理',
    era: '1894 年秋 · 伦敦邱园棕榈温室',
    worldbuilding:
      '煤气灯照映着雾气氤氲的锻铁玻璃穹顶，皇家植物学会的稀有标本库在午夜失窃，首席分类学家倒在压花台旁，指缝紧攥着一片沾有颠茄汁液的拉丁文羊皮标签。',
    character: {
      name: '艾琳·霍桑',
      title: '皇家植物学会 · 毒理绘图师',
      mood: '冷静审慎',
      seal: 'KEW · 1894',
    },
    meta: {
      chapter: '手札第三页 · 玻璃穹顶下的暗影',
      location: '邱园·棕榈温室三号标本台',
      time: '1894-10-19 · 23:15',
      weather: '泰晤士河浓雾',
    },
    stats: [
      { id: 'composure', label: '理智沉着', value: 86, max: 100, unit: '', tone: 'jade' },
      { id: 'toxicology', label: '毒理线索', value: 42, max: 100, unit: '%', tone: 'gold' },
      { id: 'standing', label: '学会声誉', value: 65, max: 100, unit: '', tone: 'crimson' },
      { id: 'pocketwatch', label: '怀表余时', value: 55, max: 100, unit: '分', tone: 'ink' },
    ],
    buffs: [
      { label: '温室湿雾', tone: 'cool' },
      { label: '颠茄气味警觉', tone: 'alert' },
    ],
    inventory: [
      { id: 'loupe', name: '黄铜 12x 植物放大镜', tag: '器具', desc: '可检视叶脉切口与墨水纤维。' },
      { id: 'label', name: '拉丁文羊皮标本签', tag: '证物', desc: '边缘留有半枚火漆印残屑。' },
      { id: 'sketchbook', name: '水彩毒草图谱', tag: '典籍', desc: '载有曼德拉草与洋地黄的萃取配比。' },
    ],
    dialogue: {
      speaker: '艾琳·霍桑',
      role: '毒理绘图师',
      mood: '俯身取样',
      text: '铸铁水管正嘶嘶冒着白汽，玻璃穹顶凝结的水珠每隔三秒滴落在铜制天平上。失窃的并非整株标本，而是 1862 年采集自锡兰的根茎切片。压花夹的松香漆面上，有人匆忙留下了一道带着松节油气味的指纹——那是颜料室而非园丁房才有的气味。',
    },
    choices: [
      {
        id: 'vc1',
        label: '用黄铜放大镜检验松节油指纹与羊皮签火漆屑',
        hint: '毒理线索 +18% · 怀表余时 -8 分',
        reply:
          '镜片之下，火漆屑呈现罕见的普鲁士蓝底色，与皇家植物学会理事长私人印章完全一致。你在标本台夹缝里又挑出一枚沾着银粉的钢笔尖。',
        effects: { stats: { toxicology: 18, pocketwatch: -8 }, addItem: { id: 'nib', name: '沾银粉金尖钢笔头', tag: '铁证', desc: '仅学会理事层配发的定制笔尖。' } },
      },
      {
        id: 'vc2',
        label: '提着煤气风灯穿过蕨类长廊，拦下尚未离开的夜班标本师',
        hint: '学会声誉 +10 · 理智沉着 -6',
        reply:
          '浓雾顺着半开的铁门涌进长廊。夜班标本师见到你手中的拉丁文羊皮签，脸色瞬间发白，承认十分钟前曾有人以“皇家药典复核”为名借走了地下恒温室钥匙。',
        effects: { stats: { standing: 10, composure: -6 }, addBuff: { label: '掌握目击证词', tone: 'warm' } },
      },
      {
        id: 'vc3',
        label: '翻开水彩毒草图谱，核对天平残余粉末的碱反应',
        hint: '毒理线索 +14% · 理智沉着 +5',
        reply:
          '一滴稀释硝酸滴下，粉末立刻转成淡紫褐色——那是未经提纯的东莨菪碱。凶手并非为了售卖标本，而是急需在黎明前配制一份伪装成心悸的致命药剂。',
        effects: { stats: { toxicology: 14, composure: 5 } },
      },
    ],
  },
  null,
  2
);

/**
 * Stress-Test Extreme Data Presets (Step 4)
 */
export const STRESS_PRESETS = {
  normal: {
    id: 'normal',
    label: '默认数据',
    description: '恢复剧本初始标准数值与地点名称',
  },
  critical: {
    id: 'critical',
    label: '临界濒死 0%',
    description: '所有数值压至 0~6%，测试危急高亮与低值条可读性',
  },
  overflow99999: {
    id: 'overflow99999',
    label: '99999 数值爆表',
    description: '注入 99999 / -128 极端越界数值，验证进度条钳位与数字排版零错位',
  },
  longtext: {
    id: 'longtext',
    label: '超长40字地名+8个Buff',
    description: '注入超长42字场景地名、8个状态标签与超长道具名，验证零溢出零遮挡',
  },
};
