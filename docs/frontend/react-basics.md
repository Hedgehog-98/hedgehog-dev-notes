---
title: React 基础与 JSX
description: React 的心智模型：UI = f(state)、JSX 语法、组件与 props。
date: 2026-12-17
category: Frontend
tags:
  - React
  - JSX
  - 基础
type: tutorial
level: beginner
featured: true
---

# React 基础与 JSX

## 内容简介

React 的核心主张只有一句话：**UI = f(state)**——界面是状态的函数，状态变了，React 重新计算界面。理解这一点，Hooks、重渲染、性能优化都有了统一的解释框架。

## 核心概念

### 第一个组件

```jsx
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount(count + 1)}>
      点击了 {count} 次
    </button>
  )
}
```

对比 Vue：React 的状态是不可变替换（`setCount(newValue)`），Vue 是可变修改（`count.value++`）。这导致两者在"何时更新"的判断机制上根本不同。

### JSX 要点

```jsx
const name = 'Hedgehog'
const element = (
  <div className="greeting" title={name}>
    {/* 注释写法 */}
    <h1>Hello, {name}!</h1>
    {name && <span>已登录</span>}       {/* 条件渲染 */}
    {items.map((item) => <li key={item.id}>{item.name}</li>)} {/* 列表 */}
  </div>
)
```

| 写法 | 说明 |
| :--- | :--- |
| `className` | 不是 `class`（避免与 JS 关键字冲突） |
| `{}` | 嵌入 JS 表达式 |
| `key` | 列表项稳定标识，不能用数组下标（除非列表永不重排） |
| `style` 属性 | 传对象，属性名驼峰，如红色文字 |

## 组件与 props

```jsx
function Button({ variant = 'primary', children, onClick }) {
  return (
    <button className={`btn-${variant}`} onClick={onClick}>
      {children}
    </button>
  )
}

// 使用
<Button variant="secondary" onClick={() => alert('ok')}>
  提交
</Button>
```

props 只读——与 Vue 一致。子组件想"改"父状态，由父组件传入回调函数。

### children 的本质

`children` 就是 props 的一个特殊字段，可以传任意 JSX：

```jsx
function Card({ children }) {
  return <div className="card">{children}</div>
}
```

这是 React 里最接近 Vue 插槽的机制，但没有命名插槽，需要命名时用多个 props 传递 JSX。

## 状态提升

当两个组件需要共享状态时，把状态移到它们**最近的公共父组件**：

```jsx
function App() {
  const [query, setQuery] = useState('')

  return (
    <>
      <SearchInput value={query} onChange={setQuery} />
      <ResultList query={query} />
    </>
  )
}
```

这就是"单向数据流"：状态在上，回调向下，数据通过 props 流下去。状态一多就很繁琐——这正是后续需要状态管理库的原因。

## 常见问题

**Q：JSX 是模板字符串吗？**
A：不是。JSX 是 JavaScript 的语法扩展，编译后变成 `React.createElement()` 调用（React 17+ 经自动 runtime 变成 `jsx()`）。本质上就是 JS。

**Q：`key` 为什么不能用 index？**
A：React 用 key 判断"哪个元素被增删移动"。用 index 时，列表头部插入新项会导致后续所有项的 key 错位，React 错误复用 DOM，造成状态串位（典型症状：输入框内容跟错了行）。

**Q：组件为什么必须大写开头？**
A：React 把小写标签当作原生 DOM（`<div>`），大写当作组件（`<Button>`）。编译结果不同，不能混用。

## 总结

React 三件套：**UI = f(state) 的心智模型、JSX 的 JS 本质、props 单向数据流**。先把这三点立住，再学 Hooks 会顺畅很多。

## 相关知识

- [React Hooks](/frontend/react-hooks)
- [React 学习路线](/roadmaps/react)
- [Vue 3 基础](/frontend/vue3-basics)
