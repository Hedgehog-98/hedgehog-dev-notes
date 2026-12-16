---
title: Go Goroutine
description: goroutine 的本质：轻量级协程、调度模型与泄漏防范。
date: 2026-12-17
category: Go
tags:
  - Go
  - 并发
type: concept
level: intermediate
featured: true
---

# Go Goroutine

## 内容简介

goroutine 是 Go 并发的核心：由 runtime 调度的轻量级执行单元。本文覆盖启动方式、调度模型概览、生命周期管理与泄漏排查。

## 核心概念

```go
go doWork() // 一行即可启动

go func(x int) {
    fmt.Println(x)
}(42) // 注意传参
```

goroutine 与线程的区别：

| 维度 | 线程 | goroutine |
| :--- | :--- | :--- |
| 栈大小 | 固定 MB 级 | 初始约 2KB，按需增长 |
| 切换成本 | 内核态切换 | 用户态切换 |
| 数量级 | 数千 | 数十万可承受 |
| 调度方 | OS | Go runtime |

## 原理与实现：GMP 调度模型

runtime 用 G-M-P 三角色调度（概览级理解即可）：

- **G**：goroutine，携带栈与指令。
- **M**：OS 线程，真正执行 G。
- **P**：处理器，持有可运行 G 的队列；`GOMAXPROCS` 决定 P 的数量。

关键特性：M 阻塞（如系统调用）时，P 会移交其他 M，避免整体卡死。

## 示例代码：等待一组 goroutine

```go
var wg sync.WaitGroup
for i := 0; i < 5; i++ {
    wg.Add(1)
    go func(id int) {
        defer wg.Done()
        fmt.Println("worker", id)
    }(i)
}
wg.Wait()
```

## 常见问题：goroutine 泄漏

泄漏的典型模式：goroutine 阻塞在永远无人读取的 channel 上。

```go
// 错误示例：ch 无人接收，goroutine 永远阻塞
func leak() {
    ch := make(chan int)
    go func() {
        ch <- 1 // 阻塞
    }()
    return // 直接返回，goroutine 泄漏
}
```

防范手段：

1. 用带缓冲 channel 或 `select + default` 非阻塞发送。
2. 用 `context.Context` 传递取消信号。
3. 排查工具：`go test -race`、`runtime.NumGoroutine()` 监控、pprof goroutine profile。

## 常见问题

**Q：goroutine 之间如何共享数据？**
A：优先「用 channel 传递数据共享内存」；确需共享变量时用 `sync.Mutex` 保护，并跑 `-race` 验证。

**Q：如何限制并发数？**
A：带缓冲 channel 作信号量，或 `golang.org/x/sync/semaphore`（待验证 API 细节）。最简方式：

```go
sem := make(chan struct{}, 10) // 最多 10 个并发
for _, task := range tasks {
    sem <- struct{}{}
    go func(t Task) {
        defer func() { <-sem }()
        process(t)
    }(task)
}
```

## 总结

goroutine 便宜但不能无管理：**启动要配对退出**（WaitGroup / context），**共享要配对保护**（channel / mutex）。

## 相关知识

- [Go Channel](/go/channel)
- [Go Map](/go/map)
