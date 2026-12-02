/**
 * NBApk Agent Arena — 可持续迭代评测数据源
 * =====================================================================
 * 后续新增 Round 2 / Round 3 迭代评测时，只需在 ARENA_DATA.rounds 数组中
 * 追加一条新的 round 对象（保持相同 agentId 即可自动解锁跨轮分数趋势对比）。
 */
window.ARENA_DATA = {
  projectTitle: 'NBApk · 单文件 NBA 游戏 Agent 竞技场',
  projectSubtitle: '同一提示词 · 6 大 Agent 实战对抗 · 全量源码审计 + 实机试玩多维度量化横评',
  pkRepoUrl: 'https://github.com/SharinZou/NBApk',
  reportPath: '../evaluation_report.md',
  dimensions: [
    { key: 'gameplay', label: '核心玩法与物理', short: '玩法物理', weight: 0.20, desc: '投篮绿区手感、扣篮/空接/挡拆、篮筐物理真实度与模式丰富度' },
    { key: 'controls', label: '操控手感与反馈', short: '操控反馈', weight: 0.15, desc: '输入响应与 IME 兼容、手柄支持、顿帧/震屏与视觉提示' },
    { key: 'ai', label: 'AI 智能与战术', short: 'AI战术', weight: 0.15, desc: '5v5 空间拉开、无球跑位挡拆、持球决策与协防预判' },
    { key: 'visuals', label: '视觉与赛场演出', short: '视觉演出', weight: 0.15, desc: '球场地板反光、角色建模动画、观众大屏、镜头与回放' },
    { key: 'audio', label: '音效与临场氛围', short: '音效氛围', weight: 0.10, desc: 'WebAudio 合成器音色完整度、3D 声像/语音解说与场馆气氛' },
    { key: 'rules', label: '规则与系统深度', short: '规则深度', weight: 0.10, desc: '4节加时、24s/14s、半场换边、8s后场、出界、犯规与数据热区图' },
    { key: 'engineering', label: '代码架构与稳定性', short: '工程稳定', weight: 0.15, desc: '模块化质量、固定步长与帧率控制、代码与实测 Bug 严重度' }
  ],
  rounds: [
    {
      id: 'r1',
      version: 'v1.0',
      label: 'Round 1 · 首发横评 (v1.0)',
      date: '2026-12-01',
      summary: '全量审查 6 份单文件 HTML（合计 32,228 行 / 1.16 MB），本地浏览器实机多回合试玩（0 控制台报错启动），自然分化为 Three.js 全 3D 与零依赖 Canvas 2D 两大技术阵营。',
      insights: [
        'WebGL 3D 阵营在镜面地板、真实 3D 篮网与空间临场感占优，但需防范 CDN 离线依赖、后期掉帧及 3D 相机/深度穿帮。',
        '零依赖 Canvas 2D 阵营即开即玩、100% 离线，在多模式（3v3 / 关键球 / 三分大赛）、双语 UI、热区图与犯规/8 秒规则上完成度更高。',
        '全员共性短板：除 Orch4NeonExtra 实装打手犯规外，6 款均未闭环真实 Bonus 罚球流程；均停留在 5 人首发打满全场；多数作品在 769–1100px 视口存在 HUD 拥挤。'
      ],
      entries: [
        {
          agentId: 'NBA_OrchOpus55high',
          rank: 1,
          badge: '综合冠军 · AI与工程标杆',
          title: 'HOOPS LEGENDS · NBA 篮球',
          camp: 'webgl',
          campLabel: 'Three.js 3D',
          accent: '#f5b82e',
          filePath: '../NBA_OrchOpus55high/NBA_agy_OrchOpus55High_v1.html',
          fileName: 'NBA_agy_OrchOpus55High_v1.html',
          repoUrl: 'https://github.com/SharinZou/NBA_agy_OrchOpus55High',
          liveUrl: 'https://nba-agy-orchopus55high.vercel.app',
          vercelProject: 'nba-agy-orchopus55high',
          lines: 6674,
          sizeKB: 222.7,
          offlineReady: false,
          fpsText: 'HIGH 28–36 → 自动降档 60 FPS',
          consoleErrors: 0,
          modes: ['5v5 快速比赛', '隐藏 ?autoplay 基准模式'],
          techTags: ['Three.js 0.160', '19模块IIFE', '120Hz固定步长', '8x子步篮筐物理', '3D立体声', '半场换边', 'localStorage'],
          scores: {
            gameplay: 8.8,
            controls: 8.3,
            ai: 9.2,
            visuals: 9.1,
            audio: 9.0,
            rules: 8.4,
            engineering: 8.8
          },
          total: 88.10,
          verdict: '19 模块清晰解耦、120Hz 固定步长 + 8x 子步真实 3D 篮筐物理、全组最佳 5v5 空间 AI 与 3D 声像定位；唯一半场换边，主菜单 3D 斗屏质感极佳。主要待修 touchedRim 漏重置导致的假篮板刷屏 Bug 及局内 Box Score/回放触发门槛。',
          highlights: [
            '19 个 IIFE 命名空间模块（00_imports ~ 18_main），带 localStorage 配置持久化与自动降画质保 60 FPS。',
            '120Hz 固定物理步长（FIXED_DT = 1/120）+ 8x 子步 3D 圆管篮筐/篮板/立柱碰撞 + 48°/62° 入筐角弹道求解器。',
            '全组最强 TeamAI：传球拦截风险评估（laneRisk）、突破/定点双策略、弱侧协防、0.4s 预测落点抢板。',
            '唯一实现 Q1-Q2 / Q3-Q4 半场换边，唯一支持 StereoPannerNode 3D 声像定位，Vertex Shader 驱动观众席与最清爽无重叠 HUD。'
          ],
          playtestNotes: '0 报错启动；5v5 攻防空间拉开自然无扎堆；HIGH 档含全分辨 Reflector+SMAA+Bloom 降至 28–36 FPS 后自动切至 LOW 稳锁 60 FPS；实测发现未出手反复刷屏“关键前场篮板”及 R 键活球期无反应。',
          bugs: [
            { severity: 'P0', loc: 'BALL.setHolder() L3491-L3513 & stepFixed L5730', desc: '接球未重置 touchedRim/touchedBackboard，首次打铁后任意失误抢球均误报“关键前场篮板”刷屏；COMMENTARY.score 仅 2 条模板无时间戳。' },
            { severity: 'P0', loc: 'REPLAY.start() L6025 / update L6085', desc: '手动回放 R 键硬编码仅限 DEADBALL/INBOUND 触发，LIVE 比赛中按 R 静默失效。' },
            { severity: 'P0', loc: 'renderBoxscore L6294 / UI L6366', desc: '局内 Esc 暂停菜单无 Box Score 入口也未绑 Tab，仅节间/中场/终场可见。' },
            { severity: 'P1', loc: 'HUD #shot-meter / #settings-modal', desc: '垂直投篮条压住球员头顶铭牌文字；设置选项用非 button 元素；HIGH→LOW 一降到底丢掉地板反射。' }
          ],
          nextPrompt: `你正在迭代单文件 3D NBA 篮球游戏 NBA_OrchOpus55high/NBA_agy_OrchOpus55High_v1.html，请基于当前 v1 源码输出升级版 NBA_OrchOpus55high/NBA_agy_OrchOpus55High_v2.html（保持纯单文件 HTML 与 19 模块 IIFE 清晰结构，严禁破坏现有 120Hz 固定步长、TeamAI 空间跑位、8x 子步 3D 篮筐物理与半场换边机制）。

【Round 1 评测定位】
v1 以 88.10 分位列 Round 1 总榜第 1 名，AI 空间感、120Hz 物理、3D 立体声与模块化架构均属标杆，但在解说状态重置、回放触发门槛、局内数据入口、中档画质反射平衡及玩法丰富度上存在明确扣分点。

【P0 必修复 Bug（带精确位置）】
1. 修复假“关键前场篮板”解说刷屏 Bug：
   - 在 BALL.setHolder(player)（L3491-L3513）中补全重置 state.touchedRim = false; state.touchedBackboard = false; state.shooter = null;；
   - 在 stepFixed（L5730）中仅当真正完成一次投篮出手且未命中后的首次争抢才判定 wasShot 并触发篮板统计与解说；
   - 扩充 COMMENTARY（L6167-L6195）每类文案至 5+ 条，增加连续去重并在条目前附带 [Q1 01:25] 时间戳。
2. 放开手动即时回放 R 键触发限制：
   - 修改 REPLAY.start()（L6025）与 REPLAY.update()（L6085），允许在 LIVE、DEADBALL、INBOUND 任意比赛态按 R 随时回看最近 3.5 秒精彩镜头，并在顶部 HUD 快捷键条明确标注 R回放 与 Tab统计。
3. 局内随时查看 Box Score 技术统计：
   - 复用已有的 renderBoxscore（L6294），在 Esc 暂停菜单增加「技术统计 (Box Score)」按钮，同时绑定 Tab 键在局内一键开关实时技术统计（打开时自动暂停时钟，关闭后恢复）。
4. 修复投篮条遮挡头顶铭牌 & 设置 UI 语义化：
   - 调整 #shot-meter 屏幕投影偏移至持球人右肩外侧，严禁与 #player-tag 铭牌重叠；
   - 将 #settings-modal 画质/视角卡片改为原生 <button type="button">。
5. 优化画质档位阶梯避免一降到底丢反光：
   - 在 04_renderer.js 与 05_court.js 中为 MEDIUM 档配置 0.5x 分辨率 Reflector（关闭 SMAAPass 与高开销 UnrealBloomPass），动态降档优先从 HIGH 降至 MEDIUM（保留地板倒影同时稳 60 FPS）。

【P1 玩法与规则高价值升级】
1. 补齐战术配合：增加持球按 U 发起「空中接力 (Alley-Oop)」高抛暴扣，按 E 呼叫大个子「挡拆顺下 (Pick & Roll)」。
2. 补齐犯规与罚球闭环：增加打手犯规与投篮犯规判定，记录球队单节犯规数，达 5 犯 Bonus 触发真实站位与投篮条罚球流程。
3. 增加比赛模式：新增「末节关键时刻（Q4 0:45 落后 3 分）」与「自由训练馆」，并在统计面板加入半场投篮热区图。

【验收标准】
- 0 Console Error、0 网络报错；3 分钟 5v5 对局无假篮板播报、无连续重复解说；
- LIVE 态 R 键回放与 Tab 实时 Box Score 正常生效；MEDIUM 档保留反光且 ≥55 FPS；
- 保持单文件 HTML，交付至 NBA_OrchOpus55high/NBA_agy_OrchOpus55High_v2.html。`
        },
        {
          agentId: 'NBA_Orch4NeonExtra',
          rank: 2,
          badge: '零依赖冠军 · 规则与手感均衡',
          title: 'NBA 2K NEON — Pro Basketball',
          camp: 'canvas2d',
          campLabel: '零依赖 Canvas 2D',
          accent: '#38bdf8',
          filePath: '../NBA_Orch4NeonExtra/NBA_agy_Orch4NeonExtra_v1.html',
          fileName: 'NBA_agy_Orch4NeonExtra_v1.html',
          repoUrl: 'https://github.com/SharinZou/NBA_agy_Orch4NeonExtra',
          liveUrl: 'https://nba-agy-orch4neonextra.vercel.app',
          vercelProject: 'nba-agy-orch4neonextra',
          lines: 5646,
          sizeKB: 210.0,
          offlineReady: true,
          fpsText: '原生 60 FPS（纯离线零依赖）',
          consoleErrors: 0,
          modes: ['Quick Play 5v5', 'Clutch Moment Q4 0:45', '3PT Shootaround'],
          techTags: ['纯Canvas 2D离线', '18关节3D骨骼', 'Camera3D近裁剪', '0.55x自动回放', '真·打手犯规', '投篮热区图', '手柄'],
          scores: {
            gameplay: 8.7,
            controls: 8.7,
            ai: 8.6,
            visuals: 8.8,
            audio: 8.6,
            rules: 8.8,
            engineering: 8.4
          },
          total: 86.55,
          verdict: '纯 Canvas 2D 零依赖天花板：18 关节立体骨架动画、Canvas 组最佳 4-Out-1-In 空间感、0.55x 自动精彩回放，且为全组唯一实装真实打手犯规计数与 14s 重置的作品。主要待修 1280×800 下 Box Score 纵向溢出及进球后 setTimeout 竞态。',
          highlights: [
            '纯 Canvas 2D 自研真 3D 透视相机（带近平面裁剪）与 18 关节体积骨骼渲染（L3243），屈膝奔跑、伸臂防守、球衣背号旋转质感出众。',
            '全组唯一真正实装犯规逻辑（attemptSteal L4232-L4238）：吹罚 REACH-IN FOUL、递增记分牌 FLS 计数并按规则重置 14s 进攻钟。',
            'Canvas 组最佳半场空间感（4-Out-1-In L4656-L4667），含物理阻挡挡拆（P）、空中接力（U）、260 帧 0.55x 自动/手动回放及半场投篮热区图。',
            '支持 Quick Play / Clutch Moment / 3PT Shootaround 三模式与 Broadcast / 半透明 2K Pro 双机位。'
          ],
          playtestNotes: '横跨 Q1–Q3 连续多回合试玩 0 报错、走表精准；犯规重置 14s、24s 违例、0.55x 红边暗角回放均稳定触发；唯一硬伤为 1280×800 下打开 ESC Box Score 弹窗底部被裁切、按钮被挤出屏幕。',
          bugs: [
            { severity: 'P0', loc: 'openStatsModal L5249 / CSS #stats-modal', desc: '1280×800 下 Box Score 弹窗总高度溢出视口，半场热区图被截断且 Resume/Main Menu 按钮被挤出屏幕不可点击。' },
            { severity: 'P0', loc: '_updateBall L4883 & _recordScore L5014-L5018', desc: '进球后球变 loose 同时用墙上时钟 setTimeout(950ms) 延迟发球，期间篮下球员可二次捡球推进，暂停时仍会在后台误触。' },
            { severity: 'P1', loc: 'auto-replay setTimeout L4847/L4986/L4994', desc: '大帽/暴扣/绝杀自动回放依赖墙上时钟 setTimeout，与暂停或状态切换存在竞态风险。' },
            { severity: 'P1', loc: '2K Pro 视角 & 全英文 UI', desc: '2K Pro 篮架立柱仍轻微遮挡弧顶持球人；缺少 Bonus 罚球闭环及中文界面。' }
          ],
          nextPrompt: `你正在迭代零外部依赖单文件 Canvas 2D NBA 篮球游戏 NBA_Orch4NeonExtra/NBA_agy_Orch4NeonExtra_v1.html，请基于当前 v1 源码输出升级版 NBA_Orch4NeonExtra/NBA_agy_Orch4NeonExtra_v2.html（严禁引入外部 CDN 脚本，继续保持 100% 离线可运行与 18 关节体积 3D 骨骼渲染优势）。

【Round 1 评测定位】
v1 以 86.55 分位列总榜第 2 名、零依赖阵营第 1 名，18 关节骨架动画、4-Out-1-In 空间 AI、0.55x 自动回放与真实打手犯规计数广受好评；主要失分点为 1280×800 下 Box Score 弹窗溢出、进球后墙上时钟 setTimeout 竞态、缺少罚球闭环及仅支持英文 UI。

【P0 必修复 Bug（带精确位置）】
1. 修复 Box Score 弹窗在 1280×800 及更小视口下的纵向溢出截断：
   - 为 Box Score 模态框添加 max-height: 90vh; display: flex; flex-direction: column;，中间表格与半场热区图区域设置 overflow-y: auto; flex: 1; min-height: 0;，底部 Resume Game / Main Menu 操作栏固定吸底（flex-shrink: 0）；同时修复主菜单在窄屏下的横向裁切。
2. 彻底根除 setTimeout 竞态与进球后二次捡球 Bug：
   - 替换 _recordScore（L5014-L5018）中的 setTimeout(..., 950)，改为基于仿真 dt 的状态 this.state = 'scored_delay' 与计时器 scoredDelayTimer = 0.95；
   - 在 _updateBall（L4922）严格校验 if (b.state === 'loose' && !b.scoredThisShot && this.state === 'live')，杜绝捡起刚进筐的球带球推进；
   - 将 L4847、L4986、L4994 的自动回放触发也改为基于 dt 的 pendingReplayTimer，确保暂停时绝不后台触发。
3. 改善 2K Pro 追身视角篮架立柱遮挡：
   - 2K 视角球处于半场/弧顶时将近端篮架立柱透明度降至 0.16、篮板玻璃降至 0.22，并校准场边 LED 滚动文字居中对齐。

【P1 玩法、规则与本地化升级】
1. 完善犯规 → Bonus 罚球完整闭环：在已有打手犯规（L4232-L4238）基础上新增投篮犯规（Shooting Foul / 2+1），单节犯规 ≥5 触发 BONUS 罚球，复用弧形投篮条完成 1/2/3 罚及末罚不进抢板。
2. 增加中/英双语一键切换（中文 / EN）：覆盖主菜单、HUD、解说播报、犯规提示与 Box Score。
3. 补齐 8 秒后场违例与 Q3/Q4 半场换边。

【验收标准】
- 100% 离线零外部依赖，0 Console Error；
- 1280×800 与 900×700 下打开 ESC Box Score 弹窗，热区图与按钮完整可点击；
- 进球后无二次捡球瞬移现象，暂停无后台 setTimeout 误触；完整验证 Bonus 罚球与中/英切换；
- 交付至 NBA_Orch4NeonExtra/NBA_agy_Orch4NeonExtra_v2.html。`
        },
        {
          agentId: 'NBA_4NeonExtra',
          rank: 3,
          badge: '内容体量与双语全能王',
          title: 'NBA 2K APEX — AAA Single-HTML',
          camp: 'canvas2d',
          campLabel: '零依赖 Canvas 2D',
          accent: '#f97316',
          filePath: '../NBA_4NeonExtra/NBA_agy_4NeonExtra_v1.html',
          fileName: 'NBA_agy_4NeonExtra_v1.html',
          repoUrl: 'https://github.com/SharinZou/NBA_agy_4NeonExtra',
          liveUrl: 'https://nba-agy-4neonextra.vercel.app',
          vercelProject: 'nba-agy-4neonextra',
          lines: 6293,
          sizeKB: 240.9,
          offlineReady: true,
          fpsText: '原生 60 FPS（纯离线零依赖）',
          consoleErrors: 0,
          modes: ['5v5 NBA 正赛', '3v3 极速对决 (21分制)', '60秒三分/扣篮大赛'],
          techTags: ['纯Canvas 2D离线', '8队2025/26阵容', '中英实时切换', '8秒后场违例', '顿帧慢放', '热区图+MVP评级', '手柄'],
          scores: {
            gameplay: 8.9,
            controls: 8.5,
            ai: 8.2,
            visuals: 8.4,
            audio: 8.5,
            rules: 8.7,
            engineering: 8.2
          },
          total: 84.95,
          verdict: '玩法体量、阵容时效性（湖人东契奇 #77）与双语本地化全组最强，唯一实现 8 秒后场违例、3v3 21 分制与 55ms 暴扣顿帧；但 triggerSwatBlock 漏清 b.holder 导致单次出手连续触发 2–3 次封盖刷屏，且犯规 F:0 为假占位、缺少回放。',
          highlights: [
            '零外部依赖纯离线运行，内置 8 支豪门/传奇球队（同步湖人 #77 Luka Dončić 阵容）与 3 大差异化模式（5v5 / 3v3 21分净胜2分 / 60s 连中大赛）。',
            '全组唯一一键中/英双语实时切换（refreshLanguageUI L5838），配右下角实时 Play-by-Play 解说、暂停投篮热区图与 MVP 字母评级。',
            '全组唯一实现 8 秒后场过半场违例（L5132-L5145），并支持压哨球空中等待、防守端 Shift 锁防辅助（defLock L5411）与 55ms 暴扣顿帧慢放。'
          ],
          playtestNotes: '0 报错运行，走表与十分位读秒流畅；中英切换、3 视角与数据弹窗完整度极高；实测显著暴露“单次封盖连刷 2–3 条重复解说、窒息封盖频发”及 <950px 窄屏 HUD 遮挡。',
          bugs: [
            { severity: 'P0', loc: 'triggerSwatBlock L4380-L4405 & performDefenseJump L4569', desc: '致命状态残留：封盖蓄力中投手时仅设 b.mode="loose"，漏写 b.holder=null 与重置 shooter.state="idle"，下一帧球粘回投手手中触发 2–3 次重复封盖与解说刷屏！' },
            { severity: 'P0', loc: 'this.fouls L5179 & HUD F:0', desc: '团队犯规 F:0 仅在 HUD 展示并在节间归零，整份 6,293 行代码中无任何逻辑递增犯规，属于假占位功能。' },
            { severity: 'P1', loc: 'HUD 窄屏布局 (<950px)', desc: '窄视口下右上工具栏遮挡记分牌，底部操作提示条同时压住左下球员卡与右下解说框。' },
            { severity: 'P1', loc: '系统缺失 & AI 边线站位', desc: '缺少即时回放缓冲（ReplayBuffer）；转换进攻时偶发 3–4 名球员沿远侧边线纵队扎堆。' }
          ],
          nextPrompt: `你正在迭代零外部依赖单文件 Canvas 2D NBA 篮球游戏 NBA_4NeonExtra/NBA_agy_4NeonExtra_v1.html，请基于当前 v1 源码输出升级版 NBA_4NeonExtra/NBA_agy_4NeonExtra_v2.html（严禁引入外部依赖，保留 8 队最新阵容、3 大模式、中英双语切换、8 秒后场违例与热区图 MVP 评级等核心优势）。

【Round 1 评测定位】
v1 以 84.95 分位列总榜第 3 名，内容体量、玩法模式和双语转播体验全组领先；核心失分源于 triggerSwatBlock 状态未清理导致的 2–3 次重复盖帽刷屏 Bug、团队犯规 F:0 为假占位、缺少即时回放以及 <950px 视口下 HUD 重叠。

【P0 必修复 Bug（带精确位置）】
1. 根除致命“连帽 2–3 次 + 解说重复刷屏 + 封盖率畸高”Bug：
   - 在 triggerSwatBlock(blocker, shooter)（L4380-L4405）开头立即加入：
     b.holder = null; b.shooter = null; shooter.state = 'idle'; shooter.shotMeterActive = false; shooter.shotHold = 0; shooter.pickupCooldown = 0.45;
   - 在 performDefenseJump（L4564-L4574）增加单次出手防重锁 b.blockedThisShot，将 checkAirBlock（L4372）判定半径从 3.6ft 收紧至 2.6ft 并引入 d.def 概率判定，不再 100% 必帽。
2. 修复窄屏（<950px）HUD 严重遮挡：
   - 为顶部记分牌、右上工具栏、底部按键提示条、左下球员卡与右下解说框加入 @media (max-width: 1100px) 响应式缩放与自动折叠规则，确保任意视口零遮挡。
3. 接通记分牌已展示的团队犯规（F:0）真实逻辑：
   - 在 performSteal（L4576-L4608）与强接触封盖中接入真实打手/投篮犯规判罚，递增 this.fouls[teamIdx]++、触发 14s 重置及 5 犯 Bonus 罚球流程。

【P1 体验与系统升级】
1. 新增 0.5x 慢动作即时回放（ReplayBuffer，240 帧），支持按 R 手动回看及暴扣/绝杀/大帽自动回放。
2. 优化 updateAIPlayer（L4836-L4855）无球避让逻辑，消除 3–4 名队友沿边线排纵队现象。
3. 为 addComm 增加 1.2 秒同类事件节流防重，并补齐半场换边。

【验收标准】
- 100% 离线零外部依赖，0 Console Error；
- 实测 10 次以上封盖：每次出手最多触发 1 次 BLOCKED!，无重复解说与球粘手；
- 850×700 与 1280×800 视口下 HUD 零重叠；F:0 可真实递增并触发罚球，R 键回放流畅；
- 交付至 NBA_4NeonExtra/NBA_agy_4NeonExtra_v2.html。`
        },
        {
          agentId: 'NBA_4CarbonHigh',
          rank: 4,
          badge: '战术板与 TNT 转播感之王',
          title: 'NBA COURT KINGS 2K',
          camp: 'webgl',
          campLabel: 'Three.js 3D',
          accent: '#a855f7',
          filePath: '../NBA_4CarbonHigh/NBA_agy_4CarbonHigh_v1.html',
          fileName: 'NBA_agy_4CarbonHigh_v1.html',
          repoUrl: 'https://github.com/SharinZou/NBA_agy_4CarbonHigh',
          liveUrl: 'https://nba-agy-4carbonhigh.vercel.app',
          vercelProject: 'nba-agy-4carbonhigh',
          lines: 5312,
          sizeKB: 185.5,
          offlineReady: false,
          fpsText: '1280×800 流畅（无内置 FPS 面板）',
          consoleErrors: 0,
          modes: ['5v5 控主场 / 控客场 / AI 教练观战'],
          techTags: ['Three.js PBR', '1-4实时战术板', '镜面枫木地板', '动态物理篮网', '0.45x即时回放', 'JORDAN MVP', '手柄'],
          scores: {
            gameplay: 8.6,
            controls: 8.4,
            ai: 8.5,
            visuals: 8.6,
            audio: 8.3,
            rules: 8.1,
            engineering: 8.1
          },
          total: 84.00,
          verdict: '唯一支持 1–4 键局内实时切换 4 套真实 AI 战术板（拉开单打/挡拆顺下/三分跑位/空接内切），TNT 广播 HUD、2K 弧形投篮条、0.45x 回放与 MVP 统计质感出色；但开场跳球传球未更新球权致高频出界，且 3D 斗型大屏悬挂过低遮挡转播左上角。',
          highlights: [
            '全组唯一局内 4 套可实时切换的真实战术板（setTactic L4840 & getOffensiveSpot L4318-L4368），含防守挡拆物理减速阻挡（L4576-L4579）。',
            '高质感镜面枫木反射地板、体积聚光灯、DynamicHoopNet 动态篮网、场边裁判三分手势与库里超远三分专属衰减系数（L3640）。',
            '支持控主场/控客场/AI 教练观战 3 种模式、Xbox/DualSense 手柄直连、2K 推进视角 WASD 自动旋转与篮架半透明防遮挡。',
            '内置 240 帧 0.45x 环绕即时回放（P）与暂停全队 Box Score + JORDAN PLAYER OF THE GAME MVP 评选。'
          ],
          playtestNotes: '0 报错流畅运行；战术板、弧形投篮条与“出手时机+干扰百分比+英尺距离”反馈明确；实测发现顶部 3D 斗型大屏直接穿入转播镜头左上角 HUD 后方、跳球后高频立刻吹罚出界，且 ON FIRE 弹窗压住投篮评价。',
          bugs: [
            { severity: 'P0', loc: 'updateBallPhysics TIPOFF L3817-L3825 & PASS L3888', desc: '跳球中锋拨球给 PG 时未先更新 game.possession，PG 立刻跑向防守位错过 0.62m 接球半径，导致开场直接出界丢球权。' },
            { severity: 'P0', loc: 'buildArenaArchitecture L2380 vs Camera L4874', desc: '3D 斗型大屏挂在 y=8.65m（下沿 7.23m），默认转播相机在 y=9.6m 俯视，导致斗屏切入画面左上角遮挡 TNT 标志与战术板背景。' },
            { severity: 'P1', loc: 'showBigSplash L4685 & togglePauseBoxScore L5052', desc: 'ON FIRE 横幅盖住 #shot-feedback；0.45x 回放中按 ESC 暂停未隐藏 #replay-banner 导致层级残留；窄屏菜单按钮被挤出。' },
            { severity: 'P1', loc: '性能与规则缺失', desc: '无 FPS 计数器与画质降档开关；缺失犯规罚球、半场换边与额外模式。' }
          ],
          nextPrompt: `你正在迭代 Three.js 全 3D 单文件 NBA 篮球游戏 NBA_4CarbonHigh/NBA_agy_4CarbonHigh_v1.html，请基于当前 v1 源码输出升级版 NBA_4CarbonHigh/NBA_agy_4CarbonHigh_v2.html（保持单文件 HTML 约束，完整保留 1–4 键 4 套真实实时战术板、镜面反射枫木地板、2K 弧形投篮条、手柄支持、0.45x 回放及 TNT 转播风格）。

【Round 1 评测定位】
v1 以 84.00 分位列总榜第 4 名，战术板可玩性与 TNT 广播质感非常出色；主要扣分点集中在跳球后高频出界 Bug、3D 斗型大屏悬挂过低遮挡镜头左上角、回放与弹窗层叠冲突，以及缺少画质降档与犯规/多模式系统。

【P0 必修复 Bug（带精确位置）】
1. 彻底修复开场跳球传球高频直接出界 Bug：
   - 在 updateBallPhysics 跳球分支（L3817-L3825）中锋拨球给 PG 瞬间，立即先执行 game.possession = c.side; syncPossessionHUD();，并让接收者 pg 在 ball.state === 'PASS' && ball.passTo === p 时优先迎球接应；
   - 在 PASS 接球分支（L3888）将接球半径由 0.62m 放宽至 0.95m 并加入轻度追踪修正，防止移动漏接直接出界。
2. 修复 3D 斗型大屏穿入转播视角左上角 HUD 区域：
   - 修改 buildArenaArchitecture（L2380）将 jumboGroup.position.set(0, 13.2, 0) 并加长悬吊钢索（L2408），确保默认转播机位（L4874）左上角彻底干净无穿模。
3. 修复 UI 层级冲突与窄屏菜单裁切：
   - 分离 #big-splash（L4685）与 #shot-feedback（L4671）的屏幕分区，严禁重叠；
   - 在 togglePauseBoxScore（L5052-L5062）打开暂停面板前自动退出 game.inReplay 并隐藏 #replay-banner；
   - 为主菜单增加 max-height: 94vh; overflow-y: auto;，保证 769×686 视口下底部开赛按钮完整可见。
4. 补齐 FPS 监控与 3 档画质开关（Ultra / High 半分辨反射 / Perf 关闭 Reflector+Bloom）。

【P1 玩法、物理与规则升级】
1. 升级 updateBallPhysics（L3950-L3986）为 4 子步真实 3D 篮筐环管与篮板物理碰撞（保留绿光空心与友框弹进）。
2. 在 handleSkillOrSteal（L4297-L4314）与投篮干扰中接入犯规/Bonus 罚球闭环及 Q3/Q4 半场换边。
3. 新增「关键时刻决胜」与「自由训练馆」模式，并在 Box Score 弹窗内新增半场投篮热区图。

【验收标准】
- 0 Console Error、0 网络报错；连续 5 次开场跳球 0 次漏接出界；
- 默认转播镜头左上角无 3D 斗屏穿模；ON FIRE 与投篮反馈互不遮挡；回放按 ESC 不残留回放条；
- 交付至 NBA_4CarbonHigh/NBA_agy_4CarbonHigh_v2.html。`
        },
        {
          agentId: 'NBA_Orch4CarbonHigh',
          rank: 5,
          badge: '3D 满帧模式王 · 急需修穿帮',
          title: 'NBA APEX 2K — 3A Championship',
          camp: 'webgl',
          campLabel: 'Three.js 3D',
          accent: '#10b981',
          filePath: '../NBA_Orch4CarbonHigh/NBA_agy_Orch4CarbonHigh_v1.html',
          fileName: 'NBA_agy_Orch4CarbonHigh_v1.html',
          repoUrl: 'https://github.com/SharinZou/NBA_agy_Orch4CarbonHigh',
          liveUrl: 'https://nba-agy-orch4carbonhigh.vercel.app',
          vercelProject: 'nba-agy-orch4carbonhigh',
          lines: 4834,
          sizeKB: 189.5,
          offlineReady: false,
          fpsText: '58–63 FPS（Ultra 极致画质稳满帧）',
          consoleErrors: 0,
          modes: ['5v5 NBA 总决赛争霸赛', '黑夜巅峰时刻 (Q4 1:30平局)', '自由扣篮与三分训练馆 (1v0/5v0)'],
          techTags: ['Three.js Ultra 60FPS', 'Verlet物理篮网', '4x子步篮筐物理', 'Web Speech语音解说', '局内热切画质', '主宰条', '0.5x回放'],
          scores: {
            gameplay: 8.5,
            controls: 8.0,
            ai: 7.8,
            visuals: 7.7,
            audio: 8.4,
            rules: 7.6,
            engineering: 7.5
          },
          total: 79.50,
          verdict: 'WebGL 组模式最全（含末节平局与 1v0/5v0 训练馆）、Ultra 档稳跑 58–63 FPS、4x 子步真实篮筐 + Verlet 物理篮网 + 唯一 Web Speech 语音解说；但右侧三分线画反成梯形斜线、非控球员脚底黑圈穿帮、全员防守举手僵直、窄屏 HUD 重叠且平局无加时/无出界判罚。',
          highlights: [
            'WebGL 阵营最丰富的 3 大模式（5v5 总决赛 / 末节 1:30 平局决胜 / 1v0 & 5v0 自由训练馆）与 3 档画质局内热切换，Ultra 档稳 58–63 FPS。',
            '4x 子步真实 3D 环管篮筐 + 玻璃篮板 AABB 物理碰撞（L3722-L3788）+ Verlet 编织物理篮网（L1848）+ 360 帧全关节 0.5x 回放。',
            '全组唯一集成 Web Speech API 英语广播语音解说员（L3935），配持球传球目标头顶 [K] 传 #号 / [E] 空接 动态提示与主宰（Takeover）能量条。'
          ],
          playtestNotes: '0 报错、Ultra 档满帧运行；但肉眼一眼可见右半场三分线变成白色斜线梯形、非控球员脚底黑圈、防守站立全员举双臂；769px 视口下底部记分牌压住主宰条，Tab 统计表不暂停且右侧列被裁切。',
          bugs: [
            { severity: 'P0', loc: 'createCourtTextures L1616-L1625', desc: '右半场三分线 ellipse 起止角写反（Math.PI-ang 到 Math.PI+ang），在油漆区拉出两条贯穿对角白线形成错乱梯形三分线！' },
            { severity: 'P0', loc: 'createPlayerRig L2488/L2504 & Anim L3640-L3646', desc: 'footRing/takeoverRing 缺 depthWrite:false 在反射地板抠出黑色齿轮圆圈；速度 <=0.35 时全场 5 名防守者同步定格高举双臂。' },
            { severity: 'P0', loc: 'finishGame L4334 & updateBallPhysics L3792', desc: '平局（homeScore >= awayScore）直接判主队获胜无加时赛；球出界撞隐形墙反弹无出界吹罚。' },
            { severity: 'P0', loc: 'HUD 布局 / Tab 统计 / updateHUD L4277', desc: '中窄屏底部记分牌遮挡左下主宰条；Tab 实时统计不暂停计时且右列溢出；updateHUD 每帧 innerHTML="" + createElement 重建 DOM。' }
          ],
          nextPrompt: `你正在迭代 Three.js 全 3D 单文件 NBA 篮球游戏 NBA_Orch4CarbonHigh/NBA_agy_Orch4CarbonHigh_v1.html，请基于当前 v1 源码输出升级版 NBA_Orch4CarbonHigh/NBA_agy_Orch4CarbonHigh_v2.html（保持单文件 HTML 约束，保留 5v5/末节决胜/训练馆 3 模式、4x 子步真实篮筐碰撞、Verlet 物理篮网、Ultra 档 60 FPS 性能表现与 Web Speech 语音解说）。

【Round 1 评测定位】
v1 以 79.50 分位列第 5 名，底层物理与性能（58–63 FPS Ultra）扎实、模式齐全，但因右侧三分线画反、脚底黑圈深度穿帮、全员防守举手僵直、窄屏 HUD 重叠、无加时/无出界判罚等肉眼可见的细节硬伤严重拖累观感与体验。

【P0 必修复 Bug（带精确位置）】
1. 立即修复右侧三分线画反成梯形/斜线的几何 Bug：
   - 定位 createCourtTextures（L1616-L1625），将 side === 1 时的 L1622 修正为：
     cCtx.ellipse(sx(rimX), sz(0), sw(THREE_PT_R), sh(THREE_PT_R), 0, Math.PI + ang, Math.PI - ang, true);
   - 确保左右两侧三分线完全对称标准，彻底消除多余白斜线！
2. 彻底消除非控球员脚底黑色圆圈穿帮 & 防守站桩全员高举双臂：
   - 在 createPlayerRig（L2488/L2497/L2504）为 footRing、aimChevron、takeoverRing 材质全部添加 depthWrite: false，并在 updatePlayerPhysicsAndAnim（L3679-L3686）同步控制 .visible；
   - 修改 L3640-L3647：仅距持球人 < 2.2m 的贴防球员进入低重心张臂姿态，弱侧远端防守人保持自然手臂微屈站姿。
3. 补齐加时赛（OT）与出界违例判罚：
   - 修复 finishGame（L4334）：第四节结束平局自动进入 60 秒加时跳球直至分出胜负；
   - 修改 updateBallPhysics（L3792-L3799）：活球越过边线/底线时吹哨判 OUT OF BOUNDS 并切换球权界外发球，替代隐形墙反弹。
4. 修复 HUD 重叠、Tab 统计不暂停与每帧 DOM 重建：
   - 底部记分牌与左下球员卡加入响应式安全间距，默认折叠右侧操作指南浮窗，主界面 TIP-OFF 按钮留出下边距；
   - Tab 打开 LIVE BOX SCORE 时同步冻结计时器，表格外层增加 max-width: 94vw; overflow-x: auto;；
   - 优化 updateHUD（L4276-L4296）：复用单一 DOM 节点更新传球提示徽标，严禁每帧 innerHTML="" + createElement。

【P1 体验与系统升级】
1. 接入 Gamepad 手柄支持与真实犯规/Bonus 罚球闭环。
2. 补齐半场换边与暂停/赛后半场投篮热区图（Shot Chart）。

【验收标准】
- 左右三分线完全对称标准、脚底干净无黑圈、弱侧防守姿态自然；
- 769px / 1280px 视口 HUD 零重叠，Tab 统计暂停走表且无列裁切；
- 球出边线正常吹出界、末节平局进加时，Ultra 档 ≥55 FPS；
- 交付至 NBA_Orch4CarbonHigh/NBA_agy_Orch4CarbonHigh_v2.html。`
        },
        {
          agentId: 'NBA_GeminiTask_Neon',
          rank: 6,
          badge: '全明星三分大赛特色 · 亟需升级底盘',
          title: 'NBA 2K CHAMPIONSHIP ARENA',
          camp: 'canvas2d',
          campLabel: '零依赖 Canvas 2D',
          accent: '#ec4899',
          filePath: '../NBA_GeminiTask_Neon/NBA_GeminiTask_Neon_v1.html',
          fileName: 'NBA_GeminiTask_Neon_v1.html',
          repoUrl: 'https://github.com/SharinZou/NBA_GeminiTask_Neon',
          liveUrl: 'https://nba-gemini-task-neon.vercel.app',
          vercelProject: 'nba-gemini-task-neon',
          lines: 3470,
          sizeKB: 119.2,
          offlineReady: true,
          fpsText: '原生 60 FPS（最轻量化 3,470 行）',
          consoleErrors: 0,
          modes: ['5v5 快速比赛', '关键时刻 (45秒)', '5点25球花球三分大赛'],
          techTags: ['纯Canvas 2D离线', '3,470行最轻量', '5点25球花球三分大赛', 'LED大事件联动', '绿区投篮条'],
          scores: {
            gameplay: 7.1,
            controls: 7.5,
            ai: 6.5,
            visuals: 7.0,
            audio: 7.6,
            rules: 6.6,
            engineering: 7.2
          },
          total: 70.70,
          verdict: '代码最轻巧、0 报错离线运行，且独创全组唯一的标准 5 点 25 球花球（Money Ball +2）三分大赛与高燃 LED 广告牌联动；但存在打铁投篮每帧 Math.random() 水平抽搐、L/F 挡拆空接为假功能、正面 2D 纸片人偶、半场 6–7 人扎堆及缺失跳球/出界/局内统计等硬伤。',
          highlights: [
            '全组唯一真·NBA 全明星 5 点 25 球三分大赛（CONTEST_SPOTS L1629-L1635），每点第 5 球为 2 分花球（L1842/L2502），自动换点流畅好玩。',
            '最轻量化单文件（3,470 行 / 119.2 KB），纯离线零外部依赖，0 报错极速加载。',
            '大事件（DEEP THREE! / REJECTED! / SHOT CLOCK VIOLATION）同步触发中央大字与场边 LED 滚动横幅变色联动，氛围直观。'
          ],
          playtestNotes: '0 报错、走表连贯，24 秒违例、三分大赛与关键时刻 45 秒模式均可用；但阵地战肉眼可见 6–7 名球员同时挤在右肘区与油漆区，角色始终正面纸片面向镜头，且 ESC 暂停菜单无 Box Score 数据表。',
          bugs: [
            { severity: 'P0', loc: 'updateBall L2428', desc: '经典每帧随机 Bug：不进球目标 tx 在每帧执行时重新调用 Math.random() 偏移 ±1.05ft，导致所有打铁投篮在空中剧烈左右水平抖动！' },
            { severity: 'P0', loc: 'updateUserPlayer L2159-L2165', desc: '假挡拆/空接（Stub）：菜单标注 L/F 为“呼叫挡拆或空接”，实际代码仅做普通胸前传球给内线（passBall），无掩护也无空接。' },
            { severity: 'P0', loc: 'getOffensiveSpot L1946 & updateAIPlayer L2031-L2065', desc: '无球站位不避让持球人叠加防守内缩，导致半场阵地频繁 6–7 人扎堆肘区/油漆区。' },
            { severity: 'P0', loc: 'renderPlayer L2922 & 规则缺失 L1676/L2277/L2471', desc: '2D 正面平铺纸片人偶无朝向立体感；无真实跳球、无出界（撞边线反弹）、无压哨球空中等待、无局内 Box Score/回放/手柄。' }
          ],
          nextPrompt: `你正在迭代零外部依赖单文件 Canvas 2D NBA 篮球游戏 NBA_GeminiTask_Neon/NBA_GeminiTask_Neon_v1.html，请基于当前 v1 源码输出全面脱胎换骨的升级版 NBA_GeminiTask_Neon/NBA_GeminiTask_Neon_v2.html（严禁引入外部依赖，完整保留广受好评的 5 点 25 球花球三分大赛与 LED 大事件联动，并将 5v5 核心品质追平第一梯队）。

【Round 1 评测定位】
v1 以 70.70 分位列第 6 名，代码轻巧、零报错启动且拥有全组独一份的标准 5 点 25 球花球三分大赛；但在投篮飞行物理 Bug、假挡拆/空接按钮、角色平面纸片感、半场 AI 扎堆以及核心 NBA 规则/局内统计缺失上与前五名存在明显代差。

【P0 必修复 Bug（带精确位置）】
1. 立即修复打铁投篮空中每帧左右抽搐抖动 Bug：
   - 定位 updateBall（L2428），将不进球的落点偏移量移至 releaseShot（L1830-L1843）构建 ball.shotMeta 时一次性计算固定；
   - 进一步升级为真实重力抛物线 + 篮筐环管碰撞与篮板反弹计算，告别静态 Bézier 曲线。
2. 将“假挡拆/空接”按钮（L / F）改造为真实战术机制：
   - 替换 updateUserPlayer（L2159-L2165）的普通传球：当有内线切入篮下 < 15ft 时按 L/F 抛出真实高弧线空中接力（Alley-Oop）触发腾空暴扣；否则召唤 PF/C 上提设立带身体碰撞阻挡的真实挡拆（Pick & Roll）并在 2 秒后顺下。
3. 解决半场阵地 6–7 人扎堆右肘区的问题：
   - 重写 getOffensiveSpot（L1946-L1964）与 updateAIPlayer（L2031-L2065）：持球人逼近无球队友 < 8ft 时触发弱侧拉空换位或底线反跑空切，区分贴球防守与弱侧适度协防。
4. 补齐缺失的基础 NBA 规则与局内 Box Score：
   - 替换 resetPositionsForPossession（L1676-L1682）增加真实中圈跳球（Tip-off）；
   - 修改 updateBall（L2471-L2472）实现真实出界吹哨与边线/底线发球；
   - 修改 stepSimulation（L2277）在节末时间归零时等待空中压哨球落地；
   - 在 ESC 暂停菜单集成实时 Box Score 全队数据表与半场投篮热区图。

【P1 视觉表现与系统跨越式升级】
1. 角色渲染升级：改造 renderPlayer（L2922-L3036），实现基于 p.facing 朝向的 3D 透视多关节立体球员（肩宽透视、大小腿屈膝步态、投篮压腕随球、贴防张臂）与木地板反光层。
2. 新增 0.5x 慢动作即时回放（R 键，180 帧缓冲）、真实犯规与 Bonus 罚球流程及 Gamepad 手柄支持。

【验收标准】
- 100% 离线零外部依赖，0 Console Error；打铁飞行轨迹平滑无抖动；
- L/F 真实触发挡拆与空中接力暴扣；半场 5 名进攻球员拉开不扎堆；
- 真跳球、出界、压哨等待、ESC 局内 Box Score 与 5 点 25 球三分大赛全部正常；
- 交付至 NBA_GeminiTask_Neon/NBA_GeminiTask_Neon_v2.html。`
        }
      ]
    }
  ]
};

