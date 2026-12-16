---
title: Claude Code 实战
description: Claude Code 的配置、模型同步坑、文件操作与团队协作实践。
date: 2026-12-17
category: AI
tags:
  - AI
  - Claude Code
  - VS Code
type: tutorial
level: intermediate
featured: false
---

# Claude Code 实战

## 内容简介

Claude Code 是 Anthropic 的终端编程 Agent，也提供 VS Code 扩展。本文记录配置要点与实战中高频踩坑，尤其是模型配置一致性问题。

> **时效提醒**：工具迭代快，配置项与模型名以官方文档为准。

## 安装

```bash
# 终端版本
npm install -g @anthropic-ai/claude-code

# VS Code 扩展：在扩展市场搜索 Claude Code 安装
```

## VS Code 扩展配置

配置文件：`~/Library/Application Support/Code/User/settings.json`（macOS）。

```json
{
  "ANTHROPIC_BASE_URL": "https://your-endpoint.example.com/api/anthropic",
  "ANTHROPIC_AUTH_TOKEN": "your-token",
  "ANTHROPIC_MODEL": "glm-4.6",
  "ANTHROPIC_SMALL_FAST_MODEL": "glm-4.6"
}
```

### 关键坑：模型配置必须同步

`claudeCode.selectedModel`（VS Code UI 里选的模型）会**覆盖** `ANTHROPIC_MODEL`。两者不一致会导致网关路由异常。

**真实案例**：把 `selectedModel` 设成 `DeepSeek-V3.2` 但 `ANTHROPIC_MODEL` 仍是 `glm-4.6`，结果连纯文本请求都报：

```text
400 Model do not support image input
```

**结论**：改 VS Code 里的 Claude Code 模型时，`selectedModel` 与 `ANTHROPIC_MODEL` **必须同步改**。

### 纯文本模型限制

部分兼容端点上的模型（如 glm-4.6、DeepSeek-V3.2）不支持图片输入。需要截图/视觉理解时，必须切换到支持多模态的端点或模型。

## 安全建议

`ANTHROPIC_AUTH_TOKEN` 明文写在 settings.json 有泄露风险。建议改由 shell 环境注入：

```bash
# ~/.zshrc
export ANTHROPIC_AUTH_TOKEN="your-token"
```

## 常用能力

| 能力 | 说明 |
| :--- | :--- |
| 跨文件编辑 | 理解整个代码库后批量修改 |
| 命令执行 | 运行构建、测试、git 命令 |
| 上下文引用 | `@file` 引用具体文件，`@directory` 引用目录 |
| Plan 模式 | 先出方案再执行，适合大改动 |
| Hooks | 在特定事件前后自动执行脚本 |

## 实战经验

1. **大改动先用 Plan 模式**：让 AI 先输出方案，人工确认后再执行，避免方向错误。
2. **给明确边界**：指定"只改 src/components 下的文件，不要动配置"，减少越界修改。
3. **Hooks 做质量门禁**：配置在编辑后自动跑 formatter/lint，AI 产出自动规范化。
4. **注意模型能力差异**：纯文本模型无法读截图，涉及视觉任务要提前切换。

## 常见问题

**Q：Claude Code 和 Codex CLI 能同时用吗？**
A：可以，配置相互独立（不同的配置文件与端点）。按任务特性切换即可。

**Q：为什么有时报模型不支持图片？**
A：① 当前模型是纯文本模型；② `selectedModel` 与环境变量不一致导致路由到了错误模型。按上文"模型同步"排查。

## 总结

Claude Code 的核心是使用体验与编辑集成。**配置一致性（UI 模型 = 环境变量模型）是最容易踩的坑**，改配置时务必两边同步。

## 相关知识

- [AI 编程工具全景](/ai/tools-overview)
- [Codex CLI 实战](/ai/codex-cli)
- [提示词工程](/ai/prompt-engineering)
