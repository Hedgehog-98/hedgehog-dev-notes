---
title: JavaScript 核心知识
description: 类型与相等、作用域与闭包、this、原型链与异步模型。
date: 2026-12-17
category: Frontend
tags:
  - JavaScript
  - 核心
type: concept
level: intermediate
featured: true
---

# JavaScript 核心知识

## 内容简介

整理 JavaScript 面试与实战双高频的核心机制：类型系统、作用域闭包、this、原型与异步。

## 类型与相等

```js
typeof 1          // 'number'
typeof null       // 'object'（历史 bug，永远记住）
typeof []         // 'object' → 判数组用 Array.isArray()

NaN === NaN       // false → 判 NaN 用 Number.isNaN()
Object.is(NaN, NaN) // true

0.1 + 0.2 === 0.3 // false（IEEE 754 浮点）
Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON // true
```

**永远用 `===`**，除非刻意利用隐式转换。

## 作用域与闭包

```js
function counter() {
  let count = 0
  return () => ++count // 闭包：函数记住词法作用域
}

const inc = counter()
inc() // 1
inc() // 2
```

闭包的两大用途：封装私有状态、工厂函数。注意循环捕获问题已被 `let` 的块级作用域解决。

## this 指向

| 调用方式 | this 指向 |
| :--- | :--- |
| `obj.fn()` | obj |
| `fn()` | undefined（严格模式）/ window |
| `new Fn()` | 新实例 |
| `fn.call/apply/bind(x)` | x |
| 箭头函数 | 定义时的外层 this（不可绑定） |

```js
const obj = {
  name: 'hh',
  regular() { console.log(this.name) },   // 'hh'
  arrow: () => console.log(this?.name),   // undefined
}
```

**原则：对象方法用普通函数，回调与独立函数用箭头函数。**

## 原型链

```js
const arr = [1, 2]
Object.getPrototypeOf(arr) === Array.prototype       // true
Array.prototype.__proto__ === Object.prototype       // true
```

属性查找沿 `__proto__` 逐级上溯直到 `null`。`class` 是原型的语法糖，方法定义在 `.prototype` 上。

## 异步模型

```js
// Promise 链
fetchData()
  .then((d) => transform(d))
  .catch(handleError)
  .finally(cleanup)

// async/await（推荐）
async function load() {
  try {
    const d = await fetchData()
    return transform(d)
  } catch (e) {
    handleError(e)
  }
}

// 并行：Promise.all 一损俱损；allSettled 全量结果
const [a, b] = await Promise.all([fetchA(), fetchB()])
const results = await Promise.allSettled([riskyA(), riskyB()])
```

事件循环优先级：**同步代码 → microtask（Promise.then、queueMicrotask）→ macrotask（setTimeout、I/O）**。

## 常见问题

**Q：`==` 的隐性坑？**
A：`[] == false` 为 true、`null == undefined` 为 true。团队规范直接禁用 `==`（除 `x == null` 判空）。

**Q：`var` 与 `let/const`？**
A：`var` 函数作用域 + 变量提升；现代代码一律 `const`，需要重新赋值才 `let`。

**Q：深拷贝怎么做？**
A：`structuredClone(obj)`（现代标准）优先；含函数/Symbol 等特殊值时用成熟库（如 lodash.cloneDeep）。

## 总结

JS 核心五件套：**严格相等、闭包状态、this 规则、原型查找、事件循环**。

## 相关知识

- [CSS 布局](/frontend/css-layout)
- [TypeScript 基础](/frontend/typescript-basics)
