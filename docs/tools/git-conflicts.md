---
title: Git 冲突解决
description: 冲突产生的原因、解决流程、常见标记符号与预防策略。
date: 2026-12-17
category: Tools
tags:
  - Git
  - 冲突
  - 工具
type: troubleshooting
level: beginner
featured: false
---

# Git 冲突解决

## 内容简介

Git 冲突是协作开发的常态而非事故。本文给出标准解决流程与预防策略。

## 冲突如何产生

两个分支修改了**同一区域的同一批行**，Git 无法自动决定谁优先，就会在中止合并/变基并标记冲突。

## 标准解决流程

```bash
# 1. 冲突发生（以 rebase 为例）
git rebase origin/main
# CONFLICT (content): Merge conflict in src/app.ts

# 2. 查看冲突文件
git status   # both modified 列出全部冲突文件

# 3. 逐个编辑文件，处理冲突标记

# 4. 标记已解决
git add src/app.ts

# 5. 继续（或退出）
git rebase --continue
# 随时可以放弃：git rebase --abort（merge 用 git merge --abort）
```

## 读懂冲突标记

```text
<<<<<<< HEAD
当前分支的代码
=======
合入分支的代码
>>>>>>> feature/login
```

决策三选一：

1. **保留 ours（HEAD）**——当前分支版本正确。
2. **保留 theirs**——合入版本正确。
3. **两者融合**——多数业务冲突需要人工重写这一段，重点检查语义是否兼容，而不是只让代码"不报错"。

## 工具辅助

```bash
git mergetool                    # 配置的合并工具
code --merge <file>              # VS Code 三栏合并视图
```

VS Code 冲突视图的 `Accept Current / Incoming / Both` 按钮覆盖多数场景；融合场景仍在编辑器手工整理。

## 预防策略

| 策略 | 说明 |
| :--- | :--- |
| 小分支短周期 | 生命周期越短，漂移越小 |
| 勤同步 main | 特性分支每日 rebase/merge main |
| 拆分文件与模块 | 大文件是冲突温床 |
| 沟通 | 两人改同一文件时提前打招呼 |

## 常见问题

**Q：rebase 解决冲突很痛苦，要重复多遍？**
A：rebase 逐提交重放，同一冲突可能多次出现。`git rerere`（reuse recorded resolution）可记住解法自动复用：`git config --global rerere.enabled true`。

**Q：解决后怎么确认没破坏逻辑？**
A：冲突解决属于代码变更，必须重新跑构建与测试后再 `--continue`。

## 总结

冲突处理口诀：**status 找文件、读懂三行标记、解决后 add、continue 收尾；拿不准就 abort 回退**。

## 相关知识

- [Git 分支管理](/tools/git-branching)
- [Git 常用命令](/tools/git-commands)
