---
title: CSS 布局
description: Flex 与 Grid 两大布局体系的核心用法与选型判断。
date: 2026-12-17
category: Frontend
tags:
  - CSS
  - 布局
type: concept
level: beginner
featured: true
---

# CSS 布局

## 内容简介

现代 CSS 布局只需掌握两套体系：**Flex（一维）与 Grid（二维）**。本文整理核心属性与选型原则。

## Flex：一维布局首选

```css
.container {
  display: flex;
  flex-direction: row;      /* 主轴方向 */
  justify-content: space-between; /* 主轴对齐 */
  align-items: center;      /* 交叉轴对齐 */
  gap: 16px;                /* 间距（推荐替代 margin hack） */
}

.sidebar {
  flex: 0 0 240px;          /* 固定侧栏：不放大、不缩小、基准 240px */
}

.content {
  flex: 1;                  /* 占据剩余空间 */
}
```

高频场景速查：

```css
/* 完美居中 */
.center {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 等分列 */
.cols { display: flex; gap: 16px; }
.cols > * { flex: 1; }

/* 左右布局，右端贴边 */
.row { display: flex; align-items: center; justify-content: space-between; }
```

## Grid：二维布局首选

```css
.page {
  display: grid;
  grid-template-columns: 240px 1fr;   /* 侧栏 + 内容 */
  grid-template-rows: auto 1fr auto;  /* 头 / 体 / 尾 */
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  gap: 16px;
  min-height: 100vh;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
```

响应式网格（无需媒体查询）：

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}
```

## 盒模型与单位

```css
/* 全局重置：border-box 让宽高计算可预期 */
*, *::before, *::after {
  box-sizing: border-box;
}

.card {
  width: 100%;
  max-width: 1152px;
  padding: 24px;
  /* 现代单位 */
  font-size: clamp(0.9rem, 1vw + 0.5rem, 1.1rem); /* 流体字号 */
  margin-inline: auto;
}
```

单位选择：

- 布局尺寸：`%` / `fr` / `vw/vh`
- 字号间距：`rem`（根基准，尊重用户设置）
- 细节阴影边框：`px`

## 选型原则

| 场景 | 选择 |
| :--- | :--- |
| 导航栏、工具条、居中 | Flex |
| 整页框架（头/侧/体/尾） | Grid |
| 卡片瀑布/相册 | Grid（auto-fill） |
| 表单行内对齐 | Flex |
| 一维就用 Flex，二维才用 Grid | 总原则 |

## 常见问题

**Q：Flex 子项被内容撑开不收缩？**
A：给子项加 `min-width: 0`，默认 `min-width: auto` 会阻止收缩。

**Q：`position: absolute` 相对谁？**
A：最近的非 `static` 祖先元素；布局容器记得设 `position: relative`。

## 总结

布局决策一句话：**一维 Flex、二维 Grid、间距用 gap、盒模型 border-box**。

## 相关知识

- [HTML 基础](/frontend/html-basics)
- [JavaScript 核心知识](/frontend/javascript-core)
