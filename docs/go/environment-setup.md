---
title: Go 环境配置
description: 从零配置 Go 开发环境：安装、GOPATH、Go Modules 与编辑器设置。
date: 2026-12-17
category: Go
tags:
  - Go
  - 环境配置
type: tutorial
level: beginner
featured: true
---

# Go 环境配置

## 内容简介

本文记录 Go 开发环境的完整配置流程：安装 Go、理解工作区结构、启用 Go Modules，以及编辑器的基础设置。适用于 macOS 与常见 Unix 环境。

## 核心概念

Go 的开发环境由三部分组成：

1. **Go 工具链**：编译器、格式化工具、测试工具的集合。
2. **Go Modules**：官方依赖管理系统（Go 1.16+ 默认开启）。
3. **编辑器支持**：gopls 语言服务器提供补全、跳转与重构。

## 安装

### macOS（Homebrew）

```bash
brew install go
```

### 验证安装

```bash
go version
# go version go1.23.x darwin/arm64（版本以实际为准）
```

## 关键环境变量

```bash
go env GOPATH   # 工作区目录，默认 ~/go
go env GOROOT   # Go 安装目录
go env GOPROXY  # 模块代理，国内常用 https://goproxy.cn
```

国内网络环境建议设置模块代理：

```bash
go env -w GOPROXY=https://goproxy.cn,direct
```

## 创建第一个模块

```bash
mkdir hello && cd hello
go mod init example.com/hello
```

生成 `go.mod`：

```go
module example.com/hello

go 1.23
```

## 常用命令速查

| 命令 | 作用 |
| :--- | :--- |
| `go run main.go` | 编译并运行 |
| `go build ./...` | 编译当前模块全部包 |
| `go test ./...` | 运行全部测试 |
| `go fmt ./...` | 格式化代码 |
| `go get <pkg>` | 添加依赖 |
| `go mod tidy` | 清理未使用的依赖 |

## 常见问题

**Q：GOPATH 还重要吗？**
A：启用 Modules 后，项目可以放在任意目录，不再强制放在 `GOPATH/src` 下。`GOPATH` 主要用作依赖缓存目录（`~/go/pkg/mod`）。

**Q：`go env -w` 写到哪里了？**
A：写入 `$HOME/Library/Application Support/go/env`（macOS），可用 `go env GOENV` 查看路径。

## 总结

环境配置的核心是：装好工具链 → 设置模块代理 → 用 `go mod init` 管理项目。之后所有依赖操作都通过 Modules 完成，不需要手工管理 `vendor` 目录。

## 相关知识

- [Go 基础语法](/go/basic-syntax)
- [Go 学习路线](/roadmaps/go)
