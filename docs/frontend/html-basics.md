---
title: HTML 基础
description: 语义化标签、常用元素属性与可访问性基础实践。
date: 2026-12-17
category: Frontend
tags:
  - HTML
  - 基础
type: concept
level: beginner
featured: false
---

# HTML 基础

## 内容简介

整理语义化 HTML 的核心标签与使用场景，作为可访问性与 SEO 的基础。

## 文档骨架

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>页面标题</title>
    <meta name="description" content="页面描述" />
  </head>
  <body>
    <!-- 内容 -->
  </body>
</html>
```

`lang="zh-CN"` 与 `viewport` 是中文站点与移动端的两处必写项。

## 语义化结构标签

```html
<body>
  <header>页头：logo、导航</header>
  <nav>导航区</nav>
  <main>
    <article>独立内容（文章、卡片）</article>
    <section>内容分组（带标题）</section>
    <aside>侧边栏、附加信息</aside>
  </main>
  <footer>页脚</footer>
</body>
```

语义化的收益：

1. 屏幕阅读器可正确识别区域（可访问性）。
2. 搜索引擎理解页面结构（SEO）。
3. 代码自解释，降低维护成本。

## 常用文本与媒体标签

| 标签 | 用途 | 备注 |
| :--- | :--- | :--- |
| `<h1>`~`<h6>` | 标题层级 | 每页只有一个 `<h1>` |
| `<p>` | 段落 | |
| `<a href>` | 链接 | 外链加 `rel="noopener"` |
| `<img src alt>` | 图片 | `alt` 必写，宽高防抖动 |
| `<ul>`/`<ol>`/`<li>` | 列表 | |
| `<table>` | 表格 | 数据表，不用来布局 |
| `<button>` | 按钮 | 可交互必用 button 而非 div |
| `<video>`/`<audio>` | 媒体 | 不自动播放 |

## 表单要点

```html
<form action="/api/submit" method="post">
  <label for="email">邮箱</label>
  <input id="email" name="email" type="email" required />
  <button type="submit">提交</button>
</form>
```

- `<label for>` 与输入框 `id` 绑定，点击文字即可聚焦。
- 用正确的 `type`（email/number/tel）获得移动端适配键盘。
- 原生校验（`required`、`pattern`）先行，JS 校验兜底。

## 常见问题

**Q：`div` 和 `span` 该不该用？**
A：该用——没有对应语义且需要样式钩子时。优先级是：语义标签 > div/span。

**Q：`img` 为什么要写宽高？**
A：避免图片加载完成时布局偏移（CLS 指标），现代写法可直接用 `width`/`height` 属性。

## 总结

HTML 的核心是**语义**：正确的标签做正确的事，可访问性与 SEO 是自然结果。

## 相关知识

- [CSS 布局](/frontend/css-layout)
- [JavaScript 核心知识](/frontend/javascript-core)
