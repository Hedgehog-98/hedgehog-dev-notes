---
title: React 学习路线
description: 从 JSX 基础到状态管理与路由的 React 系统学习路径。
date: 2026-12-17
category: Roadmaps
tags:
  - React
  - 学习路线
type: tutorial
level: beginner
featured: false
---

# React 学习路线

目标：建立完整的 React 开发能力——从"会写组件"到"理解重渲染、能独立搭建应用"。

## 阶段一：基础

| # | 知识点 | 文章 | 状态 |
| :-- | :--- | :--- | :--- |
| 01 | UI=f(state) 心智模型、JSX | [React 基础与 JSX](/frontend/react-basics) | ✅ |
| 02 | Hooks 核心、闭包陷阱 | [React Hooks 核心](/frontend/react-hooks) | ✅ |

**阶段产出**：能写一个带表单、列表、条件渲染的交互页面。

## 阶段二：应用能力

| # | 知识点 | 文章 | 状态 |
| :-- | :--- | :--- | :--- |
| 03 | 全局状态：Context / Zustand / Redux | [React 状态管理](/frontend/react-state) | ✅ |
| 04 | 路由：嵌套、参数、守卫 | [React Router 路由实践](/frontend/react-router) | ✅ |

**阶段产出**：独立完成一个多页面应用（列表 + 详情 + 登录鉴权）。

## 阶段三：视野拓展

| # | 知识点 | 文章 | 状态 |
| :-- | :--- | :--- | :--- |
| 05 | 与 Vue 的设计差异 | [React 与 Vue 3 对比](/frontend/react-vs-vue) | ✅ |
| 06 | 数据请求：TanStack Query | 待沉淀 | ⬜ |
| 07 | 构建工具与工程规范（Vite） | 待沉淀 | ⬜ |

## 检验标准

- [ ] 能解释"为什么 setState 后拿不到新值"
- [ ] 能说清 useEffect 依赖数组的含义
- [ ] 能避开列表 key 用 index 的坑
- [ ] 能为一页应用选择合适的状态方案
- [ ] 能配置嵌套路由与登录守卫

## 前置知识

- [JavaScript 核心知识](/frontend/javascript-core) — 闭包、数组方法、模块
- [TypeScript 基础](/frontend/typescript-basics) — 泛型组件类型
