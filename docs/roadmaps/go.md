---
title: Go 入门到实战
description: 从环境配置到并发编程的 Go 系统学习路径。
date: 2026-12-17
category: Roadmaps
tags:
  - Go
  - 学习路线
type: tutorial
level: beginner
featured: true
---

# Go 入门到实战

目标：建立完整的 Go 工程能力——从写对语法到写出可靠的并发程序。

## 阶段一：环境与语法（第 1-2 周）

| # | 知识点 | 文章 | 状态 |
| :-- | :--- | :--- | :--- |
| 01 | 环境配置与 Modules | [Go 环境配置](/go/environment-setup) | ✅ |
| 02 | 基础语法与错误处理 | [Go 基础语法](/go/basic-syntax) | ✅ |
| 03 | 类型系统与零值 | [Go 数据类型](/go/data-types) | ✅ |

**阶段产出**：能独立写出带错误处理的命令行小工具。

## 阶段二：核心数据结构（第 3 周）

| # | 知识点 | 文章 | 状态 |
| :-- | :--- | :--- | :--- |
| 04 | 数组与切片（内存模型） | [Go 数组与切片](/go/arrays-and-slices) | ✅ |
| 05 | Map 与遍历语义 | [Go Map](/go/map) | ✅ |

**阶段产出**：理解「数组是值、切片是视图」，能避开共享底层数组的坑。

## 阶段三：并发编程（第 4-6 周）

| # | 知识点 | 文章 | 状态 |
| :-- | :--- | :--- | :--- |
| 06 | Goroutine 与 GMP | [Go Goroutine](/go/goroutine) | ✅ |
| 07 | Channel 与并发模式 | [Go Channel](/go/channel) | ✅ |

**阶段产出**：用 worker pool 模式实现并发任务处理器，`-race` 检查通过。

## 阶段四：工程实践（持续）

- [ ] 标准库深耕：`net/http`、`context`、`encoding/json`
- [ ] 测试：表驱动测试、`httptest`
- [ ] 项目结构：标准布局与接口设计
- [ ] 工程化：golangci-lint、Makefile

## 检验标准

- [ ] 能解释 slice 扩容与 map 并发问题
- [ ] 能用 channel 实现扇出/扇入
- [ ] 能排查 goroutine 泄漏
- [ ] 能独立完成一个 CLI 或 API 服务
