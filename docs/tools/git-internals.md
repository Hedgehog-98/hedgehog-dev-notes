---
title: Git 内部原理
description: 对象模型、引用、暂存区与提交图谱——理解 Git 为什么这样设计。
date: 2026-12-17
category: Tools
tags:
  - Git
  - 原理
type: concept
level: advanced
featured: false
---

# Git 内部原理

## 内容简介

会用 Git 和懂 Git 是两回事。理解对象模型与引用机制后，很多"诡异现象"（reflog 能找回提交、branch 只是指针、reset 的三种模式）都会变得理所当然。

## 对象模型

Git 是一个**内容寻址的文件系统**，核心只有四种对象，全部存放在 `.git/objects/`：

| 类型 | 内容 | 产生时机 |
| :--- | :--- | :--- |
| blob | 文件内容（不含文件名） | `git add` |
| tree | 目录结构（记录文件名 → blob/tree 的映射） | `git add` / commit |
| commit | 指向一个 tree + 父提交 + 作者/信息 | `git commit` |
| tag | 指向某个 commit 的命名引用 | `git tag` |

所有对象用 SHA-1 哈希命名（前 2 位作目录名，其余作文件名）：

```bash
echo "hello" | git hash-object --stdin
# ce013625030ba8dba906f756967f9e9ca394464a

git cat-file -p <hash>          # 查看对象内容
git cat-file -t <hash>          # 查看对象类型
```

**内容相同 → hash 相同 → 只存一份**——这是 Git 高效存储的基础。

## 提交图谱

```text
commit C3
├── tree → 根目录快照
├── parent → commit C2
└── author/committer/message
```

每个 commit 是一棵**完整的项目快照**（通过 tree 递归），不是差异。差异是展示时临时计算的（`git diff`）。

```bash
git cat-file -p HEAD            # 看提交对象结构
git ls-tree HEAD                # 看 tree 内容
```

## 引用（refs）

分支和标签本质都是**指向 commit 的可变指针**：

```bash
cat .git/refs/heads/main        # 文件内容就是 commit hash
git show-ref                    # 列出所有引用
```

- 分支：随新提交自动前移的可变指针。
- 标签：不随提交移动的固定指针（annotated tag 本身也是对象）。
- `HEAD`：指向当前所在分支的符号引用（`cat .git/HEAD` → `ref: refs/heads/main`）。

**"切换分支很快"** 的原因被解释清楚了：只是改 HEAD 指向 + 更新工作区文件，不涉及复制。

## 暂存区（Index）

暂存区是 `.git/index` 里的一个二进制文件，记录"下次提交要包含哪些内容"：

```bash
git ls-files --stage            # 查看暂存区内容
```

三层结构：

```text
工作区（Working Tree） → 暂存区（Index） → 版本库（Repository）
     git add                    git commit
```

`git diff` 比较的是工作区 ↔ 暂存区；`git diff --staged` 比较暂存区 ↔ HEAD。理解这一点，`git add` 后 `git diff` 看不到改动就不再是谜。

## reset 的三种模式

```bash
git reset --soft HEAD~1   # 只移动 HEAD，暂存区和工作区不变
git reset HEAD~1          # --mixed（默认）：移动 HEAD + 重置暂存区，工作区不变
git reset --hard HEAD~1   # 全部重置：工作区改动丢弃（危险）
```

| 模式 | HEAD | 暂存区 | 工作区 |
| :--- | :--- | :--- | :--- |
| `--soft` | 移动 | 不变 | 不变 |
| `--mixed` | 移动 | 重置 | 不变 |
| `--hard` | 移动 | 重置 | 重置 |

## 为什么提交"不会丢"

commit 对象一旦创建就不可变，只能被引用指向或不再被引用。删除分支、reset 只是让某个引用不再指向它。只要对象还在（未被 `git gc` 回收），就能通过 hash 或 reflog 找回来。

```bash
git fsck --unreachable          # 找出无引用的对象
```

## 常见问题

**Q：Git 和 SVN 的本质区别？**
A：SVN 存差异、集中式；Git 存快照、分布式。快照模型让分支/合并极快，分布式让每个克隆都是完整备份。

**Q：为什么 `.git` 目录那么大？**
A：存着全部历史对象。可 `git gc` 压缩（Git 会自动执行），或浅克隆 `git clone --depth=1` 只取最近历史。

## 总结

四个对象（blob/tree/commit/tag）+ 引用 + 暂存区 = Git 的全部核心。**分支是指针、提交是快照、reset 是移动指针**——理解这三点，命令行为都可推导。

## 相关知识

- [Git 常用命令](/tools/git-commands)
- [Git Rebase 深入](/tools/git-rebase)
- [Git 高级技巧](/tools/git-advanced)
