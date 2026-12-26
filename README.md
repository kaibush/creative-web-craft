# creative-web-craft

一套面向 **Antigravity、Claude Code、Codex CLI** 的通用前端创意设计 Skill（遵循开放的 `SKILL.md` Agent Skills 规范，渐进式加载）。

先按你的要求和项目现状确定页面目标，再从真实内容出发处理构图、排版、配色和交互。参考库只在需要时查阅，默认不抽签、不指定风格，也不要求添加特效。验收时先对照原始需求和参考图，再检查桌面与移动端的实际效果。

## 目录结构

```text
creative-web-craft/
├── SKILL.md                           # 需求优先级、设计范围与页面验收
├── references/
│   ├── aesthetic-directions.md        # 7 套美学方向（含纯白圆润策展市场） + 配色思路 + 首屏构图/文案语气/整页骨架 + 中英混排
│   ├── motion-vocabulary.md           # 缓动物理区间 + 入场/滚动/微交互/转场 + 技术栈与性能预算
│   ├── effect-patterns.md             # 7 大交互与渲染效果模式（抖动/ASCII/材质/光边/画廊/场等）
│   ├── combo-axes.json                # 14 条独立设计轴（新增几何圆角/立体度轴 + 16 种空间范式 + 色彩策略/色温平衡）
│   ├── signature-catalog.md           # 交互模式目录：菜单/文字/开场/滚动/转场/画廊/光标/物理玩具 + 实现注意事项
│   ├── creative-paradigms.md          # 兼顾审美与创意：15 套非竖排空间范式（硬件/桌面OS/画布/物理/画轴/纵排/双栏/横展/3D/翻书/命令板/矩阵/星图/动态海报/灯箱）
│   ├── creative-craft-recipes.md      # 纯机制渲染与交互配方（SVG光学滤镜/WebGL与3D展台/2D物理/Web Audio微音效/可玩微玩具+灵感素材图谱）
│   ├── media-and-assets.md            # 真实影像 vs 程序化图形 vs SVG 决策、生图与调色策略
│   ├── engineering-craft.md           # 现代 CSS 原语 + 真交互状态机 + 存量项目/业务 UI + 可视化与无障碍
│   └── anti-slop-checklist.md         # 需求核对与视觉审校清单 + 新灵感蒸馏模板
├── scripts/
│   ├── verify-page.mjs                # 零依赖 Chrome CDP 多视口截图与 DOM/对比度/溢出/动效自检脚本
│   └── roll-direction.mjs             # 仅在明确要求随机探索时抽取候选（支持 --tags/--pin/--light/--dark/--radius/--seed/--avoid/--json）
├── install.sh                         # 一键安装 / 软链接 / 卸载脚本
└── update.sh                          # 安全 fast-forward 更新脚本
```

颜色验收时，将作品图片与界面分开看。`verify-page.mjs` 的 `report.json` 分别记录声明的 `fingerprint.accentToken` 和桌面、移动端的 `fingerprint.controlColors`、`mobile.controlColors`。后两项按文字色和背景色组合抽样，透明背景、渐变、图片和子元素仍需结合截图判断。

## 安装方式

### 方式 A：Git 克隆 + 一键软链接（推荐，一次安装三端共用）

```bash
git clone https://github.com/kaibush/creative-web-craft.git
cd creative-web-craft
chmod +x install.sh update.sh
./install.sh
```

默认会软链接到以下全局目录：
- **Codex CLI**: `~/.agents/skills/creative-web-craft`
- **Claude Code**: `~/.claude/skills/creative-web-craft`
- **Antigravity**: `~/.gemini/config/skills/creative-web-craft`

常用参数：
```bash
./install.sh --only claude             # 只装给 Claude Code（codex / antigravity / all）
./install.sh --project /path/to/repo   # 装到某个项目目录内
./install.sh --copy                    # 复制文件而不是软链接
./install.sh --uninstall               # 移除由本脚本创建的软链接
```

### 方式 B：通过 `npx skills` 安装与更新

推到 GitHub 后，也可以直接用开放生态 CLI 安装：
```bash
npx skills add kaibush/creative-web-craft --global
```

后续更新：
```bash
npx skills check
npx skills update
```

## 更新升级

使用方式 A（Git + 软链接）时，只需在仓库目录下运行：

```bash
./update.sh
```

因为三个工具通过软链接共享同一份源文件，拉取一次即可三端同时生效。
- **Claude Code**：当前会话中执行 `/reload-skills` 刷新。
- **Codex CLI**：执行 `/skills` 检查已加载技能。

## 使用示例

- **新建页面**：“做一个摄影作品集首页。” 根据作品和浏览方式决定布局，不预设明暗或动效。
- **还原参考图**：“按截图还原，文案换成我给的中文。” 对齐同一视口下的布局、比例、颜色和裁切，检查中文换行。
- **部分借鉴**：“只参考图里的配色，保留现有布局。” 只借用指定部分。
- **局部优化**：“表格再精致点，首屏还是要能看到十行。” 优化对齐和可读性，检查实际可见行数。
- **重新设计**：“首页彻底重做，保留登录和筛选逻辑。” 可以更换布局和视觉语言，验证原有操作。
- **随机探索**：“随机给我三个方向，限定深色。” 仅此类请求使用抽签工具；候选可以部分采用或全部舍弃。
- **沉淀灵感**：“把这个交互提炼成通用模式追加到参考库。” 只有明确要求时才更新 Skill 本身。

## 许可证

[MIT](./LICENSE)
