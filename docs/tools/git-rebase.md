---
title: Git Rebase 深入
description: rebase 的工作原理、交互式变基整理提交、与 merge 的取舍及冲突处理。
date: 2026-12-17
category: Tools
tags:
  - Git
  - rebase
type: concept
level: intermediate
featured: true
---

# Git Rebase 深入

## 内容简介

rebase 是"把当前分支的提交重新播放到另一个基点之上"，目的是得到线性、干净的历史。它是 Git 里最强大也最容易误用的命令之一。

## 原理

```text
变基前：
main:    A──B──C
              \
feature:       D──E

变基后（git rebase main）：
main:    A──B──C
                  \
feature:           D'──E'
```

D'、E' 是**新的提交对象**（hash 变了），内容可能与 D、E 相同。这就是"改写历史"的含义。

## 基础用法

```bash
# 把当前分支变基到 main 最新
git fetch origin
git rebase origin/main

# 变基到指定提交
git rebase <hash>

# 变基某段提交到另一分支
git rebase --onto <newbase> <upstream> <branch>
```

## 交互式变基：整理提交

```bash
git rebase -i HEAD~5   # 改写最近 5 个提交
```

编辑器打开后每行是一个提交，可改前面的命令：

```text
pick a1b2c3d feat: 添加登录
squash e4f5g6h fix: 修个 typo        # 合并到上一个提交
reword i7j8k9l feat: 加搜索          # 只改提交信息
edit   m1n2o3p refactor: 重构工具函数  # 停下来修改内容
drop   q4r5s6t WIP                  # 丢弃
```

常用操作：

| 命令 | 作用 |
| :--- | :--- |
| `pick` | 保留提交 |
| `squash` | 合并到前一个提交（保留信息供编辑） |
| `fixup` | 合并到前一个提交（丢弃本提交信息） |
| `reword` | 改提交信息 |
| `edit` | 暂停以便修改内容 |
| `drop` | 删除提交 |

**提交前整理自己的 WIP 提交**是交互式变基最经典的用途。

## 冲突处理

```bash
git rebase origin/main
# CONFLICT: 冲突了，编辑文件解决

git add <file>
git rebase --continue     # 继续
# 或
git rebase --skip         # 跳过当前提交
# 或
git rebase --abort        # 完全放弃，回到变基前
```

变基冲突可能重复出现多次（逐个提交重放）——这是它比 merge 麻烦的地方。开启 `rerere` 可复用已解决过的冲突：

```bash
git config --global rerere.enabled true
```

## rebase vs merge

| 维度 | merge | rebase |
| :--- | :--- | :--- |
| 历史 | 保留真实脉络，有合并提交 | 线性，干净 |
| 安全性 | 不改已有提交 | 改写提交 hash |
| 冲突 | 一次解决完 | 可能逐个提交重复解决 |
| 适用 | 已共享的分支、公共分支 | 自己的、未推送的特性分支 |

**铁律**：**不要对已推送且他人可能在用的分支 rebase**。改写后的历史会让所有基于旧提交工作的人陷入混乱。

如果必须强推自己的分支，用更安全的选项：

```bash
git push --force-with-lease  # 若远端有你不了解的更新则拒绝强推
```

## pull 的 rebase 模式

```bash
git pull --rebase   # 拉取后把本地提交变基到远端之上
```

一劳永逸配置：

```bash
git config --global pull.rebase true
```

## 常见问题

**Q：rebase 中途后悔了？**
A：`git rebase --abort` 无条件回到变基前状态，已解决的冲突会丢弃——这是安全网。

**Q：变基后本地与远端分叉了？**
A：说明你 rebase 了一个已推送的分支。只影响你自己时用 `--force-with-lease`；若他人已基于它工作，应改用 merge 并沟通。

## 总结

rebase 心法：**只对自己未共享的分支用，目的是整理历史；共享分支只 merge**。不确定时用 `--abort` 退出，比强推安全得多。

## 相关知识

- [Git 常用命令](/tools/git-commands)
- [Git 分支管理](/tools/git-branching)
- [Git 冲突解决](/tools/git-conflicts)
