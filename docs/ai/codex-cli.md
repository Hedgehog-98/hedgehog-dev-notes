---
title: Codex CLI 实战
description: Codex CLI 的安装配置、审批模式、上下文管理与中转网关配置要点。
date: 2026-12-17
category: AI
tags:
  - AI
  - Codex
  - CLI
type: tutorial
level: intermediate
featured: true
---

# Codex CLI 实战

## 内容简介

Codex CLI 是运行在终端的 AI 编程 Agent：能读写文件、执行命令、跨文件重构。本文记录安装配置、审批模式与实战中的关键经验。

> **版本说明**：本文基于 Codex CLI 0.149.x（2026-09 参考版本），配置可能随版本调整，以官方文档为准。

## 安装与配置

```bash
# 安装（Node 环境）
npm install -g @openai/codex

# 验证
codex --version
```

配置文件位于 `~/.codex/config.toml`。典型配置：

```toml
model_provider = "custom"
model = "gpt-5.6-sol"

[model_providers.custom]
name = "custom"
base_url = "https://your-gateway.example.com/v1"
env_key = "CODEX_API_KEY"
wire_api = "responses"
```

**中转网关场景**：若使用第三方中转，需确认是否透传 `usage.input_tokens_details.cached_tokens`——否则不能按官方 prompt caching 的折扣价估算成本。

## 文件打开器配置

让代码引用用 VSCode 打开而非 Finder：

```toml
# ~/.codex/config.toml
file_opener = "vscode"
```

前提是 `which code` 能找到命令（VSCode 命令面板 → "Shell Command: Install 'code' command in PATH"）。

## 常用命令

```bash
codex                          # 交互式会话
codex exec "task description"  # 单次执行（非交互）
codex exec -s read-only "..."  # 只读模式调研，不改文件
codex fork --last              # 从最近会话分叉
codex -C <dir>                 # 在指定目录运行
codex resume <thread-id>       # 恢复会话
codex queue --thread <id> --message "..."  # 插队消息到已有会话
```

## 审批模式

| 模式 | 行为 | 适用 |
| :--- | :--- | :--- |
| suggest | 只建议，需人工确认每个改动 | 保守、学习阶段 |
| auto-edit | 自动改文件，命令需确认 | 日常开发推荐 |
| full-auto | 全自动（改文件 + 执行命令） | 沙箱环境、可信任务 |

**建议**：日常开发用 `auto-edit`；`full-auto` 仅在隔离环境或明确可信的任务中使用。

## 多任务隔离（0.149.x 实测）

关键认知：**`fork` 只复制对话上下文，不隔离文件**。文件隔离必须用 git worktree：

```bash
# Codex 自带 worktree 目录：~/.codex/worktrees/<hash>/<repo>
codex fork --last -C <worktree-dir>
codex -C <worktree-dir>

# 给已有会话插任务
codex queue --thread <id> --message "继续做 XX"
```

适用场景：同时推进多个任务，避免 AI 在不同任务间互相污染文件。

## 会话历史

```
~/.codex/sessions/YYYY/MM/DD/rollout-*.jsonl
```

按日期组织，可用于回溯与审计。

## 实战经验

1. **先给上下文再下任务**：`codex exec -s read-only "分析这个项目的鉴权流程"` 比直接改代码更可靠。
2. **小步提交**：让 AI 每完成一个可验证单元就停下来，人工跑测试后再继续。
3. **明确技术栈版本**：提示词里写"Vue 3.4 + TypeScript 5.x"，避免生成过时写法。
4. **成本敏感场景**：确认网关返回真实 token 用量，不要默认按官方缓存折扣估算。

## 常见问题

**Q：codex 和 claude code 怎么选？**
A：看模型与生态偏好。两者能力相近，差异主要在模型特性与工具调用风格。实践中可以同时配置，按任务切换。

**Q：`responses` 和 `chat_completions` wire_api 怎么选？**
A：`store: false`（服务端不留存上下文、每轮全量重发历史）对应 Responses API 的 `wire_api = "responses"`。若中转网关只兼容 Chat Completions，需切到 `chat_completions`。

## 总结

Codex CLI 的价值在**终端原生的文件/命令操作能力**。掌握配置、审批模式与 worktree 隔离，就能安全地让它承担跨文件重构类任务。

## 相关知识

- [AI 编程工具全景](/ai/tools-overview)
- [Claude Code 实战](/ai/claude-code)
- [提示词工程](/ai/prompt-engineering)
