# zxcv10336.github.io

个人站点与博客，基于 **Hexo 7 + [Maple](https://github.com/xbmlz/hexo-theme-maple) 主题**，静态部署在 GitHub Pages。

线上地址：<https://zxcv10336.github.io>

## 本地跑

```bash
npm install
npm run dev      # http://localhost:4000
npm run build    # 生成静态文件到 public/
```

## 写文章

```bash
npx hexo new "标题"
```

或者在 `source/_posts/` 新建 `.md`：

```yaml
---
title: 标题
date: 2026-12-12 10:00:00
categories:
  - 技术
tags:
  - LSPosed
description: 一句话摘要
---
```

推送 `main` 后 GitHub Actions 自动构建发布。

## 主题改动

主题是 vendored 的（`themes/maple`），做了几处本地化：

- Tailwind 改为**本地编译**（`tailwind.config.js` + `npm run css`），不再依赖 `cdn.tailwindcss.com`
- Header logo 换成站点标识 `source/images/logo.svg`
- 归档页年份水印缩小、页脚改为本站作者与当年年份
- 新增 `layout/page.ejs`（关于页）、`layout/taxonomies.ejs`（分类 / 标签总览）

## 目录

```
source/_posts/    文章
source/about/     关于页
source/images/    头像与 logo
themes/maple/     主题
```
