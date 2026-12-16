---
title: Go Channel
description: channel 的方向、缓冲、select 与并发编排模式。
date: 2026-12-17
category: Go
tags:
  - Go
  - 并发
  - Channel
type: concept
level: intermediate
featured: false
---

# Go Channel

## 内容简介

channel 是 goroutine 之间通信的首选方式。本文整理 channel 的类型、收发规则、select 多路复用与常用并发模式。

## 核心概念

```go
// 无缓冲：发送阻塞直到有接收者
ch := make(chan int)

// 有缓冲：缓冲未满时发送不阻塞
buf := make(chan int, 10)

// 单向 channel（函数签名中约束方向）
func produce(out chan<- int) { out <- 1 }
func consume(in <-chan int)  { <-in }
```

收发规则速查：

| 操作 | 无缓冲 | 有缓冲 |
| :--- | :--- | :--- |
| 发送 | 阻塞到接收者就绪 | 缓冲未满不阻塞 |
| 接收 | 阻塞到发送者就绪 | 缓冲有数据不阻塞 |
| 关闭后接收 | 立即返回零值，ok=false | 同左 |
| 向已关闭 channel 发送 | **panic** | **panic** |
| 关闭 nil channel | panic | panic |

## 示例代码

### select 多路复用

```go
select {
case v := <-ch1:
    fmt.Println("ch1:", v)
case ch2 <- x:
    fmt.Println("sent to ch2")
case <-time.After(time.Second):
    fmt.Println("timeout")
default:
    fmt.Println("no ready case")
}
```

### 超时控制

```go
select {
case result := <-workerCh:
    use(result)
case <-time.After(2 * time.Second):
    log.Println("worker timeout")
}
```

### 常用模式：扇出/扇入、done 信号

```go
done := make(chan struct{})
go worker(done)
<-done // 等待 worker 完成
```

## 关闭 channel 的约定

**由发送方关闭，接收方不关闭。**

关闭是广播信号：所有接收者都能感知。只在「通知多个接收者结束」或 range 遍历结束时才需要 close；大多数场景 GC 会自动回收未关闭的 channel，不需要为了释放而 close。

## 常见问题

**Q：channel 是线程安全的吗？**
A：是，channel 本身的收发是并发安全的，这正是它替代锁的场合。

**Q：nil channel 有什么行为？**
A：收发都永久阻塞。可用于 `select` 中「禁用」某个分支：

```go
var ch chan int // nil
select {
case <-ch: // 永远不会选中
}
```

## 总结

channel 的心智模型：**无缓冲 = 同步交接，有缓冲 = 小队列；close 是广播；发送方负责关闭**。

## 相关知识

- [Go Goroutine](/go/goroutine)
- [Go Map](/go/map)
