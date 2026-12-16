---
title: React 状态管理
description: Context、Zustand 与 Redux Toolkit 的选型对照和实践写法。
date: 2026-12-17
category: Frontend
tags:
  - React
  - 状态管理
  - Zustand
type: concept
level: intermediate
featured: false
---

# React 状态管理

## 内容简介

React 没有内置的全局状态方案（Context 只是依赖注入）。本文按复杂度递增整理三类方案，并给出选型判断。

## 状态分类

先区分两类状态，避免"一刀切"：

| 类型 | 例子 | 推荐方案 |
| :--- | :--- | :--- |
| 服务端状态 | 接口数据、缓存、loading | TanStack Query / SWR |
| 客户端状态 | 主题、弹窗开关、表单草稿 | Context / Zustand / Redux |

大量"全局状态"其实是服务端状态的缓存——用专门的数据请求库比塞进 Redux 更合适。

## Context：内置但需谨慎

```jsx
const ThemeContext = createContext('light')

function App() {
  const [theme, setTheme] = useState('light')
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Page />
    </ThemeContext.Provider>
  )
}

function Page() {
  const { theme } = useContext(ThemeContext)
  return <div className={theme}>...</div>
}
```

**性能陷阱**：`value` 每次渲染都是新对象 → 所有消费者重渲染。解法：`useMemo` 包裹 value，或拆分静态/动态 Context。

Context 适合低频变化的全局配置（主题、语言、认证信息），不适合高频更新（如输入中的表单）。

## Zustand：轻量首选

```ts
import { create } from 'zustand'

interface Store {
  count: number
  increment: () => void
}

export const useStore = create<Store>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 }))
}))

// 组件中：按需订阅，未用到的字段变化不触发重渲染
const count = useStore((s) => s.count)
const increment = useStore((s) => s.increment)
```

优势：

- 无 Provider 包裹，随处可用。
- selector 精确订阅，天然避免无效重渲染。
- API 极简，TS 类型推导完整。

中小型项目、需要全局客户端状态时，Zustand 是当前主流选择。

## Redux Toolkit：大型项目标准

```ts
import { configureStore, createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1 }, // 内部用 Immer，可写"可变"代码
  }
})

export const store = configureStore({
  reducer: { counter: counterSlice.reducer }
})
```

Redux Toolkit 解决了老 Redux 的样板代码问题（不需要手写 action type、reducer switch）。优势在于成熟的 devtools 时间旅行、中间件生态和严格的数据流约定——多人协作的大型项目收益明显。

## 选型对照

| 方案 | 适合场景 | 心智负担 |
| :--- | :--- | :--- |
| useState + 状态提升 | 少数组件共享 | 低 |
| Context | 低频全局配置 | 低（注意性能） |
| Zustand | 中小型项目客户端状态 | 低 |
| Redux Toolkit | 大型项目、强约定、多协作 | 中 |
| TanStack Query | 服务端状态缓存 | 中（但省掉大量手写逻辑） |

## 常见问题

**Q：zustand 和 pinia 的关系？**
A：定位相似（都是轻量状态库），但 zustand 用于 React，pinia 用于 Vue。zustand 基于 hook + selector，pinia 基于 reactive 对象——这是两个框架响应式模型的差异体现。

**Q：什么时候该引入状态库？**
A：当"状态提升"导致 props 透传超过 2-3 层，或同一状态被 5+ 组件读写时。不要过早引入——多数页面 `useState` + Context 已足够。

## 总结

先分清状态类型：**服务端状态交给数据请求库，客户端状态按规模选 Context / Zustand / Redux Toolkit**。避免把所有数据塞进一个全局 store。

## 相关知识

- [React Hooks](/frontend/react-hooks)
- [Pinia 状态管理](/frontend/pinia)（Vue 生态对照）
- [React 学习路线](/roadmaps/react)
