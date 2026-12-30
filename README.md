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
- 标题自动生成锚点和终端树形目录；代码块自动高亮并渲染成终端窗口样式；正文带行号。
- 提交并推送到 `main` 后，CI 通过；配置好 `CLOUDFLARE_API_TOKEN` 后会自动上线（未配置时可由本机 `wrangler` 手动部署）。

当前仓库自带 3 篇示例文章和 1 篇草稿（`draft: true`），正式启用前可以按需删除或改写。

## 目录结构

```text
src/
├── consts.ts              # 站点名、署名、GitHub、默认地址
├── content.config.ts      # 内容集合 schema（frontmatter 契约）
├── content/posts/         # 文章，一篇一个 .mdx
├── lib/posts.ts           # 排序、标签、按年归档、阅读时间、URL
├── layouts/
│   └── BaseLayout.astro   # 全站骨架 + SEO/OG/RSS/主题初始化
├── components/            # Header、Footer、TOC、PostTerminal、小羊、草地、Callout 等
├── pages/
│   ├── index.astro        # 首页
│   ├── posts/[...slug].astro
│   ├── archive.astro      # 归档（按年）
│   ├── tags/              # 标签索引与标签页
│   ├── about.astro        # 关于
│   ├── 404.astro
│   ├── rss.xml.js         # RSS
│   └── robots.txt.ts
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

## 文章页亮点 · 终端牧场

每篇文章页顶部的终端命令栏和底部状态栏都在 `src/components/PostTerminal.astro`：

- 命令栏：可输入 `help`、`ls posts`、`ls tags`、`open <slug|archive|about>`、`cat`、`cd`、`theme`、`top`、`bottom`、`whoami`、`date`、`clear`；快捷 chips 一键执行；`/` 聚焦命令行、`t` 回顶部、`Esc` 收起输出。
- 底部固定 ASCII 状态栏：阅读进度（`▓░` + 百分比）、`Ln xx/yy` 段落行号、`▲ top` 回到顶部（移动端精简显示）。
- 右侧（移动端折叠在文首）为终端输出式目录，当前小节自动高亮。
- 文章正文段落带行号，结尾是 `$ echo "EOF"` 与小羊签名。
- 终端配色 tokens（`--term-*`）定义在 `src/styles/global.css` 的 `:root` 中。

## 部署（Cloudflare Pages）

`.github/workflows/ci.yml` 在每次 push 和 PR 时执行类型检查与构建。
`.github/workflows/deploy.yml` 在同一仓库里构建并部署到 Cloudflare Pages：

- push 到 `main` → 生产环境；
- 打开 PR → 分支预览（`--branch=<分支名>`）；
- 未配置 Cloudflare 密钥时会跳过部署步骤，不会让 CI 变红。

Cloudflare Pages 项目 `caochang` 已创建，线上地址：https://caochang.pages.dev。

在 GitHub 仓库 `Settings → Secrets and variables → Actions` 完成一次配置即可让后续 push 自动上线：

1. 在 Cloudflare 控制台 `My Profile → API Tokens → Create Token → Create Custom Token` 创建 Token：权限选 `Account → Cloudflare Pages → Edit`，Account Resources 选自己的账号；
2. 在 GitHub 仓库 `Settings → Secrets and variables → Actions` 新建 Secret：`CLOUDFLARE_API_TOKEN`（不要把 Token 发在聊天里）；
3. 触发方式：push 到 `main`，或在 Actions 里手动运行 `Deploy to Cloudflare Pages`。
4. Account ID 可以放 Secret `CLOUDFLARE_ACCOUNT_ID`，或放 Variable `CLOUDFLARE_ACCOUNT_ID`（workflow 两者都支持；当前已配置为 Variable）；
5. 可选 Variables：`CF_PAGES_PROJECT`（默认 `caochang`）、`SITE_URL`（默认 `https://caochang.pages.dev`，绑定自定义域名后改成实际地址）。

手动部署（已用 wrangler 登录本机时）：

```bash
npm run build
npx wrangler pages deploy dist --project-name=caochang --branch=main
```

站点地址由 `SITE_URL` 环境变量控制（`src/consts.ts`、`astro.config.mjs`），域名变化只需要改这一处。

## 验收对照

- [x] 全站纯静态（`astro build` 只产出静态文件 + 少量原生内联脚本）
- [x] 发新文章 = 在 `src/content/posts/` 加一个 `.mdx` 并 push
- [x] 首页、文章页（MDX + 代码高亮 + 目录）、归档、标签、关于、404、RSS、sitemap、暗色模式、移动端
- [x] 两个 T4 原型与截图（已归档）
- [x] T4 选定「终端牧场」并合入正式文章页
- [x] 配置 `CLOUDFLARE_API_TOKEN` 后实现 push 自动部署（2026-12-30 已验证：手动触发与 push 均成功部署）
- [x] 在线上环境验收（https://caochang.pages.dev，2026-12-30）

### 线上验收记录（2026-12-30）

- 首页、3 篇文章页、归档、标签页与标签详情页、关于页、RSS、sitemap、robots.txt、og.png 全部返回 200；不存在的路径返回 404（「迷路的羊」页）。
- 移动端 Lighthouse（生产环境）：首页、文章页、归档、标签、关于 的性能 / 无障碍 / 最佳实践 / SEO 均为 100。
- 浏览器实测（移动视口）：首页暗色切换正常；文章页终端栏 `help`、`theme` 命令可用；归档列出 3 篇文章；无页面脚本错误（除测试 404 页时的预期 404 请求）。
