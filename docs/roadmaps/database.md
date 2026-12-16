---
title: 数据库学习路线
description: 从 SQL 基础到索引、事务与性能排查的数据库学习路径。
date: 2026-12-17
category: Roadmaps
tags:
  - 数据库
  - MySQL
  - 学习路线
type: tutorial
level: beginner
featured: false
---

# 数据库学习路线

目标：掌握关系型数据库的使用与优化——会写 SQL、懂原理、能排查线上问题。

## 阶段一：会使用

| # | 知识点 | 文章 | 状态 |
| :-- | :--- | :--- | :--- |
| 01 | 数据库与表、范式、类型选择 | [数据库基础概念](/computer-science/database-basics) | ✅ |
| 02 | CRUD、JOIN、GROUP BY | [SQL 基础](/computer-science/sql-basics) | ✅ |

**阶段产出**：能独立设计一张规范的表，写出多表关联查询。

## 阶段二：懂原理

| # | 知识点 | 文章 | 状态 |
| :-- | :--- | :--- | :--- |
| 03 | B+ 树、聚簇索引、最左前缀 | [数据库索引原理](/computer-science/database-index) | ✅ |
| 04 | ACID、隔离级别、MVCC | [数据库事务](/computer-science/database-transaction) | ✅ |

**阶段产出**：能解释"为什么这条 SQL 慢"、"为什么加索引没生效"。

## 阶段三：能排查

| # | 知识点 | 文章 | 状态 |
| :-- | :--- | :--- | :--- |
| 05 | 慢查询、EXPLAIN、深分页 | [MySQL 实战要点](/computer-science/mysql-practice) | ✅ |
| 06 | Redis 缓存设计 | 待沉淀 | ⬜ |
| 07 | 分库分表 / 读写分离 | 待沉淀 | ⬜ |

## 检验标准

- [ ] 能熟练写出 JOIN + 分组 + 排序的组合查询
- [ ] 能用 EXPLAIN 定位全表扫描并给出优化方案
- [ ] 能解释 RC 与 RR 隔离级别的区别
- [ ] 能说出至少 3 种索引失效场景
- [ ] 能处理深分页与大批量写入

## 学习建议

先动手写 SQL，再回头理解原理——**先用起来再深究**是数据库学习的高效率路径。每条原理都对应一个可验证的现象（如"加索引前后 EXPLAIN 的 type 变化"）。
