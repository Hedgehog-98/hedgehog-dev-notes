---
title: 关于本站
description: Hedgehog Dev Notes 的定位、理念、技术架构与维护方式。
---

# 关于本站

## 这是什么

**Hedgehog Dev Notes** 是一个个人全领域技术知识库——不是博客，而是能够长期积累、分类、检索、关联和复用技术知识的个人系统。

## 品牌理念

> Learn. Build. Document.
>
> 把技术知识，沉淀为长期资产。

刺猬的隐喻：专注——把有限的精力扎进少数真正重要的事情，持续深耕。

## 内容体系

| 分类 | 覆盖 |
| :--- | :--- |
| Go / PHP | 后端语言与生态 |
| Frontend / H5 | Web 前端（Vue 3 / React）与移动端 |
| Tools | Git、GitHub、IDE、效率工具 |
| Computer Science | 数据结构、算法、网络、系统、数据库 |
| Engineering | Linux、Docker、Nginx、部署 |
| Projects | 项目实战与复盘 |
| AI | AI 编程工具、提示词工程、MCP 与工作流 |
| Roadmaps | 系统化学习路线 |

## 内容原则

1. 知识质量优先于文章数量。
2. 示例代码完整、尽可能可运行；技术版本注明。
3. 不确定的内容标注「待验证」，不编造 API 与技术结论。
4. 优先沉淀真实学习和开发中遇到的问题。
5. 文章之间尽可能建立相关链接。

## 技术架构

```text
Markdown 内容（docs/）
  └─ VitePress（默认主题 + 品牌化扩展）
       ├─ Vue 3 组件：首页 Hero / 分类网格 / 最近更新
       ├─ local search 全文搜索
       ├─ Shiki 代码高亮
       └─ GitHub Actions 自动构建
            └─ GitHub Pages 部署
```

- 框架：VitePress 1.x + Vue 3 + TypeScript
- 内容：纯 Markdown + 统一 Frontmatter
- 部署：GitHub Pages（`/hedgehog-dev-notes/` base 路径）
- 无数据库、无后端、无登录——静态优先，长期可维护

## 内容维护

- 文章模板：`templates/article.md`
- 内容校验：`npm run validate`（Frontmatter 检查）
- 本地开发：`npm run dev`
- 构建验证：`npm run build`
