---
title: TypeScript 基础
description: 类型标注、接口与类型别名、泛型与常用工具类型。
date: 2026-12-17
category: Frontend
tags:
  - TypeScript
  - 基础
type: tutorial
level: beginner
featured: false
---

# TypeScript 基础

## 内容简介

TypeScript 日常开发的高频类型能力：基础标注、interface/type、泛型与工具类型。

## 基础类型标注

```ts
// 变量
let count: number = 0
let name: string = 'hh'
let tags: string[] = ['go', 'ts']
let maybe: string | null = null

// 函数
function add(a: number, b: number): number {
  return a + b
}

// 对象
const user: { name: string; age?: number } = { name: '菜甫' }
```

## interface vs type

```ts
// interface：对象形状，可声明合并、可 extends
interface User {
  readonly id: number
  name: string
  age?: number
}

interface VipUser extends User {
  level: number
}

// type：联合、交叉、元组、工具类型的载体
type ID = string | number
type Role = 'admin' | 'editor' | 'viewer'  // 字面量联合（推荐替代 enum）
type WithTime = User & { createdAt: Date } // 交叉
type Point = [number, number]              // 元组
```

选择经验：**对象结构用 interface，其余（联合/工具/复杂类型运算）用 type**，团队内保持一致即可。

## 泛型

```ts
// 泛型函数
function first<T>(arr: T[]): T | undefined {
  return arr[0]
}

// 泛型约束
function pluck<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const u = { name: 'hh', age: 3 }
pluck(u, 'name') // string，键名有检查
```

## 常用工具类型

| 工具类型 | 作用 |
| :--- | :--- |
| `Partial<T>` | 全部字段变可选（更新入参常用） |
| `Required<T>` | 全部字段变必选 |
| `Pick<T, K>` | 挑选字段 |
| `Omit<T, K>` | 排除字段 |
| `Record<K, V>` | 键值映射 |
| `ReturnType<F>` | 取函数返回类型 |
| `Awaited<T>` | 解开 Promise |

```ts
interface Article { title: string; desc: string; date: Date }

type Draft = Partial<Article>
type ArticleInput = Omit<Article, 'date'>
type ArticlesByCat = Record<string, Article[]>
```

## 类型收窄

```ts
function format(id: string | number) {
  if (typeof id === 'string') {
    return id.trim() // 此分支内 id: string
  }
  return id.toFixed(2) // 此分支内 id: number
}

// 判别联合：实战最常用的收窄方式
type Event =
  | { kind: 'click'; x: number }
  | { kind: 'key'; code: string }

function handle(e: Event) {
  switch (e.kind) {
    case 'click': console.log(e.x); break
    case 'key':   console.log(e.code); break
  }
}
```

## 常见问题

**Q：`any` 与 `unknown`？**
A：`any` 关闭检查（禁用优先级最高）；`unknown` 是安全顶类型，使用前必须收窄。外部数据一律 `unknown`。

**Q：`as` 断言什么时候能用？**
A：仅当你比编译器更了解类型时（如 DOM 查询）。断言是「告诉编译器闭嘴」，不是转换。

## 总结

TS 实践三原则：**禁用 any、数据入口用 unknown、接口字段 readonly 优先**。

## 相关知识

- [JavaScript 核心知识](/frontend/javascript-core)
- [Vue 3 基础](/frontend/vue3-basics)
