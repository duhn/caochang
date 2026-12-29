# 我的草场

shancaolv 的个人博客：**终端极客 × 手绘感**，简约不简单。

- 站点名：我的草场
- 署名：shancaolv
- 仓库：https://github.com/duhn/caochang
- 技术：Astro + MDX 静态生成，样式基于手写 CSS tokens，部署到 Cloudflare Pages

## 快速开始

需要 Node.js >= 22.23（推荐 24）。

```bash
npm install
npm run dev       # 本地开发 http://localhost:4321
npm run check     # 类型与内容检查
npm run build     # 构建到 dist/
npm run preview   # 本地预览构建结果
```

## 写一篇文章

在 `src/content/posts/` 下新建一个 `.mdx` 文件，frontmatter 固定为五个字段：

```mdx
---
title: 文章标题
date: 2026-12-29
tags: [随笔, 建站]
summary: 一句话摘要，会出现在首页、归档、标签页和 RSS 里。
draft: false
---

正文从这里开始……
```

- `draft: true` 的文章只会在 `npm run dev` 时出现，不会进入正式构建、归档、标签、RSS 和 sitemap。
- 文件路径就是文章 URL：`src/content/posts/hello-caochang.mdx` → `/posts/hello-caochang/`。
- 可以用任意 Markdown / MDX 语法，也可以引入组件，例如 `import Callout from '../../components/Callout.astro'`。
- 标题自动生成锚点和右侧目录；代码块自动高亮并渲染成终端窗口样式。
- 提交并推送到 `main` 后，CI 通过即自动上线。

当前仓库自带 3 篇示例文章和 1 篇草稿（`draft: true`），正式启用前可以按需删除或改写。

## 目录结构

```text
src/
├── consts.ts              # 站点名、署名、GitHub、默认地址
├── content.config.ts      # 内容集合 schema（frontmatter 契约）
├── content/posts/         # 文章，一篇一个 .mdx
├── lib/posts.ts           # 排序、标签、按年归档、阅读时间、URL
├── layouts/
│   ├── BaseLayout.astro   # 全站骨架 + SEO/OG/RSS/主题初始化
│   └── PrototypeLayout.astro
├── components/            # Header、Footer、TOC、小羊、草地、Callout 等
├── pages/
│   ├── index.astro        # 首页
│   ├── posts/[...slug].astro
│   ├── archive.astro      # 归档（按年）
│   ├── tags/              # 标签索引与标签页
│   ├── about.astro        # 关于
│   ├── 404.astro
│   ├── rss.xml.js         # RSS
│   ├── robots.txt.ts
│   └── lab/               # T4 的两个个性亮点原型
└── styles/global.css      # 设计 tokens、组件与响应式
public/
├── fonts/                 # 自托管字体（总共约 170KB）
├── favicon.svg
└── og.png                 # 1200×630 分享图
```

## 设计系统

视觉方向：暖纸、墨绿、终端等宽字、手绘小羊与草地。

- 颜色、字体、间距、阴影、手绘边框都在 `src/styles/global.css` 的 `:root` tokens 里；暗色模式是 `:root[data-theme='dark']`。
- 字体全部自托管在 `public/fonts/`：JetBrains Mono（等宽）、Caveat（手写英文批注）、马善政毛笔字（站点名与栏目名，已子集化到 11KB）。中文正文使用系统字体，避免大文件拖慢首屏。
- 深浅色在首屏渲染前由内联脚本决定，无闪烁，支持跟随系统并记住手动选择。
- 手绘元素都是内联 SVG 与 CSS，无额外图片依赖。

## T4 个性亮点原型

两个原型使用同一篇示例文章，方便只比较「个性」：

- 原型 A · 终端牧场：`/lab/terminal-pasture/` — 可输入的终端命令导航（`help` / `ls posts` / `open archive` / `cat about` / `theme`）、底部 ASCII 进度状态栏、段落行号、终端输出式目录。
- 原型 B · 田野笔记：`/lab/field-notes/` — 笔记本索引贴导航、左侧页边随滚动长高的草茎与移动小羊、页边批注式目录、胶带纸卡、横线纸与手绘分隔。

两个原型页都设置了 `noindex`。选定一个后，把对应的交互并入正式文章页，移除另一个与 `/lab/`。

## 部署（Cloudflare Pages）

`.github/workflows/ci.yml` 在每次 push 和 PR 时执行类型检查与构建。
`.github/workflows/deploy.yml` 在同一仓库里构建并部署到 Cloudflare Pages：

- push 到 `main` → 生产环境；
- 打开 PR → 分支预览（`--branch=<分支名>`）；
- 未配置 Cloudflare 密钥时会跳过部署步骤，不会让 CI 变红。

首次部署需要一次准备（在 GitHub 仓库 `Settings → Secrets and variables → Actions`）：

1. 在 Cloudflare 创建 API Token（权限：Cloudflare Pages — Edit），并取得 Account ID；
2. 新建 Secrets：`CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`；
3. 新建 Variables（可选）：`CF_PAGES_PROJECT`（默认 `caochang`）、`SITE_URL`（默认 `https://caochang.pages.dev`，项目名不同或被占用时改成实际地址）；
4. 首次创建 Pages 项目：`npx wrangler pages project create caochang --production-branch=main`（或在 Cloudflare 控制台连接仓库）。

站点地址由 `SITE_URL` 环境变量控制（`src/consts.ts`、`astro.config.mjs`），域名变化只需要改这一处。

## 验收对照

- [x] 全站纯静态（`astro build` 只产出静态文件 + 少量原生内联脚本）
- [x] 发新文章 = 在 `src/content/posts/` 加一个 `.mdx` 并 push
- [x] 首页、文章页（MDX + 代码高亮 + 目录）、归档、标签、关于、404、RSS、sitemap、暗色模式、移动端
- [x] 两个 T4 原型与截图
- [ ] T4 二选一并合入正式页面
- [ ] 在预览环境验收并批准上线
