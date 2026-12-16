---
title: GitHub 工作流
description: Fork 与分支协作模式、Pull Request 规范与 Code Review 要点。
date: 2026-12-17
category: Tools
tags:
  - GitHub
  - 协作
  - 工具
type: concept
level: beginner
featured: false
---

# GitHub 工作流

## 内容简介

整理基于 GitHub 的两种协作模式与 PR 规范，覆盖开源贡献与团队开发两种场景。

## 两种协作模式

### 1. 共享仓库模式（团队内部）

成员对仓库有写权限，直接建特性分支：

```bash
git switch -c feat/search origin/main
# 开发、提交
git push -u origin feat/search
# 在 GitHub 上发起 PR → main
```

### 2. Fork 模式（开源贡献 / 无写权限）

```bash
# 1. GitHub 页面点 Fork
# 2. clone 自己的 fork
git clone https://github.com/<you>/hedgehog-dev-notes.git
cd hedgehog-dev-notes

# 3. 添加上游仓库，保持同步
git remote add upstream https://github.com/hedgehog-98/hedgehog-dev-notes.git
git fetch upstream
git rebase upstream/main
```

## Pull Request 规范

一份合格的 PR：

- **标题**遵循 Conventional Commits：`feat: 支持文章分类筛选`。
- **描述**包含三段：改了什么、为什么改、如何验证（测试方式/截图）。
- **体量**控制在 400 行 diff 以内，超大改动拆分提交序列或多个 PR。
- **自检**：发起前自己先通读一遍 diff。

```markdown
## 改动内容
- 新增分类筛选组件 CategoryGrid

## 动机
首页需要按技术领域组织入口

## 验证方式
- [x] npm run build 通过
- [x] 375px / 1440px 双端截图核对
```

## Code Review 要点

Review 者关注优先级：

1. **正确性**：逻辑是否正确、边界是否覆盖。
2. **可维护性**：命名、结构、是否引入不必要的复杂度。
3. **一致性**：与项目既有约定冲突否。
4. 风格问题交给格式化工具，不作为 review 重点。

反馈格式：「建议 / 必须 / 疑问」三档标注，避免情绪化措辞。

## CI 联动

PR 自动触发检查（构建 + 测试 + 链接检查），全绿才允许合入。本站的工作流见仓库 `.github/workflows/`。

## 常见问题

**Q：PR 里发现历史提交有问题？**
A：未 review 前可 `commit --amend` / rebase 整理后强推自己的特性分支（`git push --force-with-lease`，只对自己的分支用）。

**Q：fork 落后上游很多提交？**
A：`git fetch upstream && git switch main && git rebase upstream/main && git push --force-with-lease`。

## 总结

GitHub 工作流的核心是 **PR 即交流**：小体量、清晰描述、先自检再提交。

## 相关知识

- [Git 分支管理](/tools/git-branching)
- [Git 冲突解决](/tools/git-conflicts)
