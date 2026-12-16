---
title: Go 基础语法
description: Go 语言基础语法速览：变量、常量、控制流、函数与错误处理。
date: 2026-12-17
category: Go
tags:
  - Go
  - 基础
type: tutorial
level: beginner
featured: false
---

# Go 基础语法

## 内容简介

整理 Go 最常用的基础语法要素：声明、控制流、函数与错误处理，作为日常开发的速查手册。

## 变量与常量

```go
// 显式声明
var name string = "hedgehog"

// 类型推断
var age = 3

// 短声明（仅函数内）
city := "Guangzhou"

// 常量
const Pi = 3.14159
```

## 基本控制流

### if

```go
if n := len(city); n > 5 {
    fmt.Println("长名称")
} else {
    fmt.Println("短名称")
}
```

### for（Go 唯一的循环关键字）

```go
// 经典三段式
for i := 0; i < 5; i++ { }

// 类 while
for x < 10 { x++ }

// 无限循环
for { break }
```

### switch

```go
switch lang {
case "go":
    fmt.Println("Gopher")
case "php":
    fmt.Println("PHPer")
default:
    fmt.Println("other")
}
```

## 函数

```go
// 多返回值
func divide(a, b int) (int, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}

// 可变参数
func sum(nums ...int) int {
    total := 0
    for _, n := range nums {
        total += n
    }
    return total
}
```

## 错误处理惯例

Go 用返回值表达错误，不用异常：

```go
result, err := divide(10, 0)
if err != nil {
    log.Fatalf("divide failed: %v", err)
}
fmt.Println(result)
```

要点：

- `error` 永远是最后一个返回值。
- 不要忽略 `err`（`_` 只用于明确不需要的场景）。
- 需要上下文时用 `fmt.Errorf("...: %w", err)` 包装错误。

## 常见问题

**Q：`:=` 和 `var` 的区别？**
A：`:=` 只能在函数内使用且必须左侧有新变量；`var` 可用于包级声明。

**Q：Go 有三元运算符吗？**
A：没有，必须写完整 `if/else`。

## 总结

Go 的语法刻意保持精简：一种循环、显式错误处理、类型推断友好。掌握本页内容即可读懂大部分 Go 代码。

## 相关知识

- [Go 数据类型](/go/data-types)
- [Go 数组与切片](/go/arrays-and-slices)
