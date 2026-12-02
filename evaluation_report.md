# NBApk 单文件 NBA 游戏多维度量化横评报告（Round 1 · v1.0）

> **评测方法**：全量源码逐行审计（共 6 份单文件 HTML，合计 32,228 行 / 1.16 MB）+ 本地浏览器实机多回合攻防试玩实测（`http://127.0.0.1:8787`，全部 6 作 0 控制台报错启动）。

## 一、评测总览

6 款由不同 Agent / 编排模式基于同一提示词独立生成的单文件 NBA 篮球游戏，在技术路线上自然分化为两大阵营：

- **WebGL 全 3D 阵营（Three.js + 后处理管线）**：`NBA_OrchOpus55high`（6,674 行）、`NBA_4CarbonHigh`（5,312 行）、`NBA_Orch4CarbonHigh`（4,834 行）。具备 PBR 枫木反射地板、动态 3D 物理篮网、体积光/泛光及真实 3D 角色关节，但依赖外部 CDN 加载 Three.js ES Module。
- **零依赖自研 3D 透视 Canvas 2D 阵营（100% 离线可玩）**：`NBA_4NeonExtra`（6,293 行）、`NBA_Orch4NeonExtra`（5,646 行）、`NBA_GeminiTask_Neon`（3,470 行）。无任何外部脚本依赖，其中前两作在纯 Canvas 2D 上实现了接近 3D 转播观感的透视球场、地板反光与关节动画。

### 评测维度与权重（总分 100 分制）
1. **核心玩法与物理（20%）**：投篮手感/绿区机制、扣篮/空接/挡拆、篮球与篮筐物理真实度、模式丰富度。
2. **操控手感与反馈（15%）**：输入响应（全员已用 `e.code` 规避中文输入法冲突）、手柄支持、顿帧/震屏/视觉提示。
3. **AI 智能与战术（15%）**：5v5 空间拉开、无球跑位与挡拆、持球决策树、防守协防与篮板预判。
4. **视觉与赛场演出（15%）**：球场与地板反光、角色建模动画、观众席与大屏、机位与即时回放。
5. **音效与临场氛围（10%）**：WebAudio 合成器音色完整度、空间声像/语音解说、球馆氛围。
6. **规则与系统深度（10%）**：4 节与加时、24s/14s 进攻钟、半场换边、8s 后场、出界、犯规罚球、数据统计与热区图。
7. **代码架构与稳定性（15%）**：模块化程度、时间步长与帧率稳定性、实测及代码级 Bug 严重度。

### 参赛作品线上地址与 GitHub 仓库总览

- **NBApk 综合横评与试玩竞技场仓库**：https://github.com/SharinZou/NBApk

| 排名 | 参赛作品 | Vercel 线上试玩地址 | GitHub 源码仓库 |
| :---: | :--- | :--- | :--- |
| 🥇 1 | `NBA_OrchOpus55high` | https://nba-agy-orchopus55high.vercel.app | https://github.com/SharinZou/NBA_agy_OrchOpus55High |
| 🥈 2 | `NBA_Orch4NeonExtra` | https://nba-agy-orch4neonextra.vercel.app | https://github.com/SharinZou/NBA_agy_Orch4NeonExtra |
| 🥉 3 | `NBA_4NeonExtra` | https://nba-agy-4neonextra.vercel.app | https://github.com/SharinZou/NBA_agy_4NeonExtra |
| 4 | `NBA_4CarbonHigh` | https://nba-agy-4carbonhigh.vercel.app | https://github.com/SharinZou/NBA_agy_4CarbonHigh |
| 5 | `NBA_Orch4CarbonHigh` | https://nba-agy-orch4carbonhigh.vercel.app | https://github.com/SharinZou/NBA_agy_Orch4CarbonHigh |
| 6 | `NBA_GeminiTask_Neon` | https://nba-gemini-task-neon.vercel.app | https://github.com/SharinZou/NBA_GeminiTask_Neon |

---

## 二、6 款作品多维度加权得分总表

| 排名 | 参赛作品（目录 / 标题） | 渲染路线 / 代码量 | 核心玩法与物理 (20%) | 操控手感与反馈 (15%) | AI 智能与战术 (15%) | 视觉与赛场演出 (15%) | 音效与临场氛围 (10%) | 规则与系统深度 (10%) | 代码架构与稳定性 (15%) | 加权总分 (100) | 综合评语与核心标签 |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **🥇 1** | **`NBA_OrchOpus55high`**<br>《HOOPS LEGENDS · NBA 篮球》 | Three.js WebGL<br>6,674 行 / 222.7 KB | 8.8 | 8.3 | **9.2** | **9.1** | **9.0** | 8.4 | **8.8** | **88.10** | **综合冠军 / 工程与 AI 标杆**：18 模块清晰解耦、120Hz 固定步长 + 8x 子步真实 3D 篮筐物理、全组最佳 5v5 空间 AI 与 3D 立体声；缺犯规、局内 Box Score 与空接，且有 `touchedRim` 未重置致假篮板播报 Bug。 |
| **🥈 2** | **`NBA_Orch4NeonExtra`**<br>《NBA 2K NEON》 | 零依赖 Canvas 2D<br>5,646 行 / 210.0 KB | 8.7 | **8.7** | 8.6 | 8.8 | 8.6 | **8.8** | 8.4 | **86.55** | **零依赖冠军 / 规则最全**：纯 Canvas 2D 实现 18 关节 3D 骨骼动画与 0.55x 自动回放，唯一实装打手犯规计数与 14s 重置；Box Score 在 1280×800 纵向溢出，进球后 `setTimeout` 存在抢球竞态。 |
| **🥉 3** | **`NBA_4NeonExtra`**<br>《NBA 2K APEX》 | 零依赖 Canvas 2D<br>6,293 行 / 240.9 KB | **8.9** | 8.5 | 8.2 | 8.4 | 8.5 | 8.7 | 8.2 | **84.95** | **内容与体验全能王**：3 大完整模式（含 3v3 21分制、60s 大赛）、8 队最新阵容（含湖人东契奇）、中英实时切换、唯一 8s 后场违例与热区图 MVP 评级；因 `triggerSwatBlock` 漏清 `b.holder` 导致连帽刷屏 Bug。 |
| **4** | **`NBA_4CarbonHigh`**<br>《NBA COURT KINGS 2K》 | Three.js WebGL<br>5,312 行 / 185.5 KB | 8.6 | 8.4 | 8.5 | 8.6 | 8.3 | 8.1 | 8.1 | **84.00** | **战术板与转播感最佳**：唯一支持 1–4 键局内实时切换 4 套真实战术板，具备 2K 弧形投篮条、0.45x 回放与 MVP 面板；斗型大屏高度偏低遮挡转播左上角，跳球传球未设球权致开场易出界。 |
| **5** | **`NBA_Orch4CarbonHigh`**<br>《NBA APEX 2K》 | Three.js WebGL<br>4,834 行 / 189.5 KB | 8.5 | 8.0 | 7.8 | 7.7 | 8.4 | 7.6 | 7.5 | **79.50** | **模式丰富但细节硬伤多**：含总决赛/末节决胜/训练馆 3 模式、4x 子步篮筐物理、Ultra 稳 60FPS 及唯一语音解说；但右侧三分线画反成梯形斜线、脚底黑圈穿帮、窄屏 HUD 重叠且缺加时与出界判罚。 |
| **6** | **`NBA_GeminiTask_Neon`**<br>《NBA 2K CHAMPIONSHIP ARENA》 | 零依赖 Canvas 2D<br>3,470 行 / 119.2 KB | 7.1 | 7.5 | 6.5 | 7.0 | 7.6 | 6.6 | 7.2 | **70.70** | **轻量流畅但系统最单薄**：唯一实现真 5 点 25 球花球三分大赛、LED 联动有氛围；但角色为正面纸片 2D 贴图、阵地战易扎堆、挡拆/空接键仅普通传球、打铁飞行每帧 `Math.random()` 抖动且缺跳球/出界/局内统计。 |

---

## 三、6 款作品逐项源码与实测细评

### 🥇 第 1 名：`NBA_OrchOpus55high` — 《HOOPS LEGENDS · NBA 篮球》（88.10 / 100）
- **源码文件**：[NBA_agy_OrchOpus55High_v1.html](file:///Users/duclaw/Antigravity/NBApk/NBA_OrchOpus55high/NBA_agy_OrchOpus55High_v1.html)（6,674 行 / 222.7 KB，Three.js 0.160 + `EffectComposer` / `UnrealBloomPass` / `SMAAPass` / `RoomEnvironment` / `Reflector`）
- **核心亮点**：
  - **全组最规范的单文件模块化架构**：清晰划分为 `00_imports.js` 至 `18_main.js` 共 19 个 IIFE 命名空间模块，带 `localStorage` 配置持久化（`loadSettings` / `saveSettings`，`L1305-L1313`）及 `?autoplay=1&speed=X` 自动化评测模式（`L5095`、`L6144`）。
  - **120Hz 固定物理步长 + 8x 子步真实 3D 篮筐物理**：主模拟采用 `FIXED_DT = 1 / 120`（`L5774-L5803`），自由态球路每步拆分为 `SUBSTEPS = 8`（`L3657`），包含 3D 环形圆管篮筐法向碰撞（`collideRim`，`L3530-L3577`）、玻璃篮板与篮架立柱圆柱碰撞（`collideBackboard`，`L3579-L3615`）及基于 $48^\circ/62^\circ$ 入筐角解析弹道求解器（`solveLaunchVelocity`，`L3854-L3878`）。
  - **全组最强 5v5 战术 AI 与 NBA 规则细节**：`TeamAI`（`L4601-L5038`）完整实现传球路线拦截风险评估（`laneRisk`，`L4843-L4856`）、投篮质量评估（`quality`，`L4833-L4841`）、突破/定点双策略、绕防转向、弱侧协防与提前 0.4s 预测落点抢板（`updateRebound`，`L5003-L5037`）；且为 **6 款中唯一实现半场换边（Q1-Q2 与 Q3-Q4 进攻方向互换）** 的作品（`getAttackDir`，`L5109-L5113`）。
  - **视听规格标杆**：实时 3D 悬浮四面斗型大屏主菜单、Vertex Shader 驱动的 Instanced 观众席（`buildCrowd`，`L2673`）、全组唯一支持 `StereoPannerNode` 3D 声像定位的 WebAudio 音效引擎（`panNode`，`L1496`），以及记录 10 名球员全关节四元数的 0.5x 环绕回放（`REPLAY`，`L5974-L6097`）。
- **实测表现**：
  - 全程 0 控制台报错、0 网络失败；局内 HUD 极简零重叠，阵地战 5v5 空间拉开最自然，抢断快攻与篮板衔接流畅。
  - `HIGH` 画质下因同时开启全分辨率 `Reflector` + `UnrealBloomPass` + `SMAAPass`，帧率降至 **28–36 FPS**，随后自动触发动态降画质机制切换至 `LOW` 档并稳定锁定 **60 FPS**（但会彻底关闭地板反光）。
- **源码级 Bug 与缺陷清单**：
  1. **假前场篮板解说刷屏 Bug（严重）**：`BALL.setHolder()`（`L3491-L3513`）重置了 `shotInFlight`、`isPass` 等标志，但**遗漏重置 `state.touchedRim = false` 与 `state.touchedBackboard = false`**。首次打铁后 `touchedRim` 长期残留为 `true`，导致 `stepFixed`（`L5730`）中 `const wasShot = BALL.state.shotInFlight || BALL.state.touchedRim || BALL.state.shooter !== null` 恒为真——哪怕未出手仅传球失误/争抢地板球，也会反复刷屏“高高跃起拿下关键前场篮板！”。此外 `COMMENTARY.score`（`L6168-L6171`）仅 2 条模板且无时间/比分前缀，连得两球极易视觉重复。
  2. **手动回放 `R` 键在比赛中静默失效**：`REPLAY.start()`（`L6025`）与 `REPLAY.update()`（`L6085`）硬编码仅允许在 `DEADBALL` 或 `INBOUND` 状态触发，玩家在 `LIVE` 期间按 `R` 毫无提示且无响应。
  3. **局内无法随时查看技术统计（Box Score）**：虽实现了完整的 `renderBoxscore`（`L6294`），但仅在节间/中场/终场弹出，暂停菜单（`Esc`）未提供入口也未绑定 `Tab` 快捷键。
  4. **投篮条遮挡头顶铭牌 & 设置项非语义化**：长按 `J` 弹出的垂直投篮条顶部会压住球员头顶铭牌文字（如 `#35 Kevin Burke`）；设置弹窗的画质/视角卡片使用非 `<button>` 元素，键盘可访问性差。
  5. **玩法与规则短板**：缺少犯规与罚球系统、缺少玩家主动呼叫挡拆（Pick & Roll）与空中接力（Alley-Oop）、仅有快速比赛单模式，且球员均为虚构名。

---

### 🥈 第 2 名：`NBA_Orch4NeonExtra` — 《NBA 2K NEON》（86.55 / 100）
- **源码文件**：[NBA_agy_Orch4NeonExtra_v1.html](file:///Users/duclaw/Antigravity/NBApk/NBA_Orch4NeonExtra/NBA_agy_Orch4NeonExtra_v1.html)（5,646 行 / 210.0 KB，纯 Canvas 2D 零外部依赖）
- **核心亮点**：
  - **纯 Canvas 2D 18 关节体积 3D 骨骼渲染**：自研带近平面裁剪的真 3D 透视相机 `Camera3D`（`L1872`）配合 `ArenaRenderer`（`L2082`）绘制 **18 关节立体骨架**（`L3243`），跑步屈膝步态、伸臂贴防、头带、随朝向旋转的球衣背号与接地阴影表现冠绝全部 3 款 Canvas 2D 作品。
  - **唯一实装真实犯规系统的作品**：`attemptSteal`（`L4211-L4239`）在抢断失败时以 18% 概率吹罚 `REACH-IN FOUL`（打手犯规），真实递增 `homeFouls` / `awayFouls` 并在底部记分牌 `FLS` 栏实时显示，同时按 NBA 规则将进攻时钟重置为 `Math.max(this.shotClock, 14)`（`L4236`）。
  - **Canvas 组最佳 5v5 空间感与系统完整度**：采用动态 4-Out-1-In 进攻落位（`L4656-L4667`），支持物理减速阻挡的挡拆（`P`，`L4167` & `L4451-L4455`）、空中接力（`U`，`L4145-L4155`）、260 帧 0.55x 自动/手动慢动作回放（`ReplayBuffer`，`L3564` & `L4267-L4273`）、半场投篮热区图（`drawShotChart`，`L5331`）、手柄支持及 `Quick Play / Clutch Moment / 3PT Shootaround` 三大模式。
- **实测表现**：
  - 横跨 Q1–Q3 多回合连续试玩全程 0 报错、无 `NaN`，末分钟自动切换十分位读秒，走表精准。
  - 攻防空间拉开合理无扎堆，犯规重置 14s、24s 违例、`Tab` 切人、弧形黄绿甜点投篮条、`R` 键 0.55x 红边暗角回放与 `2K Pro` 半透明篮架追身视角均正常生效。
- **源码级 Bug 与缺陷清单**：
  1. **Box Score 弹窗在 `1280×800` 下严重纵向溢出（影响可用性）**：按 `ESC` 打开技术统计弹窗时，面板内容总高度超过 800px 且缺少滚动容器限制，导致底部半场投篮热区图被截断、`Main Menu` 与 `Resume Game` 按钮被挤出屏幕不可点击（只能再按 `ESC` 关闭）。
  2. **进球后 `setTimeout` 竞态与二次捡球漏洞（中危）**：命中投篮后 `_updateBall`（`L4883`）将 `b.state` 设为 `'loose'`，而 `_recordScore`（`L5014-L5018`）使用墙上时钟 `setTimeout(..., 950)` 延迟触发 `_triggerInbound`。这 950ms 内篮下球员会直接触发 `_updateBall`（`L4922-L4934`）捡起刚进筐的球带球推进，随后又被 `setTimeout` 强行拉回发球；若期间玩家按暂停，`setTimeout` 仍会在后台照常触发。同理 `L4847`、`L4986`、`L4994` 的自动回放 `setTimeout` 也存在暂停态竞态。
  3. **犯规未闭环罚球机制**：虽记录了团队犯规（`FLS`），但缺少 5 犯满额 Bonus 罚球与投篮犯规（Shooting Foul / 2+1）流程。
  4. **视觉与本地化小瑕疵**：`2K Pro` 追身视角下尽管篮架做了半透明，立柱仍会轻度遮挡弧顶持球人视线；全程仅提供英文界面，且较窄窗口下主菜单容易横向裁切。

---

### 🥉 第 3 名：`NBA_4NeonExtra` — 《NBA 2K APEX》（84.95 / 100）
- **源码文件**：[NBA_agy_4NeonExtra_v1.html](file:///Users/duclaw/Antigravity/NBApk/NBA_4NeonExtra/NBA_agy_4NeonExtra_v1.html)（6,293 行 / 240.9 KB，纯 Canvas 2D 零外部依赖）
- **核心亮点**：
  - **内容体量与本地化最完善**：零外部依赖纯离线运行，内置 **8 支球队**（同步更新 2025/26 赛季湖人 `#77 Luka Dončić` 阵容及传奇队）与 **3 大真·差异化模式**——`5v5 NBA 正赛`、`3v3 极速对决`（21 分净胜 2 分制，`L4750-L4756`）、`60秒三分/扣篮大赛`（连中加分 + 随时切换队内球星，`L4612-L4623` & `L4703-L4719`）；支持一键 **中/英双语实时热切换**（`refreshLanguageUI`，`L5838`）。
  - **唯一实现 8 秒后场违例与锁防辅助**：`updateClocks`（`L5132-L5145`）严格判定 8 秒过半场违例并支持压哨球空中等待（`L5110-L5114`）；防守端按住 `Shift` 触发自动卡位贴防（`defLock`，`L5411-L5423`）；暴扣具备 `55ms` 顿帧（`hitstopTimer`）+ 慢动作镜头缩放（`L4666-L4669`）。
  - **高规格赛后/暂停数据面板**：暂停面板集成全队 8 项技术统计、半场投篮热区图（`drawHalfCourtShotChart`，`L6173`）、MVP 字母评级及右下角实时中文/英文文字解说流。
- **实测表现**：
  - 全程 0 控制台报错、无 `NaN`，走表与十分位读秒顺滑；中英切换、3 视角切换、弧形动态绿区投篮条、体力消耗及挡拆空接均真实可用。
  - 实测中出现明显的“单次出手触发 2–3 条完全相同的盖帽解说刷屏”及“窒息封盖率过高”异常，且窄屏（`<950px`）存在 HUD 重叠。
- **源码级 Bug 与缺陷清单**：
  1. **致命盖帽状态残留 Bug（导致 2–3x 连帽刷屏与数据虚高）**：`performDefenseJump`（`L4569-L4573`）允许在进攻方**刚起跳蓄力尚未出手**（`b.holder.state === 'shoot'`）时调用 `triggerSwatBlock(pl, b.holder)`；但 `triggerSwatBlock`（`L4380-L4405`）只写了 `b.mode = 'loose'`，**彻底漏写了 `b.holder = null`、未清除 `shooter.state = 'idle'` 且未关闭 `shooter.shotMeterActive = false`**！导致下一帧 `updateBall`（`L5467: if (b.holder)`）立刻把球粘回投手手中，紧接着其他补防 AI 或投手松手进入 `launchShotBall -> checkAirBlock`（`L4362`）再次触发第 2、3 次封盖，疯狂刷屏解说并重复累加 `blocker.stats.blk++`！
  2. **团队犯规为假占位功能（Stub）**：HUD 记分牌显眼展示 `F:0`，`beginNextQuarter`（`L5179`）也重置了 `this.fouls = [0, 0]`，但整份 6,293 行源码中没有任何地方递增 `this.fouls`，属于未接通逻辑的占位 UI。
  3. **缺少即时回放系统 & 窄屏 HUD 碰撞**：与其余 4 款不同，本作未实现回放缓冲区；在 `<950px` 视口下，右上角工具按钮会压住顶部记分牌，底部操作提示条会同时遮挡左下角球员卡与右下角解说框。
  4. **偶发边线扎堆**：部分进攻转换回合中 3–4 名无球球员会沿远侧边线排成纵队，空间避让略逊于 `NBA_Orch4NeonExtra`。

---

### 第 4 名：`NBA_4CarbonHigh` — 《NBA COURT KINGS 2K》（84.00 / 100）
- **源码文件**：[NBA_agy_4CarbonHigh_v1.html](file:///Users/duclaw/Antigravity/NBApk/NBA_4CarbonHigh/NBA_agy_4CarbonHigh_v1.html)（5,312 行 / 185.5 KB，Three.js + `EffectComposer` / `UnrealBloomPass` / `Reflector`）
- **核心亮点**：
  - **全组唯一局内 4 套可实时切换的真实战术板**：按 `1–4` 键即时切换 `1 拉开单打 (ISO)` / `2 挡拆顺下 (PNR)` / `3 三分跑位 (MOTION)` / `4 空接内切 (CUT)`（`setTactic`，`L4840`），且 `getOffensiveSpot`（`L4318-L4368`）与防守端挡拆减速阻挡（`L4576-L4579`）均为真实跑位逻辑，并非 UI 摆设。
  - **沉浸感极佳的 TNT 转播视觉与 2K 弧形投篮条**：支持镜面反射枫木地板（倒影清晰）、体积聚光灯光束、动态物理篮网（`DynamicHoopNet`，`L1932`）、场边裁判三分手势（`SidelineReferee`，`L3194`）、球星能力值深度参与公式（`checkIsThreePointer` 精确含底角 6.70m+弧顶 7.24m `L3340-L3349`、库里超远三分距离衰减减半 `L3640`、友框二次弹进 `L3959-L3971`）。
  - **完备的回放、手柄与观战支持**：内置 240 帧 0.45x 环绕即时回放（`P`，`L4767-L4826`）、Xbox/DualSense 手柄直连（`getUserMoveVector` `L4191-L4197` & `pollGamepadActions` `L5222`）、2K 推进视角下自动做屏幕空间 WASD 映射及近端篮架半透明淡出（`L4200-L4208` & `L4900-L4905`）、暂停全队 Box Score 与 `JORDAN PLAYER OF THE GAME` MVP 评选（`populateBoxScoreModal`，`L4979-L5041`），且支持“控主场 / 控客场 / AI 教练观战”三种控制视角。
- **实测表现**：
  - 全程 0 控制台报错、0 网络失败，`1280×800` 下运行流畅无明显掉帧；战术切换、弧形绿区投篮条及“出手时机+干扰百分比+英尺距离”反馈明确，14 秒前场篮板二次进攻与压哨球空中等待均生效。
  - 实测发现顶部 3D 斗型大屏直接穿入转播镜头左上角、开场跳球后高频立刻吹罚出界，且 `ON FIRE!` 横幅会盖住投篮评价弹窗。
- **源码级 Bug 与缺陷清单**：
  1. **跳球传球未更新球权致开场高频出界（高危体验 Bug）**：`updateBallPhysics` 跳球分支（`L3817-L3825`）在中锋争得球后直接将 `ball.state = 'PASS'` 并传给 PG，却**未先设置 `game.possession = c.side`**；由于此时 `ball.state !== 'TIPOFF'`，AI 移动逻辑立刻接管 PG（`L4463`），因球权尚未归属该队，PG 转身跑向防守对位点，错过无追踪修正的 `0.62m` 接球半径（`L3888`），球直接滚过边线触发出界违例（`L4014`）。
  2. **3D 斗型大屏悬挂过低穿入转播视锥**：`buildArenaArchitecture`（`L2380-L2403`）将四面斗型大屏置于 `y = 8.65m`（下沿光环仅 `7.23m`），而默认转播相机（`L4874`）位于 `y = 9.6 * zoomFactor`（约 `8.1–9.6m`）俯视球场，导致巨型斗屏直接切入画面左上/右上角并遮挡 `NBA ON TNT` 与战术板背景。
  3. **UI 模态层与提示弹窗重叠**：触发 `ON FIRE! 🔥`（`showBigSplash`，`L4685`）会盖住 `#shot-feedback`；0.45x 回放期间按 `ESC` 暂停（`togglePauseBoxScore`，`L5052`）未关闭 `game.inReplay` 或隐藏 `#replay-banner`，导致回放条残留在暂停遮罩层下；窄屏（如 `769×686`）下菜单底部开赛按钮会被挤出视口。
  4. **性能控制与规则缺失**：无内置 FPS 监控、无画质档位开关（低配设备无法关闭 `Reflector` 与 `UnrealBloomPass`）；缺少犯规与罚球系统、缺少半场换边及多游戏模式。

---

### 第 5 名：`NBA_Orch4CarbonHigh` — 《NBA APEX 2K》（79.50 / 100）
- **源码文件**：[NBA_agy_Orch4CarbonHigh_v1.html](file:///Users/duclaw/Antigravity/NBApk/NBA_agy_Orch4CarbonHigh/NBA_agy_Orch4CarbonHigh_v1.html)（4,834 行 / 189.5 KB，Three.js + `EffectComposer` / `UnrealBloomPass` / `Reflector` + Web Speech 语音解说）
- **核心亮点**：
  - **WebGL 组最丰富的玩法模式与帧率优化**：提供 **5v5 总决赛争霸赛**、**黑夜巅峰时刻（末节最后 1:30 平局决胜）**、**自由扣篮与三分训练馆（1v0 / 5v0）** 三大模式；提供 `Ultra / High / Performance` 3 档画质且支持暂停菜单局内热切换（`applyGraphicsQuality`，`L4663`），Ultra 档下仍实测稳定 **58–63 FPS**（自带实时 FPS 徽标）。
  - **4x 子步真实 3D 篮筐物理 + Verlet 物理篮网 + 语音解说**：自由态球路采用 4 子步精确 3D 环管篮筐碰撞 + 玻璃篮板 AABB + 仅向下穿筐判分（`updateBallPhysics`，`L3722-L3788`）；内置 Verlet 编织篮网（`createVerletNet`，`L1848`）、360 帧全关节 0.5x 回放（`recordReplayFrame`，`L4139-L4176`）、传球目标头顶动态 `[K] 传 #号 / [E] 空接` 浮标（`L4276-L4296`），且为 **全组唯一集成 `speechSynthesis` 英语广播解说员** 的作品（`L3935`）。
- **实测表现**：
  - 全程 0 控制台报错、0 网络失败，Ultra 极致画质满帧流畅；三大模式、主宰能量条（Takeover）、局内热切画质与 4 种视角均可正常工作。
  - 但实测视觉穿帮与 UI 布局问题极为突出：右侧三分线明显画反成梯形斜线、多名非控球员脚下出现黑色齿轮状圆圈且站立时全员同步高举双臂、中窄屏下底部记分牌直接压住主宰条、`Tab` 统计弹窗既不暂停走表又在右侧裁切列。
- **源码级 Bug 与缺陷清单**：
  1. **右侧三分线 Canvas 弧线方向写反（明显视觉硬伤）**：`createCourtTextures`（`L1616-L1625`）在 `side === 1` 绘制右半场三分线时，先 `lineTo(sx(joinX), sz(-THREE_CORNER_Z))` 到**右上底角切点**，随后 `L1622` 却调用 `cCtx.ellipse(..., Math.PI - ang, Math.PI + ang)`（从**右下角**顺时针扫向右上角！），导致 Canvas 2D 先在底角切点之间拉出一条贯穿油漆区的白色斜对角弦线，再在 `L1624` 拉出第二条斜线回到右下底线，形成错乱的梯形/X 形三分线。应改为 `ellipse(..., Math.PI + ang, Math.PI - ang, true)`。
  2. **非控球员脚底黑圈穿帮 & 防守站桩全员举手**：`createPlayerRig`（`L2488`、`L2504`）创建 `footRing` 与 `takeoverRing` 时设置了 `transparent: true, opacity: 0.0` 却**未设 `depthWrite: false` 或控制 `.visible`**，导致透明圆环仍写入深度缓冲并在反光地板上抠出黑色双圈轮廓；`updatePlayerPhysicsAndAnim`（`L3640-L3646`）只要防守方速度 `<= 0.35`，所有 5 名防守人无论距球远近均瞬间定格在双臂上举的僵硬姿势。
  3. **平局直接判主队获胜（无加时）& 缺失出界判罚**：`finishGame`（`L4334`）直接以 `const homeWin = game.homeScore >= game.awayScore` 结赛，彻底缺失加时赛（OT）分支；`updateBallPhysics`（`L3792-L3799`）把球撞上场外缓冲区当作墙壁弹性反弹，未触发出界吹哨与球权转换。
  4. **HUD 重叠、`Tab` 统计不暂停 & 每帧 DOM 重建性能隐患**：中窄屏下底部记分牌盖住左下角 `#ap-card` 的 `TAKEOVER` 条；按 `Tab` 打开 `LIVE BOX SCORE` 未暂停比赛时钟且主队表格右侧 `FG/3PT` 列溢出裁切；`updateHUD`（`L4277-L4295`）每帧执行 `markersEl.innerHTML = ''` 并 `document.createElement` 重建传球徽标节点，存在不必要的每帧 DOM GC 压力；此外不支持手柄且缺犯规/罚球。

---

### 第 6 名：`NBA_GeminiTask_Neon` — 《NBA 2K CHAMPIONSHIP ARENA》（70.70 / 100）
- **源码文件**：[NBA_GeminiTask_Neon_v1.html](file:///Users/duclaw/Antigravity/NBApk/NBA_GeminiTask_Neon/NBA_GeminiTask_Neon_v1.html)（3,470 行 / 119.2 KB，纯 Canvas 2D 零外部依赖）
- **核心亮点**：
  - **全组唯一真·NBA 全明星 5 点 25 球三分大赛**：`CONTEST_SPOTS`（`L1629-L1635`）精确排布底角/两翼/弧顶 5 个投篮点，每点 5 球且第 5 球为 **2 分花球（Money Ball）**（`L1842`、`L2502`），自动换点计时推进（`advance3PtBall`，`L2562-L2573`），玩法自成一派。
  - **轻量零依赖 + 转播感 LED 大事件联动**：代码体积最小（3,470 行），零报错极速启动；触发超远三分（`DEEP THREE!`）、大帽（`REJECTED!`）、24s 违例时会同步驱动中央大横幅与场边 LED 滚动条联动变色（`showHighlight`，`L1557-L1569`）；弧形绿区投篮条与“时机 + 干扰”双标签直观易懂。
- **实测表现**：
  - 全程 0 报错、无 `NaN`，走表连贯，操作轻快；24 秒违例、三分大赛与关键时刻 45 秒模式均可运行。
  - 但实测画面质感、AI 空间感与系统完整度与前五名拉开明显代差：角色为始终面向镜头的正面 2D 纸片人偶，半场阵地战常见 6–7 名球员扎堆右肘区与油漆区，且暂停菜单空旷无数据统计。
- **源码级 Bug 与缺陷清单**：
  1. **打铁投篮空中每帧随机水平抖动 Bug（经典逻辑错误）**：`updateBall`（`L2428`）在计算飞行中篮球的水平插值终点时写道：`const tx = m.targetHoopX + (m.willMake ? 0 : (Math.random() < 0.5 ? -1.05 : 1.05));`——该 `Math.random()` 被写在**每帧执行**的 `updateBall` 内而非出手时固定，导致所有不进的投篮在空中飞向篮筐时每帧左右 ±1.05ft 剧烈抽搐抖动！
  2. **菜单标注的“呼叫挡拆或空接”为假功能（Stub）**：主菜单与说明写明 `L / F` 为“进攻：呼叫挡拆或空接”，但 `updateUserPlayer`（`L2159-L2165`）实际代码仅是找到 `slot >= 3` 的内线调用普通胸前传球 `passBall(p, big)`，既无任何挡拆跑位掩护，也无高抛空接扣篮。
  3. **半场阵地 AI 严重扎堆 & 平面正面纸片角色**：`getOffensiveSpot`（`L1946-L1964`）未针对持球人位置做动态避让，叠加防守向篮筐收缩 `shade`（`L2052-L2054`），导致半场常有 6–7 人挤作一团；`renderPlayer`（`L2922-L3036`）使用正面平铺 `roundRect` 躯干与圆头绘制角色，无论球员朝向如何都正对镜头，缺乏立体感。
  4. **核心 NBA 规则与常用系统大面积缺失**：无真实跳球（`resetPositionsForPossession` `L1676-L1682` 直接把球塞给控卫）、无出界判罚（`L2471-L2472` 球撞边线反弹回场内）、无压哨球空中等待（`L2277` 归零直接中断半空投篮结束本节）、无犯规/罚球、无即时回放、无手柄支持，且 `ESC` 暂停菜单无 Box Score（仅赛后显示）。

---

## 四、各负责 Agent 下一步完整迭代提示词（Round 2）

> 使用方式：直接复制对应作品的完整提示词区块，连同当前目录的 `*_v1.html` 交给该负责 Agent，要求输出同目录下的 `*_v2.html`（保持单文件 HTML 约束，保留 v1 备份便于跨轮对比）。

### 1. 给 `NBA_OrchOpus55high` 负责 Agent 的 Round 2 迭代提示词

````markdown
你正在迭代单文件 3D NBA 篮球游戏 `NBA_OrchOpus55high/NBA_agy_OrchOpus55High_v1.html`，请基于当前 v1 源码输出升级版 `NBA_OrchOpus55high/NBA_agy_OrchOpus55High_v2.html`（保持纯单文件 HTML 与 19 模块 IIFE 清晰结构，严禁破坏现有 120Hz 固定步长、`TeamAI` 空间跑位、8x 子步 3D 篮筐物理与半场换边机制）。

【Round 1 评测定位】
v1 以 88.10 分位列 Round 1 总榜第 1 名，AI 空间感、120Hz 物理、3D 立体声与模块化架构均属标杆，但在解说状态重置、回放触发门槛、局内数据入口、中档画质反射平衡及玩法丰富度上存在明确扣分点。

【P0 必修复 Bug（带精确位置）】
1. 修复假“关键前场篮板”解说刷屏 Bug：
   - 在 `BALL.setHolder(player)`（`L3491-L3513`）中补全重置 `state.touchedRim = false; state.touchedBackboard = false; state.shooter = null;`；
   - 在 `stepFixed`（`L5730`）中仅当真正完成一次投篮出手且未命中后的首次争抢才判定 `wasShot` 并触发篮板统计与解说；
   - 扩充 `COMMENTARY`（`L6167-L6195`）每类文案至 5+ 条，增加连续去重（避免与上一条文案完全相同）并在条目前附带 `[Q1 01:25]` 时间戳。
2. 放开手动即时回放 `R` 键触发限制：
   - 修改 `REPLAY.start()`（`L6025`）与 `REPLAY.update()`（`L6085`），允许在 `LIVE`、`DEADBALL`、`INBOUND` 任意比赛态按 `R` 随时回看最近 3.5 秒精彩镜头，并在顶部 HUD 快捷键条明确标注 `R回放` 与 `Tab统计`。
3. 局内随时查看 Box Score 技术统计：
   - 复用已有的 `renderBoxscore`（`L6294`），在 `Esc` 暂停菜单增加「技术统计 (Box Score)」按钮，同时绑定 `Tab` 键在局内一键开关实时技术统计（打开时自动暂停时钟，关闭后恢复）。
4. 修复投篮条遮挡头顶铭牌 & 设置 UI 语义化：
   - 调整 `#shot-meter` 屏幕投影偏移，使其稳定显示在持球人右肩外侧，严禁与 `#player-tag` 铭牌（如 `#35 Kevin Burke`）重叠；
   - 将 `#settings-modal` 中的画质/视角卡片改为原生 `<button type="button">` 并支持键盘焦点切换。
5. 优化画质档位阶梯避免一降到底丢反光：
   - 在 `04_renderer.js` 与 `05_court.js` 中为 `MEDIUM` 档配置 `0.5x` 分辨率 `Reflector`（关闭 `SMAAPass` 与高开销 `UnrealBloomPass`），让动态降档优先从 `HIGH` 降至 `MEDIUM`（保留木地板倒影同时稳住 60 FPS），仅在仍低于 45 FPS 时才降到 `LOW`。

【P1 玩法与规则高价值升级】
1. 补齐战术与配合深度：增加玩家持球按 `U` 发起「空中接力 (Alley-Oop)」高抛扣篮，以及按 `E` 呼叫大个子上提「挡拆顺下 (Pick & Roll)」，并与 `TeamAI` 无球跑位协同。
2. 补齐犯规与罚球闭环：为抢断增加合理打手犯规（Reach-in Foul）与投篮犯规判定，记录球队单节犯规数，达 5 犯进入 Bonus 触发双罚球（复用现有投篮条实现真实罚球站位与两罚流程）。
3. 增加比赛模式入口：在主菜单保留「快速比赛」基础上新增「末节关键时刻（Q4 0:45 落后 3 分）」与「自由投篮/扣篮训练馆」，并在赛后统计加入半场投篮热区图（Shot Chart）。

【验收标准】
- 浏览器打开全程 0 Console Error、0 网络报错；
- 连续进行 3 分钟 5v5 对局：无未出手误报篮板、无连续重复解说、`R` 键在 `LIVE` 态可正常触发 0.5x 回放、`Tab` 随时打开 Box Score 并冻结时钟；
- `MEDIUM` 档保留木地板镜面反射且实测稳定 ≥55 FPS；
- 保持单文件 HTML，交付至 `NBA_OrchOpus55high/NBA_agy_OrchOpus55High_v2.html`。
````

### 2. 给 `NBA_Orch4NeonExtra` 负责 Agent 的 Round 2 迭代提示词

````markdown
你正在迭代零外部依赖单文件 Canvas 2D NBA 篮球游戏 `NBA_Orch4NeonExtra/NBA_agy_Orch4NeonExtra_v1.html`，请基于当前 v1 源码输出升级版 `NBA_Orch4NeonExtra/NBA_agy_Orch4NeonExtra_v2.html`（严禁引入外部 CDN 脚本，继续保持 100% 离线可运行与 18 关节体积 3D 骨骼渲染优势）。

【Round 1 评测定位】
v1 以 86.55 分位列总榜第 2 名、零依赖阵营第 1 名，18 关节骨架动画、4-Out-1-In 空间 AI、0.55x 自动回放与真实打手犯规计数广受好评；主要失分点为 `1280×800` 下 Box Score 弹窗溢出、进球后墙上时钟 `setTimeout` 竞态、缺少罚球闭环及仅支持英文 UI。

【P0 必修复 Bug（带精确位置）】
1. 修复 Box Score 弹窗在 `1280×800` 及更小视口下的纵向溢出截断：
   - 为 Box Score 模态框容器添加 `max-height: 90vh; display: flex; flex-direction: column;`，中间表格与半场投篮热区图区域设置 `overflow-y: auto; flex: 1; min-height: 0;`，将底部 `Resume Game / Main Menu` 操作栏固定吸底（`flex-shrink: 0`），确保在 `1280×800` 与 `1024×700` 下热区图完整可见且按钮永不被挤出屏幕；同时修复主菜单在窄屏下的横向裁切。
2. 彻底根除 `setTimeout` 竞态与进球后二次捡球 Bug：
   - 替换 `_recordScore`（`L5014-L5018`）中的 `setTimeout(() => this._triggerInbound(...), 950)`，新增 `this.state = 'scored_delay'` 与基于仿真 `dt` 的计时器 `this.scoredDelayTimer = 0.95`；
   - 在 `_updateBall`（`L4922`）捡球逻辑中严格校验 `if (b.state === 'loose' && !b.scoredThisShot && this.state === 'live')`，杜绝刚进筐的球被篮下球员捡走带球推进；
   - 将 `L4847`、`L4986`、`L4994` 的自动回放触发也改为基于 `dt` 的状态计时器 `pendingReplayTimer`，保证按 `ESC` 暂停时不会在后台意外弹回放。
3. 改善 `2K Pro` 追身视角篮架立柱遮挡：
   - 在 `ArenaRenderer` 绘制近端篮架时，当 `cameraMode === '2k'` 且球处于己方半场/弧顶时，将篮架立柱与斜撑透明度降至 `0.16` 并将篮板玻璃透明度降至 `0.22`，同时校准场边 LED 滚动文字居中对齐。

【P1 玩法、规则与本地化升级】
1. 完善犯规 → Bonus 罚球完整闭环：
   - 在已有 `attemptSteal` 打手犯规（`L4232-L4238`）基础上，新增投篮干扰过近/碰撞时的「投篮犯规（Shooting Foul / And-One 2+1）」判定；
   - 当单节球队犯规 `homeFouls / awayFouls >= 5` 进入 `BONUS` 或发生投篮犯规时，进入真实 `freethrow` 状态：双方内线自动站上罚球线两侧卡位，罚球手用现有弧形投篮条执行 1 罚/2 罚/3 罚，最后一罚不进直接进入真实物理篮板争抢。
2. 增加中/英双语一键切换（`中文 / EN`）：
   - 在主菜单和局内顶部栏加入语言切换按钮，完整翻译菜单、HUD、战术播报、犯规提示与 Box Score 表头，默认根据浏览器语言自动选择。
3. 增加 8 秒后场违例与半场换边：
   - 补全 NBA 8 秒过半场倒计时与 Q3/Q4 进攻方向互换，并优化 `step`（`L4264`）与回放帧记录的内存复用。

【验收标准】
- 100% 离线零外部依赖，0 Console Error；
- 在 `1280×800` 与 `900×700` 分辨率下打开 `ESC` Box Score 弹窗，热区图与 `Resume / Main Menu` 按钮均完整可点击；
- 进球后不会出现球员捡起进筐球再被瞬移拉回发球的现象；暂停期间无后台 `setTimeout` 误触回放或发球；
- 完整验证至少一次 Bonus/投篮罚球流程与中/英实时切换。
````

### 3. 给 `NBA_4NeonExtra` 负责 Agent 的 Round 2 迭代提示词

````markdown
你正在迭代零外部依赖单文件 Canvas 2D NBA 篮球游戏 `NBA_4NeonExtra/NBA_agy_4NeonExtra_v1.html`，请基于当前 v1 源码输出升级版 `NBA_4NeonExtra/NBA_agy_4NeonExtra_v2.html`（严禁引入外部依赖，保留 8 队最新阵容、3 大模式、中英双语切换、8 秒后场违例与热区图 MVP 评级等核心优势）。

【Round 1 评测定位】
v1 以 84.95 分位列总榜第 3 名，内容体量、玩法模式和双语转播体验全组领先；核心失分源于 `triggerSwatBlock` 状态未清理导致的 2–3 次重复盖帽刷屏 Bug、团队犯规 `F:0` 为假占位、缺少即时回放以及 `<950px` 视口下 HUD 重叠。

【P0 必修复 Bug（带精确位置）】
1. 根除致命“连帽 2–3 次 + 解说重复刷屏 + 封盖率畸高”Bug：
   - 在 `triggerSwatBlock(blocker, shooter)`（`L4380-L4405`）开头立即加入：
     `b.holder = null; b.shooter = null; shooter.state = 'idle'; shooter.shotMeterActive = false; shooter.shotHold = 0; shooter.pickupCooldown = 0.45;`
   - 在 `performDefenseJump`（`L4564-L4574`）增加单次出手防重锁（如 `b.blockedThisShot`），禁止对已扇飞或刚起手尚未离手超过 0.12s 的投篮无限连判封盖，并将 AI 防守起跳封盖率与 `checkAirBlock`（`L4372`）有效判定半径从 `3.6ft` 收紧至更真实的 `2.6ft`（且需结合 `d.def` 概率判定，而非 100% 必帽）。
2. 修复窄屏（`<950px`）HUD 严重遮挡：
   - 对顶部记分牌、右上工具栏、底部居中按键提示条、左下角球员卡和右下角 Play-by-Play 面板加入响应式 `@media (max-width: 1100px)` 缩放与折叠规则（如窄屏下自动折叠底部按键条为可展开按钮，右上工具栏改纯图标紧凑排列，杜绝任何元素互相覆盖）。
3. 接通记分牌已展示的团队犯规（`F:0`）真实逻辑：
   - 在 `performSteal`（`L4576-L4608`）与强身体接触封盖中接入真实打手/投篮犯规概率判定，真实累加 `this.fouls[teamIdx]++` 并触发哨声、14 秒重置及单节满 5 犯 Bonus 罚球流程，彻底消除“假占位 UI”。

【P1 体验与系统升级】
1. 新增 0.5x 慢动作即时回放系统（ReplayBuffer）：
   - 引入 240 帧环形缓冲区记录球与全员位置/动作姿态，支持按 `R` 随时触发 0.5x 慢动作特写回放，并在隔人暴扣、压哨绝杀与惊天大帽后自动播放精彩回放（支持按键跳过）。
2. 优化无球 AI 边线纵队扎堆现象：
   - 检查 `updateAIPlayer`（`L4836-L4855`）中的无球站位与避让逻辑，当有队友已在同一侧边线 7ft 内时，另一人自动向弱侧底角或弧顶反跑拉空，避免出现 3–4 人沿边线排队的现象。
3. 强化 Play-by-Play 解说防重与节奏：
   - 为 `addComm` 增加 1.2 秒同类事件节流（throttle）与文案随机防重复，并在 3v3 模式与 5v5 模式中增加半场换边逻辑。

【验收标准】
- 100% 离线零外部依赖，0 Console Error；
- 实测 10 次以上防守封盖：每次出手最多触发 1 次 `BLOCKED!`，绝不再出现连发 2–3 条相同封盖解说或球粘回投手手中；
- 在 `850×700` 与 `1280×800` 两个视口下 HUD 零重叠；
- `F:0` 团队犯规可真实递增并触发罚球，`R` 键回放运行流畅。
````

### 4. 给 `NBA_4CarbonHigh` 负责 Agent 的 Round 2 迭代提示词

````markdown
你正在迭代 Three.js 全 3D 单文件 NBA 篮球游戏 `NBA_4CarbonHigh/NBA_agy_4CarbonHigh_v1.html`，请基于当前 v1 源码输出升级版 `NBA_4CarbonHigh/NBA_agy_4CarbonHigh_v2.html`（保持单文件 HTML 约束，完整保留 1–4 键 4 套真实实时战术板、镜面反射枫木地板、2K 弧形投篮条、手柄支持、0.45x 回放及 TNT 转播风格）。

【Round 1 评测定位】
v1 以 84.00 分位列总榜第 4 名，战术板可玩性与 TNT 广播质感非常出色；主要扣分点集中在跳球后高频出界 Bug、3D 斗型大屏悬挂过低遮挡镜头左上角、回放与弹窗层叠冲突，以及缺少画质降档与犯规/多模式系统。

【P0 必修复 Bug（带精确位置）】
1. 彻底修复开场跳球传球高频直接出界 Bug：
   - 在 `updateBallPhysics` 跳球分支（`L3817-L3825`）中锋拨球给 PG 瞬间，**立即先执行 `game.possession = c.side; syncPossessionHUD();`**，并让接收者 `pg` 在 `ball.state === 'PASS' && ball.passTo === p` 时优先迎球接应而非跑去防人；
   - 在 `PASS` 接球分支（`L3888`）中将接球半径由 `0.62m` 适当放宽至 `0.95m`，并对传球加入轻度追踪修正（防止移动中漏接），同时保证发球/跳球传球不会因微小误差直接冲出边线（`L3909`）。
2. 修复 3D 斗型大屏穿入转播视角左上角 HUD 区域：
   - 修改 `buildArenaArchitecture`（`L2380`）中的 `jumboGroup.position.set(0, 8.65, 0)`，将悬挂高度提升至 `y = 13.2`（配合加长悬吊钢索 `L2408`），确保在默认转播相机（`L4874`, `y = 9.6`）下完全不侵入左上角 `NBA ON TNT` 与 `实时战术板` 视野，仅在仰角/2K推进/回放视角宏伟入镜。
3. 修复 UI 层级冲突与窄屏菜单裁切：
   - 调整 `#big-splash`（`ON FIRE! 🔥`、`showBigSplash`, `L4685`）与 `#shot-feedback`（`L4671`）的纵向布局分区（投篮反馈放屏幕偏右上/投手旁，大事件横幅居中偏上），彻底杜绝重叠遮挡；
   - 在 `togglePauseBoxScore`（`L5052-L5062`）打开暂停/Box Score 面板时，若 `game.inReplay` 为真则先退出回放并隐藏 `#replay-banner`，防止回放条残留在暂停遮罩下方；
   - 为开赛主菜单容器增加 `max-height: 94vh; overflow-y: auto;` 与自适应间距，确保在 `769×686` 窄屏下底部“开始跳球”按钮始终完整可见。
4. 补齐 FPS 监控与画质分级开关：
   - 在顶部工具栏及暂停面板新增实时 FPS 显示与 3 档画质开关（Ultra 反射+泛光 / High 半分辨反射 / Perf 关闭 Reflector 与 Bloom），保障集显设备也能稳定 60 FPS。

【P1 玩法、物理与规则升级】
1. 升级投篮篮筐物理质感：在 `updateBallPhysics`（`L3950-L3986`）中引入 4 子步真实 3D 篮筐环管与篮板碰撞（保留绿光空心手感和友框弹进机制），让打铁弹框与打板进球更具真实物理反馈。
2. 补齐犯规/罚球与半场换边：在 `handleSkillOrSteal`（`L4297-L4314`）及强干扰投篮中加入打手/投篮犯规判罚、团队犯规统计与 Bonus 罚球流程；在 Q3/Q4 交换主客队进攻篮筐。
3. 拓展比赛模式与数据深度：新增「关键时刻决胜（Q4 1:00 平局）」与「三分/扣篮自由训练」模式，并在 Box Score 弹窗内新增半场投篮热区图（Shot Chart）。

【验收标准】
- 浏览器运行 0 Console Error、0 网络报错；
- 连续执行 5 次开场跳球，0 次因跳球传球漏接直接出界；
- 默认转播机位下左上角 TNT 标志与战术板背景干净无 3D 斗屏穿模；
- `ON FIRE!` 与投篮评价互不遮挡，回放态按 `ESC` 不会残留回放控制条。
````

### 5. 给 `NBA_Orch4CarbonHigh` 负责 Agent 的 Round 2 迭代提示词

````markdown
你正在迭代 Three.js 全 3D 单文件 NBA 篮球游戏 `NBA_Orch4CarbonHigh/NBA_agy_Orch4CarbonHigh_v1.html`，请基于当前 v1 源码输出升级版 `NBA_Orch4CarbonHigh/NBA_agy_Orch4CarbonHigh_v2.html`（保持单文件 HTML 约束，保留 5v5/末节决胜/训练馆 3 模式、4x 子步真实篮筐碰撞、Verlet 物理篮网、Ultra 档 60 FPS 性能表现与 Web Speech 语音解说）。

【Round 1 评测定位】
v1 以 79.50 分位列第 5 名，底层物理与性能（58–63 FPS Ultra）扎实、模式齐全，但因右侧三分线画反、脚底黑圈深度穿帮、全员防守举手僵直、窄屏 HUD 重叠、无加时/无出界判罚等肉眼可见的细节硬伤严重拖累观感与体验。

【P0 必修复 Bug（带精确位置）】
1. 立即修复右侧三分线画反成梯形/斜线的几何 Bug：
   - 定位 `createCourtTextures`（`L1616-L1625`），当 `side === 1` 时，`L1618` 刚画到右上角切点 `(joinX, -THREE_CORNER_Z)`，而 `L1622` 误写为 `cCtx.ellipse(sx(rimX), sz(0), sw(THREE_PT_R), sh(THREE_PT_R), 0, Math.PI - ang, Math.PI + ang)` 导致起终点颠倒并在油漆区拉出两条对角白线；
   - 将 `L1622` 修正为 `cCtx.ellipse(sx(rimX), sz(0), sw(THREE_PT_R), sh(THREE_PT_R), 0, Math.PI + ang, Math.PI - ang, true);`（逆时针从右上切点平滑绕弧顶连至右下切点），确保左右半场三分线完全对称标准！
2. 彻底消除非控球员脚底黑色圆圈穿帮 & 防守站桩全员高举双臂：
   - 在 `createPlayerRig`（`L2488`、`L2497`、`L2504`）为 `footRing`、`aimChevron`、`takeoverRing` 的材质全部加上 `depthWrite: false`，并在 `updatePlayerPhysicsAndAnim`（`L3679-L3686`）同时切换 `.visible = isCtrl` / `.visible = (p.takeoverTimer > 0)`，杜绝透明网格抠穿地板 `Reflector` 留下黑色双圈；
   - 修改 `updatePlayerPhysicsAndAnim`（`L3640-L3647`）：仅当防守球员正在**贴防持球人**（距持球人 `< 2.2m`）时才进入低重心张臂防守姿态，其余弱侧/远端防守人使用自然的观察站姿（手臂微屈于体侧），消除“全场 5 人集体举手投降”的僵直感。
3. 补齐加时赛（OT）与出界违例判罚：
   - 修复 `finishGame`（`L4334`）平局直接判主队胜的规则错误：在第四节时间归零（含压哨球落地）且 `game.homeScore === game.awayScore` 时自动进入 `OT`（60 秒加时跳球），直至分出胜负；
   - 修改 `updateBallPhysics`（`L3792-L3799`）：当活球飞越真实球场边线/底线（`|x| > HALF_L + 0.1` 或 `|z| > HALF_W + 0.1` 且 `y < 3.5`）时吹响裁判哨、播报 `OUT OF BOUNDS` 并触发对方界外发球，而非撞隐形墙弹回场内。
4. 修复 HUD 重叠、`Tab` 统计不暂停与每帧 DOM 重建：
   - 重构底部 HUD 响应式布局：将左下角球员卡与底部居中记分牌做弹性安全间距与 `@media (max-width: 1180px)` 紧凑排版，默认将右侧 `操作指南 CONTROLS` 设为折叠状态（点击「按键」再展开），主界面底部 `TIP-OFF` 按钮预留底部安全边距；
   - 按 `Tab` 打开 `LIVE BOX SCORE` 时同步暂停时钟与仿真，并给表格外层增加 `max-width: 94vw; overflow-x: auto;` 防止右侧主队 `FG/3PT` 列被裁切；
   - 优化 `updateHUD`（`L4276-L4296`）：复用单一固定 DOM 节点更新传球提示徽标的 `transform` 与 `textContent`，删除每帧 `markersEl.innerHTML = ''` 和 `createElement`。

【P1 体验与系统升级】
1. 接入 Gamepad 手柄支持，并完善真实犯规（打手/投篮犯规）与 Bonus 罚球闭环。
2. 补齐半场换边与暂停/赛后半场投篮热区图（Shot Chart），提升数据可读性。
3. 优化 AI 进攻战术多样性，增加挡拆顺下后 AI 自动给顺下内线喂球或弱侧底角分球的决策权重。

【验收标准】
- 左右两侧三分线呈完全对称的标准 NBA 圆弧 + 底角直线，无任何多余白线；
- 非操控球员脚下干净无黑圈，弱侧防守人动作自然不僵直；
- 769px / 1280px 视口下 HUD 零重叠，按 `Tab` 统计时时钟冻结且表格无裁切；
- 球出边线正常吹罚出界，末节平局正常进入加时赛，Ultra 档继续保持 ≥55 FPS。
````

### 6. 给 `NBA_GeminiTask_Neon` 负责 Agent 的 Round 2 迭代提示词

````markdown
你正在迭代零外部依赖单文件 Canvas 2D NBA 篮球游戏 `NBA_GeminiTask_Neon/NBA_GeminiTask_Neon_v1.html`，请基于当前 v1 源码输出全面脱胎换骨的升级版 `NBA_GeminiTask_Neon/NBA_GeminiTask_Neon_v2.html`（严禁引入外部依赖，完整保留广受好评的 5 点 25 球花球三分大赛与 LED 大事件联动，并将 5v5 核心品质追平第一梯队）。

【Round 1 评测定位】
v1 以 70.70 分位列第 6 名，代码轻巧、零报错启动且拥有全组独一份的标准 5 点 25 球花球三分大赛；但在投篮飞行物理 Bug、假挡拆/空接按钮、角色平面纸片感、半场 AI 扎堆以及核心 NBA 规则/局内统计缺失上与前五名存在明显代差。

【P0 必修复 Bug（带精确位置）】
1. 立即修复打铁投篮空中每帧左右抽搐抖动 Bug：
   - 定位 `updateBall`（`L2428`）：`const tx = m.targetHoopX + (m.willMake ? 0 : (Math.random() < 0.5 ? -1.05 : 1.05));` 将不进球的落点偏移量 `missOffsetX / missOffsetZ` 移至 `releaseShot`（`L1830-L1843`）构建 `ball.shotMeta` 时一次性计算并固定；
   - 进一步升级为真实重力抛物线 + 篮筐环管碰撞与篮板反弹计算，彻底告别纯静态 Bézier 曲线，让打铁弹框与篮板落点自然可预测。
2. 将“假挡拆/空接”按钮（`L / F`）改造为真实战术机制：
   - 替换 `updateUserPlayer`（`L2159-L2165`）中仅做普通胸前传球的占位实现：
     - 当己方有内线切入篮下 `< 15ft` 时，按 `L / F` 抛出真实高弧线 **空中接力（Alley-Oop）**，切入队友腾空接球暴扣触发慢动作与震屏；
     - 否则召唤大前锋/中锋上提至持球人侧翼设立 **真实挡拆掩护（Pick & Roll）**（带身体减速碰撞），掩护 2 秒后顺下冲击篮筐。
3. 解决半场阵地 6–7 人扎堆右肘区的问题：
   - 重写 `getOffensiveSpot`（`L1946-L1964`）与 `updateAIPlayer`（`L2031-L2065`）：当持球人靠近某无球队友 `< 8ft` 时，该队友自动触发弱侧拉空换位或底线反跑空切；防守 AI 区分“对球紧逼”与“弱侧适度协防”，增加全员柔和排斥力，杜绝半场扎堆。
4. 补齐缺失的基础 NBA 规则与局内 Box Score：
   - 替换 `resetPositionsForPossession`（`L1676-L1682`）的直接发球，在比赛/加时开场实现真实中圈 **跳球（Tip-off）**；
   - 修改 `updateBall`（`L2471-L2472`）的隐形墙反弹，改为真实 **出界吹哨与边线/底线发球**；
   - 修改 `stepSimulation`（`L2277`），当节末时间归零但 `ball.state === 'shot'` 时等待压哨球落地再判定是否绝杀/结束本节；
   - 在 `ESC` 暂停菜单中集成实时 **Box Score 全队技术统计表 + 半场投篮热区图**（复用赛后统计与 `game.shotHistory`）。

【P1 视觉表现与系统跨越式升级】
1. 角色渲染由“2D 正面纸片”升级为“3D 透视多关节立体球员”：
   - 改造 `renderPlayer`（`L2922-L3036`），引入基于 `p.facing` 朝向的肩宽透视投影、分节大小腿屈膝跑步步态、投篮压腕随球、贴防张臂及球衣正反面号码绘制，并增加木地板高光反射层。
2. 新增 0.5x 慢动作即时回放（`R` 键，180 帧环形缓冲）、真实犯规与 Bonus 罚球流程，以及 Gamepad 手柄输入支持。

【验收标准】
- 100% 离线零外部依赖，0 Console Error；
- 打铁投篮飞行轨迹平滑无任何水平抖动；
- `L / F` 可稳定实测触发真实挡拆掩护与空中接力暴扣；
- 半场阵地 5 名进攻球员明显分散在弧顶、两翼、底角与篮下，无 6–7 人挤堆；
- 真实跳球、出界、压哨球等待、`ESC` 局内 Box Score 与 5 点 25 球三分大赛全部正常运行。
````

---

## 五、Round 1 阵营洞察与 Round 2 迭代优先级总览

### 1. 两大技术阵营的核心对比发现
- **WebGL 3D 阵营（`OrchOpus55high` / `4CarbonHigh` / `Orch4CarbonHigh`）**：空间临场感、实时镜面地板与动态物理篮网天然占优，且 `OrchOpus55high` 与 `Orch4CarbonHigh` 均实现了多子步 3D 环管篮筐物理；但普遍存在 **CDN 离线依赖风险**、**后期管线（Reflector + Bloom + SMAA）导致中低端帧率波动**，以及 **3D 相机视锥穿模 / 深度缓冲穿帮** 等三维工程特有坑点。
- **零依赖 Canvas 2D 阵营（`Orch4NeonExtra` / `4NeonExtra` / `GeminiTask_Neon`）**：100% 离线即开即玩、首屏加载瞬时完成、帧率几乎不受 GPU 后期限制；其中 `Orch4NeonExtra` 证明了纯 Canvas 2D 也能做出极具 2K 质感的 18 关节立体骨骼动画，且该阵营整体在 **多模式（3v3 / 关键球 / 三分大赛）、双语 UI、投篮热区图与犯规/8 秒规则** 上完成度更高。

### 2. 共性短板（Round 2 全员突破方向）
1. **犯规与罚球闭环几乎全员缺席**：6 款中仅 `Orch4NeonExtra` 真正实装了打手犯规计数，其余 5 款要么完全没有、要么仅做 UI 占位；**6 款全部缺失真实罚球站位与 Bonus 罚球机制**，是 Round 2 拉开模拟真实度差距的最大机会点。
2. **替补轮换与暂停战术**：虽然部分作品源码包含 `bench` 关键词或体力系统，但全部 6 款均停留在“每队 5 名首发打满全场”，Round 2 可逐步引入 3 人替补席与暂停换人。
3. **响应式 HUD 健壮性**：除 `OrchOpus55high` 外，其余多款在 `769px–1100px` 视口下均出现记分牌、统计弹窗或操作提示栏重叠/溢出，亟需建立统一的安全边距与窄屏折叠规范。

### 3. Round 2 冲榜优先级建议
- **冲刺 92+ 分标杆（`NBA_OrchOpus55high`、`NBA_Orch4NeonExtra`）**：修清 P0 状态机细节 Bug（假篮板 / `setTimeout` 竞态 / 弹窗溢出），补全「犯规→罚球」闭环与局内完整数据/战术交互。
- **补齐短板强势逆袭（`NBA_4NeonExtra`、`NBA_4CarbonHigh`）**：先止血最显眼的实测硬伤（连帽刷屏 / 跳球出界与斗屏遮挡），再补上即时回放或画质档位与多模式。
- **重塑底盘迎头赶上（`NBA_Orch4CarbonHigh`、`NBA_GeminiTask_Neon`）**：优先修复肉眼穿帮与逻辑硬伤（三分线画反、脚底黑圈、无加时 / 失球抖动、假挡拆、2D 纸片角色与扎堆 AI），Round 2 有望实现 10 分以上的跃升。




