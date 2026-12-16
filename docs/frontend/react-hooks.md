---
title: React Hooks 核心
description: useState、useEffect、useMemo/useCallback 的规则、依赖数组与闭包陷阱。
date: 2026-12-17
category: Frontend
tags:
  - React
  - Hooks
type: concept
level: intermediate
featured: true
---

# React Hooks 核心

## 内容简介

Hooks 让函数组件拥有状态与副作用，但它的"按调用顺序记录状态"机制带来了三条铁律。本文整理高频 Hooks 的正确用法与最常见的闭包陷阱。

## 使用规则

1. **只在组件顶层或自定义 Hook 中调用**——不能在条件、循环、嵌套函数里调用。
2. **顺序必须稳定**——React 靠调用顺序把状态与 Hook 对应起来。
3. 函数名以 `use` 开头——便于 lint 规则识别。

```jsx
// ❌ 错误：条件调用导致顺序变化
if (loggedIn) {
  const [user, setUser] = useState(null)
}

// ✅ 正确：始终调用，把条件放进值里
const [user, setUser] = useState(loggedIn ? initialUser : null)
```

## useState

```jsx
const [count, setCount] = useState(0)

// 函数式更新：新值依赖旧值时必须用，避免闭包拿到旧值
setCount((prev) => prev + 1)

// 惰性初始化：初始值计算昂贵时传函数
const [data] = useState(() => expensiveCompute())
```

## useEffect

```jsx
useEffect(() => {
  const controller = new AbortController()

  fetch('/api/data', { signal: controller.signal })
    .then((r) => r.json())
    .then(setData)
    .catch((e) => {
      if (e.name !== 'AbortError') console.error(e)
    })

  // 清理函数：组件卸载或依赖变化前执行
  return () => controller.abort()
}, []) // 依赖数组
```

依赖数组的语义：

| 写法 | 执行时机 |
| :--- | :--- |
| `useEffect(fn)` | 每次渲染后 |
| `useEffect(fn, [])` | 挂载时一次 |
| `useEffect(fn, [a, b])` | 挂载 + a/b 变化时 |
| `useEffect(fn, [a], cleanup)` | 每次 effect 重跑前先清理 |

**核心心智**：依赖数组不是"我想什么时候执行"，而是"这个 effect 用到了哪些会变的值"。写全依赖，让 React 自己决定何时重跑。

## 闭包陷阱（最经典的坑）

```jsx
// ❌ 问题：effect 只挂载一次，回调里的 count 永远是 0
useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1) // 闭包捕获了初始 count
  }, 1000)
  return () => clearInterval(id)
}, [])

// ✅ 方案 1：函数式更新（推荐）
useEffect(() => {
  const id = setInterval(() => setCount((prev) => prev + 1), 1000)
  return () => clearInterval(id)
}, [])

// ✅ 方案 2：把 count 加入依赖（effect 会反复重建定时器）
useEffect(() => {
  const id = setInterval(() => setCount(count + 1), 1000)
  return () => clearInterval(id)
}, [count])
```

## useMemo / useCallback

```jsx
const total = useMemo(() => items.reduce((s, i) => s + i.price, 0), [items])

const handleClick = useCallback(() => {
  setCount((c) => c + 1)
}, []) // 依赖为空 → 函数引用稳定
```

使用场景：

- `useMemo`：计算昂贵，且依赖项变化不频繁。
- `useCallback`：把函数传给被 `React.memo` 包裹的子组件，避免引用变化触发重渲染。

**不要滥用**：缓存本身有成本，简单计算直接算即可。先测量，再优化。

## useRef

```jsx
const inputRef = useRef(null)
const renderCount = useRef(0)

renderCount.current++ // 修改 ref 不触发重渲染

<input ref={inputRef} />
```

`useRef` 是"渲染之间保持不变的可变盒子"，适合存 DOM 引用、定时器 ID、不需要触发渲染的计数。

## 自定义 Hook

把有状态的逻辑抽出来复用：

```jsx
function useToggle(initial = false) {
  const [value, setValue] = useState(initial)
  const toggle = useCallback(() => setValue((v) => !v), [])
  return [value, toggle] as const
}

const [open, toggleOpen] = useToggle()
```

对比 Vue 的组合式函数：思想一致（逻辑复用），但 Hooks 有调用顺序限制，组合式函数没有。

## 常见问题

**Q：为什么 `useEffect` 在开发环境执行两次？**
A：React 18 StrictMode 开发环境故意挂载→卸载→重挂载，用来暴露缺失的清理逻辑。这是特性不是 bug，正确编写 cleanup 即可。

**Q：`useEffect` 和 `useLayoutEffect` 区别？**
A：`useLayoutEffect` 在 DOM 更新后、浏览器绘制前同步执行，适合需要读取布局并立即调整的场景（如 tooltip 定位）。多数场景用 `useEffect`。

## 总结

Hooks 的心法是**"每次渲染都是独立的快照"**——闭包捕获的是那次渲染的值。理解这点，依赖数组、函数式更新、闭包陷阱都能自洽解释。

## 相关知识

- [React 基础与 JSX](/frontend/react-basics)
- [React 状态管理](/frontend/react-state)
- [React 学习路线](/roadmaps/react)
