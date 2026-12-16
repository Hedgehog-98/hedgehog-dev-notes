---
title: React 与 Vue 3 对比
description: 从响应式模型、模板 versus JSX、生态与团队维度客观对比两大框架。
date: 2026-12-17
category: Frontend
tags:
  - React
  - Vue
  - 技术选型
type: concept
level: intermediate
featured: false
---

# React 与 Vue 3 对比

## 内容简介

"React 和 Vue 哪个好"没有标准答案，但有清晰的差异维度。本文从设计哲学出发，解释差异的根源，给出选型判断，避免停留在语法层面争论。

## 根本差异：响应式模型

| 维度 | Vue 3 | React |
| :--- | :--- | :--- |
| 状态模型 | 可变（mutable），Proxy 自动追踪依赖 | 不可变（immutable），setState 触发重渲染 |
| 更新粒度 | 组件级依赖追踪，精确到字段 | 组件级重渲染（默认渲染整棵子树） |
| 心智模型 | 数据变了，视图自动更新 | UI = f(state)，状态替换 → 重新计算 UI |
| DX | 模板 + 自动解包，上手快 | JSX = JS，灵活性高 |

举个直观例子——计数器：

```js
// Vue：修改原值
count.value++

// React：替换新值
setCount((prev) => prev + 1)
```

这个差异向下渗透到所有层面：Vue 的 `watch` 精确知道哪个字段变了；React 的 `useEffect` 需要手动声明依赖数组。

## 模板 vs JSX

```vue
<!-- Vue：模板 + 指令 -->
<template>
  <ul v-if="items.length">
    <li v-for="item in items" :key="item.id">{{ item.name }}</li>
  </ul>
</template>
```

```jsx
// React：JSX = JavaScript
{items.length > 0 && (
  <ul>
    {items.map((item) => <li key={item.id}>{item.name}</li>)}
  </ul>
)}
```

- **Vue 模板**：结构清晰，指令统一，优化空间大（编译期静态提升）；限制是需要记指令语法，复杂逻辑要移到 JS。
- **JSX**：就是 JS，条件/循环/map 都是原生语法，灵活度上限高；代价是初学门槛稍高，容易写出嵌套过深的 JSX。

## 性能优化方式

| 手段 | Vue 3 | React |
| :--- | :--- | :--- |
| 避免无效更新 | 响应式依赖自动精确追踪 | `React.memo` / `useMemo` / `useCallback` |
| 列表优化 | `v-memo`（按需） | `key` 稳定 + `memo` 包裹 |
| 更新控制 | `shallowRef` / `markRaw` | 不可变数据结构 |
| 副作用 | `watchEffect` 自动收集依赖 | `useEffect` 手动依赖数组 |

客观说：Vue 的默认性能下限更高（依赖追踪自动精确）；React 的优化手段更显式，也更依赖开发者经验。

## 生态对比

| 领域 | Vue | React |
| :--- | :--- | :--- |
| 状态管理 | Pinia（官方） | Zustand / Redux Toolkit（社区） |
| 路由 | Vue Router（官方） | React Router（社区事实标准） |
| 构建 | Vite（同源生态） | Vite / Next.js |
| SSR/全栈 | Nuxt | Next.js（生态更成熟） |
| 移动端 | uni-app（国内生态强） | React Native |
| 组件库 | Element Plus / Ant Design Vue | Ant Design / MUI |

React 的社区规模与第三方库数量更大；Vue 在国内中后台、uni-app 跨端场景有明显优势。

## 选型建议

**倾向 Vue 3**：
- 团队以中后台管理为主，追求开发效率。
- 需要 uni-app 跨端（小程序 + H5 + App）。
- 成员对模板语法更熟悉。

**倾向 React**：
- 需要 Next.js 全栈能力或 SSR 生态。
- 团队已有 React 技术栈积累。
- 项目需要极致的组合灵活性（复杂交互、设计系统）。

**真实情况**：两者都能完成绝大多数业务。团队熟悉度往往比框架本身差异影响更大。

## 常见问题

**Q：从 Vue 转 React 最难适应什么？**
A：三点——① 不可变更新（不能就地改 state）；② 手动依赖数组；③ JSX 里没有指令，`v-if`/`v-for` 都用 JS 原生写法。

**Q：React 的闭包陷阱是设计缺陷吗？**
A：不是——这是"每次渲染都是独立快照"这一设计的必然结果。理解后可用函数式更新与完整依赖规避。

## 总结

差异的根源是**可变响应式 vs 不可变状态**。Vue 用自动追踪换开发效率，React 用显式声明换灵活度。选型看团队与场景，不看口水仗。

## 相关知识

- [Vue 3 基础](/frontend/vue3-basics)
- [Vue 3 响应式原理](/frontend/vue3-reactivity)
- [React 基础与 JSX](/frontend/react-basics)
