---
title: Go 数据类型
description: Go 基本类型、复合类型与类型转换规则整理。
date: 2026-12-17
category: Go
tags:
  - Go
  - 基础
  - 数据类型
type: concept
level: beginner
featured: false
---

# Go 数据类型

## 内容简介

梳理 Go 的类型系统：基本类型、零值规则、类型转换与常用复合类型，避免开发中因类型问题踩坑。

## 基本类型

| 类别 | 类型 | 零值 |
| :--- | :--- | :--- |
| 整数 | `int` `int8` `int16` `int32` `int64` 及对应 `uint` 系列 | `0` |
| 浮点 | `float32` `float64` | `0` |
| 布尔 | `bool` | `false` |
| 字符串 | `string` | `""` |
| 复数 | `complex64` `complex128` | `0` |

## 零值可用（Zero Value）

Go 的变量声明后必有零值，不存在「未初始化」状态：

```go
var i int      // 0
var s string   // ""
var f float64  // 0
var b bool     // false
```

## 类型转换

Go 没有隐式类型转换，必须显式：

```go
i := 42
f := float64(i)   // int -> float64
u := uint(f)      // float64 -> uint
s := strconv.Itoa(i)  // int -> string
n, err := strconv.Atoi("123") // string -> int
```

字符串与字节切片互转：

```go
b := []byte("hello")
s := string(b)
```

## 复合类型一览

- **数组**：固定长度 `[5]int`，值类型。见 [Go 数组与切片](/go/arrays-and-slices)。
- **切片**：动态数组，引用语义。
- **Map**：哈希表。见 [Go Map](/go/map)。
- **struct**：字段集合，Go 的「类」。
- **interface**：方法签名集合，见并发篇后续文章。

## rune 与 byte

```go
s := "你好"
fmt.Println(len(s))          // 6（字节数）
fmt.Println(len([]rune(s)))  // 2（字符数）
```

- `byte` = `uint8`，处理原始字节。
- `rune` = `int32`，表示一个 Unicode 码点。遍历中文/Emoji 必须用 `for range` 或 `[]rune`。

## 常见问题

**Q：`int` 和 `int64` 一样吗？**
A：在 64 位平台 `int` 为 64 位，但二者是不同类型，混用需显式转换。

**Q：字符串可以直接下标修改吗？**
A：不可以，`string` 不可变；需转 `[]byte` 或 `[]rune` 修改后再转回。

## 总结

Go 类型系统的三个关键词：**显式转换、零值可用、rune 处理中文**。

## 相关知识

- [Go 基础语法](/go/basic-syntax)
- [Go 数组与切片](/go/arrays-and-slices)
