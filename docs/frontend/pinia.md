---
title: Pinia 状态管理
description: Vue 3 官方状态库：Store 定义、State/Getters/Actions 与持久化实践。
date: 2026-12-17
category: Frontend
tags:
  - Vue
  - Pinia
  - 状态管理
type: tutorial
level: intermediate
featured: false
---

# Pinia 状态管理

## 内容简介

Pinia 是 Vue 3 的官方状态管理库，替代 Vuex。它没有 Mutation、没有嵌套模块，类型推导完整，是组合式 API 的自然延伸。

## 核心概念

```text
State（数据） → Getters（派生） → Actions（修改）
```

与 Vuex 的差异：

| 维度 | Vuex | Pinia |
| :--- | :--- | :--- |
| 修改状态 | mutation（同步）+ action（异步） | action 直接改，同步异步均可 |
| 模块 | modules + namespaced | 多个独立 store，天然扁平 |
| TypeScript | 需额外声明 | 完整类型推导 |
| 注入 | `this.$store` | `useXxxStore()` 直接调用 |

## 定义一个 Store

```ts
// stores/user.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  // state
  const user = ref<User | null>(null)
  const token = ref('')

  // getters
  const isLoggedIn = computed(() => Boolean(token.value))
  const displayName = computed(() => user.value?.name ?? '访客')

  // actions
  async function login(credentials: LoginInput) {
    const res = await api.login(credentials)
    token.value = res.token
    user.value = res.user
  }

  function logout() {
    token.value = ''
    user.value = null
  }

  return { user, token, isLoggedIn, displayName, login, logout }
})
```

这是 **setup store** 写法，与组件 `<script setup>` 风格一致，推荐新项目使用。

## 在组件中使用

```vue
<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/user'

const store = useUserStore()
// 解构 state/getters 必须用 storeToRefs 保持响应式
const { user, isLoggedIn, displayName } = storeToRefs(store)
// actions 可直接解构（非响应式，不需要包装）
const { login, logout } = store
</script>
```

直接 `const { user } = store` 会丢失响应式——这与解构 `reactive()` 是同一类问题。

## 状态修改的几种方式

```ts
// 1. 直接改
store.count++

// 2. $patch 批量改（多次修改合并为一次更新）
store.$patch({ name: 'hh', age: 3 })

// 3. $patch 函数形式（适合复杂逻辑）
store.$patch((state) => {
  state.items.push(newItem)
  state.loading = false
})

// 4. 重置到初始状态
store.$reset()
```

## 持久化

Pinia 默认不持久化（刷新即丢失）。常用 `pinia-plugin-persistedstate`：

```ts
// main.ts
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
```

```ts
// store 内开启
defineStore('user', () => { /* ... */ }, {
  persist: { paths: ['token'] } // 只持久化 token，避免缓存敏感全量数据
})
```

**安全提醒**：不要把密码、密钥放进持久化状态——`localStorage` 可被 JS 读取，XSS 时直接泄露。

## 常见问题

**Q：Pinia 和 provide/inject 怎么选？**
A：少数字段、作用范围局限某棵子树 → inject；多处读写、需要 devtools 追踪、需要持久化 → Pinia。

**Q：Store 之间互相调用？**
A：直接在 action 里调用另一个 store 即可（`const cart = useCartStore()`），Pinia 会处理依赖关系。

## 总结

Pinia 的复杂度很低：**defineStore 定义、storeToRefs 解构、action 直接改、持久化按需装插件**。遵循这四条即可覆盖绝大多数业务场景。

## 相关知识

- [Vue 3 组件通信与插槽](/frontend/vue3-components)
- [Vue 3 响应式原理](/frontend/vue3-reactivity)
