---
permalink: blog/github-avatar-1mb/
title: GitHub 换头像卡了一小时，最后发现是一条没写出来的 1 MB 规则
date: 2026-12-12 10:00:00
categories:
  - 踩坑
tags:
  - 踩坑
  - GitHub
description: 文件选择器写了、policy 拿到了、请求发了，头像就是不变。排查到最后，问题既不在网络也不在权限，而在一个没人告诉你的体积上限。
---

想给 GitHub 换个头像，图是我自己生成的：深色底、粉紫蓝渐变的「Z」。看起来很简单的操作——设置页、Edit、Upload a photo、选文件、裁剪、保存。

<!-- more -->

结果卡了整整一个小时。

## 症状：点了没反应

第一轮用的是 1000×1000 的 PNG。点「Upload a photo…」，选文件，然后……什么都没有。没有裁剪框，没有报错，没有上传进度。

打开 DevTools 看，`POST /upload/policies/avatars` 有过一次成功，但没有后续的 S3 上传请求。手写 XHR 复刻一次，返回 422 的 HTML 错误页。看起来像 CSRF 或权限问题，于是往那个方向查了半小时：token、cookie、`X-CSRF-Token`、`Accept` 头，全试了一遍。

## 关键线索藏在 DOM 里

后来把上传控件的外层 HTML 打出来，才看到这一行：

```html
<file-attachment input="avatar_upload"
  class="js-upload-avatar-image is-too-big"
  data-alambic-owner-id="44855792"
  data-alambic-owner-type="User"
  data-upload-policy-url="/upload/policies/avatars">
  ...
  <div class="upload-state color-fg-danger too-big">
    Please upload a picture smaller than 1 MB.
  </div>
```

`is-too-big`。

这个类名在我第一次尝试之后就被加上了，而当时我根本没往界面右下角看——那里确实有一行红字，只是被对话框挡住了。

## 换成 9.9 KB 的文件

同一个流程，换成 460×460、9.9 KB 的 JPG：选文件 → 裁剪框立刻弹出 → 点「Set new profile picture」 → 头像更新。

前后不到十秒。

## 为什么这个坑难查

因为它同时具备三个特征：

1. **限制是隐式的**。头像限制写在帮助文档里（小于 1 MB、只收 PNG/GIF/JPG），但上传时不会用明显的方式告诉你，只是加个 class 把文件清空。
2. **失败是静默的**。`input.files` 被清成 0，没有 console 报错，只有 DOM 上一个类名和一行被挡住的提示。
3. **错误路径很长**。因为失败后我又试了「手工构造 File 触发 change」「直接表单提交」这些绕路方案，每次都产生新的 422，反而把线索搅浑了。

## 顺手记一下结论

- GitHub 头像：**≤ 1 MB，仅 PNG / GIF / JPG**，推荐直接压到 500×500 左右的 JPG
- 上传走的是 Alambic 流程：`POST /upload/policies/avatars` 拿 policy → 传文件 → 裁剪 → 保存
- 表单直接提交（`form.submit()`）只会提示「Account updated successfully」，但头像字段不会生效
- 页面里的头像有 CDN 缓存，换完之后用 `curl` 拉一次 `avatars.githubusercontent.com/u/<id>?s=200` 看平均色，比刷新页面快

这次的教训其实很通用：**当一个操作「完全没反应」时，先去看被遮住的那块界面，再去看 DOM 状态类，最后才怀疑网络和权限。**

