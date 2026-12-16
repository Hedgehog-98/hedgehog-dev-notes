---
title: 数据库索引原理
description: B+ 树、聚簇/非聚簇索引、最左前缀与索引失效场景。
date: 2026-12-17
category: Computer Science
tags:
  - 数据库
  - 索引
  - B+树
type: concept
level: intermediate
featured: true
---

# 数据库索引原理

## 内容简介

索引是"用空间换时间"的数据结构。理解 B+ 树与最左前缀原则，能从"背规则"变成"推导出规则"。

## 为什么是 B+ 树

| 结构 | 问题 |
| :--- | :--- |
| 哈希表 | 等操作 O(1)，但不支持范围查询与排序 |
| 二叉搜索树 | 数据量大时树很高，磁盘 IO 次数多 |
| B 树 | 非叶子节点也存数据，单次检索的扇出较低 |
| **B+ 树** | 非叶子只存键（扇出大、树矮），叶子链表支持范围扫描 |

InnoDB 默认页大小 16KB。B+ 树非叶子节点只存键值和指针，一个节点能容纳上千个键——千万级数据树高仅 3~4 层，对应 3~4 次磁盘 IO。

```text
         [10 | 20 | 30]            ← 根节点（只存键）
        /     |     |    \
   [1..9] [11..19] [21..29] [31..] ← 叶子节点（存数据/主键），双向链表相连
```

## 聚簇索引与非聚簇索引

**InnoDB 的表就是聚簇索引树**：

| 类型 | 叶子节点内容 | 数量 |
| :--- | :--- | :--- |
| 聚簇索引（主键索引） | 完整的行数据 | 每表唯一 |
| 非聚簇索引（二级索引） | 索引列 + 主键值 | 可多个 |

查询流程：

```sql
-- 主键查询：一次 B+ 树检索直接拿到行
SELECT * FROM users WHERE id = 1;

-- 二级索引查询：先查二级索引拿到主键，再回表查主键索引
SELECT * FROM users WHERE city = '广州';  -- 回表
```

**回表**是性能杀手：查两次 B+ 树。

## 覆盖索引

如果查询的列都在索引里，就不需要回表：

```sql
-- 建联合索引
CREATE INDEX idx_city_age ON users(city, age);

-- 覆盖索引：索引里已有 city、age，无需回表
SELECT city, age FROM users WHERE city = '广州';
```

用 `EXPLAIN` 看 `Extra` 列是否显示 `Using index`。

## 最左前缀原则

联合索引 `(a, b, c)` 相当于建了 `(a)`、`(a,b)`、`(a,b,c)` 三个索引：

```sql
-- ✅ 能用索引
WHERE a = 1
WHERE a = 1 AND b = 2
WHERE a = 1 AND b = 2 AND c = 3
WHERE a = 1 AND c = 3   -- 只用 a，c 无法用（中间断了）

-- ❌ 不能用索引
WHERE b = 2
WHERE c = 3
```

原因：B+ 树按 `a → b → c` 的顺序排序。跳过 `a` 后，b/c 在全局并非有序。

## 索引失效的常见场景

```sql
-- 1. 对列做函数/运算
WHERE YEAR(created_at) = 2026        -- ❌
WHERE created_at >= '2026-01-01'     -- ✅

-- 2. 隐式类型转换（字符串列传数字）
WHERE phone = 13800138000            -- ❌（phone 是 VARCHAR）
WHERE phone = '13800138000'          -- ✅

-- 3. 前导模糊查询
WHERE name LIKE '%hog'               -- ❌
WHERE name LIKE 'hog%'               -- ✅

-- 4. OR 连接非索引列
WHERE age = 3 OR address = '广州'    -- 若 address 无索引，age 的索引也失效

-- 5. 不等于、NOT IN（视优化器判断，通常效率低）
WHERE age != 18
```

## 索引设计原则

1. 高频查询条件建索引，低选择性列（如性别）不建。
2. 联合索引把**选择性高的列放前面**，兼顾最左前缀。
3. 控制索引数量（通常单表 ≤ 5 个）——索引降低写性能、占磁盘。
4. 长字符串用前缀索引：`INDEX idx_name (name(20))`。
5. 用 `EXPLAIN` 验证，不靠猜。

```sql
EXPLAIN SELECT * FROM users WHERE city = '广州';
-- 关注：type（system/const/ref/range/ALL）、key、rows、Extra
```

## 常见问题

**Q：索引越多越好吗？**
A：不是。每个索引都是一棵 B+ 树，INSERT/UPDATE/DELETE 都要维护它们。写多读少的表尤其要克制。

**Q：为什么 `SELECT *` 可能导致回表？**
A：二级索引只存索引列 + 主键。SELECT 的列若超出索引覆盖范围，必须回表补齐——即使查询条件命中了索引。

## 总结

索引三件套：**B+ 树（结构）、聚簇/二级索引（回表）、最左前缀（联合索引使用规则）**。配合 `EXPLAIN` 验证，性能问题基本可定位。

## 相关知识

- [数据库基础概念](/computer-science/database-basics)
- [SQL 基础](/computer-science/sql-basics)
- [数据库事务](/computer-science/database-transaction)
