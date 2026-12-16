---
title: Vue 3 基础
description: 组合式 API：setup、响应式、组件通信与生命周期。
date: 2026-12-17
category: Frontend
tags:
  - Vue
  - Vue 3
  - 基础
type: tutorial
level: beginner
featured: false
---

# Vue 3 基础

## 内容简介

以组合式 API（`<script setup>`）为主线，整理 Vue 3 的响应式系统、组件通信与生命周期要点。

## 单文件组件骨架

```vue
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

const count = ref(0)
const double = computed(() => count.value * 2)

function increment() {
  count.value++
}

onMounted(() => {
  console.log('mounted')
})
</script>

<template>
  <button @click="increment">count: {{ count }} (x2 = {{ double }})</button>
</template>
```

`<script setup>` 是 Vue 3 的推荐写法：顶层变量自动暴露给模板，无需 return。

## 响应式：ref vs reactive

```ts
import { ref, reactive, toRefs } from 'vue'

// ref：任意类型（基础类型必须用 ref）
const num = ref(0)
num.value++ // 脚本中要 .value，模板中不用

// reactive：仅对象/数组
const state = reactive({ loading: false, list: [] as Item[] })
state.loading = true

// 解构 reactive 会丢失响应式，需要 toRefs
const { loading, list } = toRefs(state)
```

**约定：组合式函数返回 `ref` 集合；组件内部局部状态两者皆可，但避免混用同一边界。**

## 组件通信

```vue
<!-- 子组件 Child.vue -->
<script setup lang="ts">
defineProps<{ title: string; count?: number }>()
const emit = defineEmits<{ change: [value: number] }>()
</script>

<template>
  <div>{{ title }} {{ count ?? 0 }}</div>
</template>
```

```vue
<!-- 父组件 -->
<script setup lang="ts">
import { ref } from 'vue'
const n = ref(0)
</script>

<template>
  <Child title="计数器" :count="n" @change="(v) => (n = v)" />
  <input v-model="n" />
</template>
```

通信方式选择：

| 关系 | 方式 |
| :--- | :--- |
| 父 → 子 | props |
| 子 → 父 | emits |
| 双向绑定 | `defineModel` / v-model |
| 跨层级 | provide / inject |
| 全局状态 | Pinia |

## 生命周期

```ts
onMounted(() => {})     // DOM 就绪，发起请求的常用位置
onUpdated(() => {})     // 响应式更新后
onUnmounted(() => {})   // 清理定时器/监听（必须成对）
```

`setup` 本身等价于 `beforeCreate`/`created`，直接写初始化逻辑即可。

## 组合式函数（Composables）

```ts
// useCounter.ts
export function useCounter(initial = 0) {
  const count = ref(initial)
  const inc = () => count.value++
  return { count, inc }
}
```

逻辑复用优先组合式函数，替代 Vue 2 的 mixin。

## 常见问题

**Q：为什么解构 props 失去响应式？**
A：`const { title } = defineProps<...>()` 解构的是快照。模板中直接用 props 名，或用 Vue 3.5+ 的响应式 props 解构（需确认项目版本）。

**Q：watch 与 watchEffect 选谁？**
A：`watch` 明确监听源、需要旧值时用；`watchEffect` 依赖自动收集、立即执行时用。避免 watchEffect 内写分支隐藏依赖。

**Q：ref 要到处 `.value` 很麻烦？**
A：这是刻意设计（区分响应式与普通值）。模板与 `reactive()` 内自动解包。

## 总结

Vue 3 心法：**`<script setup` + ref/computed 组合式写法、props/emits 类型化、逻辑复用写 composable**。

## 相关知识

- [TypeScript 基础](/frontend/typescript-basics)
- [Vue 3 系统学习路线](/roadmaps/vue3)
