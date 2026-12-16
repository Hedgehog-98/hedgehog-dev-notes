---
title: Git 分支管理
description: 分支操作命令与团队分支模型（feature 分支 + PR 流程）。
date: 2026-12-17
category: Tools
tags:
  - Git
  - 分支
  - 工具
type: concept
level: beginner
featured: false
---

# Git 分支管理

## 内容简介

整理分支操作命令与一套可落地的团队分支模型。

## 分支操作命令

```bash
git branch                  # 本地分支列表
git branch -a               # 含远程分支
git switch -c feat/login    # 创建并切换（推荐写法）
git switch main             # 切换
git branch -d feat/login    # 删除（已合并）
git branch -D feat/login    # 强制删除
git push origin --delete feat/login  # 删除远程分支

# 把 main 最新改动带进当前特性分支
git fetch origin
git rebase origin/main      # 或 git merge origin/main（按团队约定）
```

## 团队分支模型（本库采用）

```text
main          ────●────●────●────→   稳定可发布，受保护
                  ↑         ↑
feature/*    ──●──┘   ──●───┘            功能开发，PR 合入
fix/*             ──●──                    缺陷修复，PR 合入
```

| 分支 | 命名 | 生命周期 |
| :--- | :--- | :--- |
| `main` | 固定 | 永久，受保护，只接受 PR |
| 功能分支 | `feat/短描述` | 功能完成即删 |
| 修复分支 | `fix/短描述` | 合入即删 |

约定：

1. 一个分支只做一件事，生命周期尽量短（≤3 天为宜）。
2. 分支从最新 `main` 切出；合入前 rebase 或 merge main 解决冲突。
3. 所有改动通过 Pull Request 合入，至少一人 review。

## rebase 与 merge 的选择

```bash
# merge：保留真实历史，产生合并提交
git merge origin/main

# rebase：线性历史，改写本分支提交
git rebase origin/main
```

原则：**自己的、未共享的特性分支可以 rebase；已推送共享的分支只 merge**。团队二选一并写进规范。

## 常见问题

**Q：rebase 冲突太多怎么办？**
A：`git rebase --abort` 安全退出；或改用 merge。长期方案是缩小分支生命周期、勤同步 main。

**Q：误删了分支？**
A：`git reflog` 找到分支头提交号，`git switch -c feat/login <hash>` 恢复。

## 总结

分支管理的本质是**同步频率**：小步快跑、频繁同步 main、及时删除已合分支。

## 相关知识

- [Git 常用命令](/tools/git-commands)
- [Git 冲突解决](/tools/git-conflicts)
- [GitHub 工作流](/tools/github-workflow)
