# zxcv10336.github.io

个人站点与博客，基于 [Astro](https://astro.build) 手写，静态部署在 GitHub Pages。

线上地址：<https://zxcv10336.github.io>

## 结构

```
src/
├── content/blog/       # 文章（Markdown，frontmatter: title/description/date/tags）
├── layouts/Base.astro  # 全站骨架：导航、页脚、SEO
├── pages/              # 首页 / 文章列表 / 文章详情 / 项目 / 关于 / 404
└── styles/global.css   # 设计令牌与全局样式
```

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 产物在 dist/
```

## 写一篇新文章

在 `src/content/blog/` 新建 `.md`：

```yaml
---
title: '标题'
description: '一句话摘要，会出现在列表和 SEO 里'
date: 2026-12-12
tags: ['标签']
---
```

推送 `main` 后 GitHub Actions 自动构建并发布。

## 设计

深色底 `#0D1117`，品牌渐变 `#E62E8C → #9B5DE5 → #5865F2`，等宽字体做标题与标签。不依赖任何外部 CDN，图片与图标全部在仓库内。
