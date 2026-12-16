---
title: MCP 协议入门
description: Model Context Protocol 的核心概念、通信机制与配置实践。
date: 2026-12-17
category: AI
tags:
  - AI
  - MCP
  - 协议
type: concept
level: intermediate
featured: false
---

# MCP 协议入门

## 内容简介

MCP（Model Context Protocol）是连接 AI 应用与外部工具/数据的开放协议。它让 Claude Code、Cursor 等客户端能以统一方式访问文件系统、数据库、第三方服务。

## 为什么需要 MCP

没有 MCP 时，每个 AI 客户端都要为每个工具写一遍集成代码（N×M 问题）。MCP 定义统一协议后：

```text
工具开发者：实现一次 MCP Server → 所有支持 MCP 的客户端都能用
AI 客户端：实现一次 MCP Client → 能接入所有 MCP Server
```

## 核心概念

| 角色 | 说明 | 例子 |
| :--- | :--- | :--- |
| Host | AI 应用（发起请求） | Claude Code、Cursor、Claude Desktop |
| Client | Host 内的协议客户端 | 每个 Server 对应一个 Client 实例 |
| Server | 暴露能力的程序 | 文件系统 Server、GitHub Server |

Server 可提供三类能力：

| 能力 | 说明 | 例子 |
| :--- | :--- | :--- |
| Tools | 可调用的函数（模型决定何时调用） | 读取文件、创建 Issue |
| Resources | 可读取的数据源（应用决定何时加载） | 文件内容、数据库记录 |
| Prompts | 预定义的提示词模板 | 代码审查模板 |

## 通信机制

MCP 使用 JSON-RPC 2.0 消息格式，主要有两种传输方式：

- **stdio**：客户端启动 Server 进程，通过标准输入输出通信。本地工具常用。
- **HTTP/SSE**：远程 Server，通过 HTTP POST + Server-Sent Events 通信。

典型配置（以 stdio 为例）：

```json
{
  "mcpServers": {
    "my-server": {
      "command": "node",
      "args": ["/path/to/server.js"],
      "env": { "API_KEY": "xxx" }
    }
  }
}
```

在 WorkBuddy 中，MCP 配置位于 `~/.workbuddy/mcp.json`；Codex CLI 用 `~/.codex/config.toml`。

## 常用 Server 类型

| 类型 | 提供的能力 |
| :--- | :--- |
| 文件系统 | 读写、搜索本地文件 |
| Git/GitHub | 仓库操作、Issue、PR |
| 数据库 | 查询表结构、执行 SQL |
| 浏览器 | 页面操作、截图 |
| 设计工具 | 读取设计稿、导出资源 |

## 配置实践要点

1. **环境变量**：密钥通过 `env` 注入，不要硬编码在参数里。
2. **工具可见性**：WorkBuddy 的 MCP 工具在会话启动时加载——改完配置（如启用被 disabled 的 server）需**重启会话**才会暴露新工具。
3. **权限边界**：MCP Server 通常能以你的身份操作外部系统（发消息、改文件）——只授权可信来源的 Server。
4. **stdio 排障**：检查启动脚本路径、Python/Node 解释器、`.env` 登录态是否齐全。

## 常见问题

**Q：MCP 和函数调用（Function Calling）的区别？**
A：Function Calling 是模型能力（模型输出结构化调用请求）；MCP 是**协议标准**（统一工具如何被发现、描述、调用）。MCP 底层通常用 Function Calling 实现。

**Q：为什么配置好了工具不可见？**
A：① 配置里 `"disabled": true`；② 会话未重启；③ Server 启动失败（路径/依赖/凭证）。按此顺序排查。

## 总结

MCP 解决的是**工具集成的标准化**问题。理解 Host/Client/Server 三层与 Tools/Resources/Prompts 三类能力，就能看懂大多数 MCP 配置与文档。

## 相关知识

- [AI 编程工具全景](/ai/tools-overview)
- [Codex CLI 实战](/ai/codex-cli)
- [AI 辅助开发工作流](/ai/workflow)
