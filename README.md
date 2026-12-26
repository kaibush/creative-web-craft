# creative-web-craft

一套面向 **Antigravity、Claude Code、Codex CLI** 的通用前端创意设计 Skill（遵循开放的 `SKILL.md` Agent Skills 规范，渐进式加载）。

目标很简单：让 AI 写出的页面摆脱“渐变紫 / 黑客绿 / 泛滥橘黄 + 三栏圆角卡片 + 乱弹动画”的模板味，建立**作者感、克制的中性配色体系、排版张力、材质细节、物理动效和 60fps 性能意识**。

## 目录结构

```text
creative-web-craft/
├── SKILL.md                           # 核心 5 步工作流、去锚定护栏与触发描述
├── references/
│   ├── aesthetic-directions.md        # 7 套美学方向（含纯白圆润策展市场） + 色彩推导矩阵 + 首屏构图/文案语气/整页骨架 + 中英混排
│   ├── motion-vocabulary.md           # 缓动物理区间 + 入场/滚动/微交互/转场 + 技术栈与性能预算
│   ├── effect-patterns.md             # 7 大交互与渲染效果模式（抖动/ASCII/材质/光边/画廊/场等）
│   ├── combo-axes.json                # 14 条独立设计轴（新增几何圆角/立体度轴 + 16 种空间范式 + 色彩策略/色温平衡）
│   ├── signature-catalog.md           # 获奖级模式目录：菜单/文字/开场/滚动/转场/画廊/光标/物理玩具 + 题材匹配 + 实现契约
│   ├── creative-paradigms.md          # 兼顾审美与创意：15 套非竖排空间范式（硬件/桌面OS/画布/物理/画轴/纵排/双栏/横展/3D/翻书/命令板/矩阵/星图/动态海报/灯箱）
│   ├── creative-craft-recipes.md      # 纯机制渲染与交互配方（SVG光学滤镜/WebGL与3D展台/2D物理/Web Audio微音效/可玩微玩具+灵感素材图谱）
│   ├── media-and-assets.md            # 真实影像 vs 程序化图形 vs SVG 决策、生图与调色策略
│   ├── engineering-craft.md           # 现代 CSS 原语 + 真交互状态机 + 存量项目/业务 UI + 可视化与无障碍
│   └── anti-slop-checklist.md         # 去模板味/去锚定审校清单 + 新灵感蒸馏模板
├── scripts/
│   ├── verify-page.mjs                # 零依赖 Chrome CDP 多视口截图与 DOM/对比度/溢出/动效自检脚本
│   └── roll-direction.mjs             # 按一句话题材抽取设计方向候选（支持 --tags/--pin/--light/--radius/--seed/--avoid/--json）
├── install.sh                         # 一键安装 / 软链接 / 卸载脚本
└── update.sh                          # 安全 fast-forward 更新脚本
```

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

## 使用示例（支持“许愿式”一句话开干）

不用懂设计术语，直接丢一句话，skill 会自动帮你定美学方向、字体配对、材质细节和记忆点交互，并在完成后给你几个“微调旋钮”词方便继续改：

- **新建页面（最简许愿）**：
  > 用 `creative-web-craft` 帮我做一个个人作品集首页
- **不满意直接说人话微调**：
  > 再高级点 / 再炫酷点 / 别太花哨 / 更好玩有温度一点 / 换个完全不同的风格
- **改造已有页面**：
  > 按 `creative-web-craft` 帮我重构这个页面，去掉模板味
- **持续沉淀新灵感**：
  > 分析这个网页/截图（贴链接或图片），按 `creative-web-craft` 蒸馏成通用模式追加到 `references/`

## 许可证

[MIT](./LICENSE)
