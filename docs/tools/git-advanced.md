---
title: Git 高级技巧
description: stash、cherry-pick、reflog、bisect 与 worktree 的实战场景。
date: 2026-12-17
category: Tools
tags:
  - Git
  - 高级
type: tutorial
level: intermediate
featured: false
---

# Git 高级技巧

## 内容简介

整理日常不常用但关键时刻能救命的 Git 功能：暂存现场、移植提交、找回误删、二分排查、多工作树。

## stash：暂存工作现场

```bash
git stash                      # 暂存当前改动（含未跟踪文件需 -u）
git stash push -u -m "WIP 搜索" # 带说明，含未跟踪文件
git stash list                 # 查看所有暂存
git stash pop                  # 恢复最近一次并删除记录
git stash apply stash@{1}      # 恢复指定暂存但保留记录
git stash drop stash@{0}       # 删除某个暂存
git stash clear                # 清空（危险）
```

典型场景：正在开发被打断，需要切到别的分支修紧急 bug。

```bash
git stash push -m "half done"
git switch main
# 修 bug、提交
git switch feat/search
git stash pop
```

## cherry-pick：移植单个提交

```bash
git cherry-pick <hash>          # 把某个提交应用到当前分支
git cherry-pick <hash1> <hash2> # 多个提交
git cherry-pick --continue      # 冲突解决后继续
git cherry-pick --abort         # 放弃
```

适用场景：

- 在 hotfix 分支修好的 bug 需要同步到 main 和 release 分支。
- 误提交到错误分支的提交，摘到正确分支。

注意：cherry-pick 会生成**新的提交 hash**——被摘的提交与原提交内容相同但独立存在。

## reflog：找回"丢失"的提交

```bash
git reflog                      # 查看 HEAD 的移动历史
git reflog show <branch>        # 某分支的重定位历史

# 找回被 reset --hard 丢弃的提交
git reset --hard <hash-from-reflog>
```

关键认知：**Git 几乎不真正删除提交**。`reset --hard`、删除分支、`rebase --abort` 都只是移动指针，原提交在 reflog 保留约 30-90 天（gc 清理前）。reflog 是最后的安全网。

## bisect：二分定位坏提交

```bash
git bisect start
git bisect bad                  # 当前提交有问题
git bisect good v1.0.0          # 已知好的版本
# Git 自动 checkout 中间提交，测试后告诉它：
git bisect good                 # 或 git bisect bad
# 重复直到定位到首个坏提交
git bisect reset                # 结束，回到原分支
```

自动化版本（有测试脚本时）：

```bash
git bisect start HEAD v1.0.0
git bisect run npm test         # 自动跑测试判断好坏
```

适用场景："这个 bug 之前没有，现在有了，但不知道哪次提交引入的"。

## worktree：多工作树并行

```bash
git worktree add ../hotfix main       # 在另一个目录开 main 的工作树
git worktree add ../review -b review  # 新建分支的工作树
git worktree list                     # 列出所有工作树
git worktree remove ../hotfix         # 移除
```

价值：同一仓库可以同时在多个目录 checkout 不同分支——正在 feature 分支开发，突然要紧急修 main，不必 stash 再切换，直接在另一个目录开 main 工作树。

## 其他实用命令

```bash
git blame <file>                # 每行最后修改者
git log -S"keyword" --oneline   # 搜索引入/删除某字符串的提交
git rev-list --count HEAD       # 统计提交数
git clean -nd                   # 预览将被删除的未跟踪文件（-f 真正删）
```

## 常见问题

**Q：stash pop 后冲突了？**
A：stash 记录不会自动删除（pop 失败时保留）。手动解决冲突后 `git add`，再 `git stash drop` 清理。

**Q：cherry-pick 和 rebase 的区别？**
A：cherry-pick 摘取**指定提交**到当前分支；rebase 是**整段提交序列**重新播放到新基点。

## 总结

记住几个"救命命令"：**reflog 找回误删、stash 暂存现场、bisect 二分排查、worktree 并行开工**。这些不常用，但用一次就能省几小时。

## 相关知识

- [Git 常用命令](/tools/git-commands)
- [Git Rebase 深入](/tools/git-rebase)
- [Git 冲突解决](/tools/git-conflicts)
