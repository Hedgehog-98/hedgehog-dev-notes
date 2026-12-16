---
title: Git 常用命令
description: 日常高频 Git 命令速查：提交、撤销、查看历史与暂存。
date: 2026-12-17
category: Tools
tags:
  - Git
  - 工具
type: tutorial
level: beginner
featured: true
---

# Git 常用命令

## 内容简介

按「写代码的一天」的时间线整理 Git 高频命令，可直接作为桌面速查表。

## 基础配置

```bash
git config --global user.name "panjunfu"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

## 日常提交循环

```bash
git status                 # 看状态（第一步永远是它）
git diff                   # 未暂存的改动
git diff --staged          # 已暂存的改动
git add <file>             # 暂存指定文件
git add -p                 # 交互式选择性暂存（推荐）
git commit -m "feat: xxx"  # 提交
```

## 查看历史

```bash
git log --oneline -10          # 单行最近 10 条
git log --oneline --graph --all  # 分支图
git show <commit>              # 某次提交详情
git blame <file>               # 每行最后修改人
```

## 撤销操作（按危险度递增）

```bash
# 撤销工作区改动（未 add）
git restore <file>

# 撤销暂存（已 add，未 commit）
git restore --staged <file>

# 修改最后一次提交（追加文件或改 message，未推送时用）
git commit --amend

# 回退提交，保留改动在工作区（最常用）
git reset --soft HEAD~1   # 保留暂存
git reset HEAD~1          # 保留改动，取消暂存

# 彻底丢弃（危险：改动不可恢复）
git reset --hard HEAD~1

# 用一次新提交抵消历史提交（已推送时唯一安全选择）
git revert <commit>
```

## 暂存工作现场

```bash
git stash            # 收起当前改动
git stash pop        # 恢复最近一次
git stash list       # 所有 stash
git stash apply stash@{1}  # 恢复指定 stash
```

## 标签

```bash
git tag v1.0.0                 # 轻量标签
git tag -a v1.0.0 -m "release" # 附注标签
git push origin v1.0.0         # 推送标签
```

## 常见问题

**Q：`reset --hard` 之后还能找回吗？**
A：未过期（默认 30 天）可以：`git reflog` 找到提交号后 `git reset --hard <hash>`。reflog 是最后的安全网。

**Q：`--amend` 什么时候不能用？**
A：提交已推送到共享分支后不要 amend，会制造分叉；改用新提交或 revert。

## 总结

日常循环就是 `status → add(-p) → commit`；撤销先想「推没推送」：**没推用 reset，推了用 revert**。

## 相关知识

- [Git 分支管理](/tools/git-branching)
- [Git 冲突解决](/tools/git-conflicts)
