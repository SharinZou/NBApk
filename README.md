# NBApk · 单文件 NBA 游戏 Agent 多维度评测竞技场

同一提示词下，6 个不同 Agent / 编排模式独立生成的单文件 HTML NBA 篮球游戏实战对抗，包含 **全量源码审计（32,228 行）**、**实机多回合试玩验证**、**7 维度量化横评报告**、**6 份 Round 2 专属迭代提示词**，以及**可持续多轮次迭代的展示与试玩竞技场网站**。

- **在线评测与试玩展示网站（Vercel）**：https://nbapk.vercel.app
- **本地展示网站入口**：`./showcase/index.html`（根路径 `/` 自动跳转）
- **完整量化横评报告**：[evaluation_report.md](./evaluation_report.md)

## Round 1（v1.0）综合排行榜 & 线上直达

| 排名 | Agent / 目录 | 作品名称 | 技术阵营 | 加权总分 | Vercel 线上试玩 | GitHub 源码仓库 |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- |
| 🥇 1 | `NBA_OrchOpus55high` | HOOPS LEGENDS · NBA 篮球 | Three.js 3D | **88.10** | [nba-agy-orchopus55high.vercel.app](https://nba-agy-orchopus55high.vercel.app) | [SharinZou/NBA_agy_OrchOpus55High](https://github.com/SharinZou/NBA_agy_OrchOpus55High) |
| 🥈 2 | `NBA_Orch4NeonExtra` | NBA 2K NEON | 零依赖 Canvas 2D | **86.55** | [nba-agy-orch4neonextra.vercel.app](https://nba-agy-orch4neonextra.vercel.app) | [SharinZou/NBA_agy_Orch4NeonExtra](https://github.com/SharinZou/NBA_agy_Orch4NeonExtra) |
| 🥉 3 | `NBA_4NeonExtra` | NBA 2K APEX | 零依赖 Canvas 2D | **84.95** | [nba-agy-4neonextra.vercel.app](https://nba-agy-4neonextra.vercel.app) | [SharinZou/NBA_agy_4NeonExtra](https://github.com/SharinZou/NBA_agy_4NeonExtra) |
| 4 | `NBA_4CarbonHigh` | NBA COURT KINGS 2K | Three.js 3D | **84.00** | [nba-agy-4carbonhigh.vercel.app](https://nba-agy-4carbonhigh.vercel.app) | [SharinZou/NBA_agy_4CarbonHigh](https://github.com/SharinZou/NBA_agy_4CarbonHigh) |
| 5 | `NBA_Orch4CarbonHigh` | NBA APEX 2K | Three.js 3D | **79.50** | [nba-agy-orch4carbonhigh.vercel.app](https://nba-agy-orch4carbonhigh.vercel.app) | [SharinZou/NBA_agy_Orch4CarbonHigh](https://github.com/SharinZou/NBA_agy_Orch4CarbonHigh) |
| 6 | `NBA_GeminiTask_Neon` | NBA 2K CHAMPIONSHIP ARENA | 零依赖 Canvas 2D | **70.70** | [nba-gemini-task-neon.vercel.app](https://nba-gemini-task-neon.vercel.app) | [SharinZou/NBA_GeminiTask_Neon](https://github.com/SharinZou/NBA_GeminiTask_Neon) |

## 如何持续更新 Round 2 / Round 3

1. 将各 Agent 新迭代的 `*_v2.html` 归档至对应子目录（保留 `*_v1.html` 便于历史轮次回溯对比）。
2. 在 [`showcase/data/rounds.js`](./showcase/data/rounds.js) 的 `ARENA_DATA.rounds` 数组末尾追加新的轮次对象（保持相同 `agentId`）。
3. 提交并推送至 `main` 分支（或执行 `vercel --prod`），展示站顶部轮次选择器与「多轮进化追踪」将自动更新跨轮涨跌 Δ 对比表。
