---
title: Vue 3 组件通信与插槽
description: props、emits、defineModel、provide/inject 与插槽的完整通信手段对照。
date: 2026-12-17
category: Frontend
tags:
  - Vue
  - Vue 3
  - 组件
type: concept
level: intermediate
featured: false
---

# Vue 3 组件通信与插槽

## 内容简介

组件通信不是"记住多少种方式"，而是按**关系远近**选最合适的手段。本文按父子、跨层级、全局三个层次整理，并补齐插槽这一"内容分发"通道。

## 父子通信

### 父 → 子：props

```vue
<script setup lang="ts">
interface Props {
  title: string
  count?: number
}
const props = withDefaults(defineProps<Props>(), { count: 0 })
</script>
```

要点：props **只读**，子组件不能直接修改。需要"修改"时通过事件通知父组件。

### 子 → 父：emits

```vue
<script setup lang="ts">
const emit = defineEmits<{
  change: [value: number]
  close: []
}>()
emit('change', 42)
</script>
```

### 双向绑定：defineModel（Vue 3.4+）

```vue
<!-- 子组件 -->
<script setup lang="ts">
const model = defineModel<string>()
</script>
<template>
  <input v-model="model" />
</template>
```

等价于手写 `props.modelValue` + `emit('update:modelValue')`，但代码量大幅减少。使用前确认项目 Vue 版本 ≥ 3.4。

## 跨层级：provide / inject

```vue
<!-- 祖先 -->
<script setup lang="ts">
import { provide, ref, readonly } from 'vue'
const theme = ref('light')
provide('theme', readonly(theme)) // readonly 防止后代直接改状态
</script>

<!-- 任意后代 -->
<script setup lang="ts">
import { inject } from 'vue'
const theme = inject<Ref<string>>('theme', ref('light')) // 提供默认值
</script>
```

适用场景：深层嵌套的组件树（如表单系统、主题上下文）。不适合替代全局状态管理——inject 来源不直观，滥用会降低可维护性。

## 全局状态：Pinia

组件数量多、状态被多处读写时，用 [Pinia](/frontend/pinia) 而不是层层透传 props。

## 插槽：内容分发

```vue
<!-- 子组件 Card.vue -->
<template>
  <div class="card">
    <header><slot name="header">默认标题</slot></header>
    <main><slot /></main>
    <footer v-if="$slots.footer"><slot name="footer" /></footer>
  </div>
</template>
```

```vue
<!-- 父组件 -->
<template>
  <Card>
    <template #header><h2>自定义标题</h2></template>
    <p>默认插槽内容</p>
    <template #footer><button>操作</button></template>
  </Card>
</template>
```

### 作用域插槽

子组件把数据传回给父组件的插槽内容：

```vue
<!-- List.vue -->
<template>
  <li v-for="item in items" :key="item.id">
    <slot :item="item" />
  </li>
</template>

<!-- 使用 -->
<template>
  <List :items="users">
    <template #default="{ item }">{{ item.name }} — {{ item.role }}</template>
  </List>
</template>
```

这是"组件只负责逻辑与结构、父组件负责渲染细节"的关键手段，表格、列表类组件广泛采用。

## 通信方式选择表

| 关系 | 方式 |
| :--- | :--- |
| 父 → 子 | props |
| 子 → 父 | emits |
| 表单双向 | `defineModel` / v-model |
| 跨层级（少数字段） | provide / inject |
| 多组件共享 | Pinia |
| 父提供结构、子提供数据 | 作用域插槽 |

## 常见问题

**Q：为什么不能直接改 props？**
A：props 是单向数据流的体现。直接修改会在父组件重渲染时被覆盖，且让数据来源不可追踪。

**Q：插槽和 props 传组件（如 `:titleComponent="X"`）怎么选？**
A：插槽更适合"内容与布局由父决定"；props 传组件更适合"子需要在多个位置复用同一组件"。多数场景插槽更直观。

## 总结

按关系选方案：**父子用 props/emits，表单用 defineModel，跨层用 inject，全局用 Pinia，内容分发用插槽**。

## 相关知识

- [Vue 3 响应式原理](/frontend/vue3-reactivity)
- [Pinia 状态管理](/frontend/pinia)
- [Vue 3 系统学习路线](/roadmaps/vue3)
