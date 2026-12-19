# creative-web-craft

一套面向 **Antigravity、Claude Code、Codex CLI** 的通用前端创意设计 Skill（遵循开放的 `SKILL.md` Agent Skills 规范，渐进式加载）。

目标很简单：让 AI 写出的页面摆脱“紫蓝渐变 + 三栏圆角卡片 + 乱弹动画”的模板味，建立**作者感、排版张力、材质细节、克制动效和 60fps 性能意识**。

## 目录结构

```text
creative-web-craft/
├── SKILL.md                           # 核心 5 步工作流与触发描述
├── references/
│   ├── aesthetic-directions.md        # 6 套美学方向 + 构图模式 + 中英混排 + Token 蓝图
│   ├── motion-vocabulary.md           # 缓动家族 + 滚动/微交互/转场 + 技术栈与性能预算
│   ├── effect-patterns.md             # 7 大交互与渲染效果模式（抖动/ASCII/材质/光边/画廊/场等）
│   └── anti-slop-checklist.md         # 去模板味审校清单 + 新灵感蒸馏模板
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

## 使用示例

- **新建创意页面**：
  > 用 `creative-web-craft` 帮我设计一个个人作品集首页：主题是独立开发者，气质偏「编辑印刷感 + 精密仪器」，首屏放可交互的微型预览舞台，注意中英文混排和 60fps 动效。
- **重构模板感页面**：
  > 按 `creative-web-craft` 审视并重构这个页面，去掉千篇一律的卡片布局和默认渐变，重新建立排版层级、材质感与统一缓动曲线，并按清单自检。
- **持续沉淀新灵感**：
  > 分析这个网页/截图的版式、字体反差、材质和动效手感，去掉品牌和具体内容，按 `creative-web-craft` 的蒸馏模板抽象成通用模式追加到 `references/`。

## 许可证

[MIT](./LICENSE)
