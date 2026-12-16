---
title: Vue 3 响应式原理
description: 深入理解 Proxy、依赖收集与触发更新的完整链路。
date: 2026-12-17
category: Frontend
tags:
  - Vue
  - Vue 3
  - 响应式
type: concept
level: intermediate
featured: true
---

# Vue 3 响应式原理

## 内容简介

Vue 3 用 `Proxy` 重写了响应式系统，解决了 Vue 2 `Object.defineProperty` 的两大痛点：无法监听属性新增/删除、数组下标修改不响应。本文梳理从"读取数据"到"视图更新"的完整链路。

## 核心概念

响应式系统的三个角色：

| 角色 | 说明 | Vue 3 对应 |
| :--- | :--- | :--- |
| 响应式对象 | 被代理的对象，读写可被拦截 | `reactive()` → Proxy |
| 副作用函数 | 读取响应式数据、需要重新执行的函数 | `effect()`（组件渲染函数是一种 effect） |
| 依赖追踪 | 记录"谁读了哪个字段" | `track()` / `trigger()` |

## 原理与实现

### 1. Proxy 拦截

```js
function reactive(target) {
  return new Proxy(target, {
    get(obj, key, receiver) {
      const res = Reflect.get(obj, key, receiver)
      track(obj, key) // 依赖收集：当前 effect 依赖这个字段
      return res
    },
    set(obj, key, value, receiver) {
      const old = obj[key]
      const ok = Reflect.set(obj, key, value, receiver)
      if (ok && old !== value) {
        trigger(obj, key) // 触发更新：通知依赖该字段的 effect 重跑
      }
      return ok
    }
  })
}
```

### 2. 依赖收集的容器结构

```text
WeakMap<Target, Map<Key, Set<Effect>>>
  └─ 对象 → 字段 → 依赖该字段的 effect 集合
```

用 `WeakMap` 的原因：目标对象被 GC 时，依赖表自动释放，避免内存泄漏。

### 3. 完整链路

```text
组件渲染 → 执行 render effect → 读取响应式字段 → get 拦截 → track 收集依赖
数据变更 → set 拦截 → trigger 找到依赖 → effect 重新执行 → 生成新 VNode → patch 更新 DOM
```

## 为什么 ref 需要 `.value`

`reactive()` 只能代理对象，无法代理基础类型（`number`/`string` 等）。Vue 用一层包装对象解决：

```js
class RefImpl {
  constructor(value) {
    this._value = reactive(value) // 对象值也会深层响应
  }
  get value() {
    track(this, 'value')
    return this._value
  }
  set value(newVal) {
    if (hasChanged(newVal, this._value)) {
      this._value = reactive(newVal)
      trigger(this, 'value')
    }
  }
}
```

模板中省去 `.value` 是编译器的自动解包，JS 中必须保留。

## 常见问题

**Q：Proxy 相比 defineProperty 的优势？**
A：① 拦截整个对象而非逐个属性——新增/删除属性天然可响应；② 直接支持数组下标与 `length` 修改；③ 可拦截 `in`、`deleteProperty`、`has` 等 13 种操作。

**Q：Vue 3 还有响应式丢失的场景吗？**
A：
- 解构 `reactive()` 对象 → 用 `toRefs()`。
- 把 `reactive` 的属性传给函数后单独赋值 → 传整个对象或用 `toRef`。
- `shallowRef` 只代理 `.value` 顶层，内部对象变更不触发（需配合 `triggerRef()`）。

**Q：为什么说 effect 是惰性依赖收集？**
A：只有"实际在 effect 执行期间被读取"的字段才会被收集。分支里没走到的字段不会被追踪——这既是性能优化，也是"条件依赖"容易踩坑的根源。

## 总结

一句话串起：**Proxy 拦截读写 → `track` 收集 effect → `trigger` 重新执行 effect → 更新视图**。理解这条链路，`ref`/`reactive` 的边界与响应式丢失问题都能自行推导。

## 相关知识

- [Vue 3 基础](/frontend/vue3-basics)
- [Vue 3 组件通信](/frontend/vue3-components)
- [Pinia 状态管理](/frontend/pinia)
