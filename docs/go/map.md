---
title: Go Map
description: Map 的基本用法、遍历语义、并发安全与常见陷阱。
date: 2026-12-17
category: Go
tags:
  - Go
  - Map
type: concept
level: beginner
featured: false
---

# Go Map

## 内容简介

整理 Go map 的核心用法：创建与读写、遍历的无序语义、并发限制与替代方案。

## 核心概念

```go
// 创建
m := map[string]int{"a": 1}
m2 := make(map[string]int, 8) // 预设容量减少扩容

// 读写
m["b"] = 2
v := m["a"]      // 不存在时返回零值 0

// 存在性检查（comma-ok）
v, ok := m["x"]
if !ok {
    fmt.Println("key 不存在")
}

// 删除
delete(m, "a")
```

## 遍历是无序的

```go
for k, v := range m {
    fmt.Println(k, v)
}
```

**每次运行的遍历顺序可能不同**——这是语言规范刻意随机化的设计，防止依赖遍历顺序。需要有序输出时，先排序 key：

```go
keys := make([]string, 0, len(m))
for k := range m {
    keys = append(keys, k)
}
sort.Strings(keys)
for _, k := range keys {
    fmt.Println(k, m[k])
}
```

## 并发不安全

map 在并发读写时会直接 `fatal error: concurrent map read and map write`（不可 recover）。

并发场景的替代方案：

| 方案 | 适用场景 |
| :--- | :--- |
| `sync.Mutex` + map | 通用读写互斥 |
| `sync.RWMutex` + map | 读多写少 |
| `sync.Map` | key 集合稳定、读远多于写的特殊场景 |

```go
var mu sync.Mutex
mu.Lock()
m["k"] = 1
mu.Unlock()
```

## 常见问题

**Q：map 的 value 是结构体时能直接改字段吗？**
A：不能，`m["k"].field = x` 编译错误（map 元素不可寻址）。应整体替换：`m["k"] = newValue`，或存指针 `map[string]*T`。

**Q：nil map 能读吗？**
A：能读（返回零值），不能写——写入会 panic。声明后必须 `make` 才能写入。

## 总结

map 三要点：**读零值安全、遍历无序、并发需要锁**。

## 相关知识

- [Go 数组与切片](/go/arrays-and-slices)
- [Go Goroutine](/go/goroutine)
