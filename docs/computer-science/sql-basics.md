---
title: SQL 基础
description: CRUD、JOIN、GROUP BY 与常见查询写法速查（MySQL 语法）。
date: 2026-12-17
category: Computer Science
tags:
  - 数据库
  - SQL
  - MySQL
type: tutorial
level: beginner
featured: false
---

# SQL 基础

## 内容简介

SQL 是操作关系型数据库的语言。本文按使用频率整理增删改查、关联、聚合与排序，可直接作为速查表。

## DDL：建表

```sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(64) NOT NULL,
  age INT DEFAULT 0,
  city VARCHAR(32),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_city (city)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

要点：字符集统一 `utf8mb4`（支持 Emoji），字段加 `NOT NULL` 与默认值。

## DML：增删改查

```sql
-- 增
INSERT INTO users (name, age) VALUES ('hedgehog', 3);
INSERT INTO users (name, age) VALUES ('a', 1), ('b', 2); -- 批量

-- 查
SELECT id, name FROM users WHERE age > 18 ORDER BY id DESC LIMIT 10;

-- 改（WHERE 必写！否则全表更新）
UPDATE users SET age = 4 WHERE id = 1;

-- 删（WHERE 必写！）
DELETE FROM users WHERE id = 1;
```

**安全铁律**：`UPDATE`/`DELETE` 不带 WHERE 会作用于全表。执行前先用相同条件的 `SELECT` 确认影响范围。

## 条件查询

```sql
SELECT * FROM users
WHERE age BETWEEN 18 AND 60
  AND city IN ('广州', '深圳')
  AND name LIKE '%hog%'
  AND deleted_at IS NULL;
```

| 操作符 | 说明 |
| :--- | :--- |
| `=`, `<>`, `>` | 比较 |
| `BETWEEN a AND b` | 范围（含两端） |
| `IN (...)` | 枚举 |
| `LIKE '%x%'` | 模糊（前导 `%` 会导致索引失效） |
| `IS NULL` | 判空（不能用 `= NULL`） |

## JOIN 关联

```sql
-- 内连接：只取两边都匹配的
SELECT u.name, o.amount
FROM users u
INNER JOIN orders o ON u.id = o.user_id;

-- 左连接：保留左表全部，右表无匹配则为 NULL
SELECT u.name, o.amount
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;

-- 统计每个用户的订单数（含 0 单用户）
SELECT u.name, COUNT(o.id) AS order_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id;
```

JOIN 类型速记：

- `INNER JOIN`：交集。
- `LEFT JOIN`：左表全集 + 匹配的右表。
- `RIGHT JOIN`：右表全集（较少用，可改写为 LEFT）。

## 聚合与分组

```sql
SELECT city, COUNT(*) AS cnt, AVG(age) AS avg_age
FROM users
WHERE age > 18
GROUP BY city
HAVING cnt > 10          -- 对分组结果过滤（WHERE 过滤行，HAVING 过滤组）
ORDER BY cnt DESC;
```

聚合函数：`COUNT()`、`SUM()`、`MAX()`、`MIN()`、`AVG()`。

注意：`COUNT(*)` 统计行数，`COUNT(col)` 忽略 NULL 值。

## 分页

```sql
SELECT * FROM users ORDER BY id LIMIT 20 OFFSET 40;
-- 等价：LIMIT 40, 20（第 3 页，每页 20 条）
```

深分页优化见 [数据库索引原理](/computer-science/database-index) 中的覆盖索引方案。

## 事务

```sql
START TRANSACTION;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;   -- 或 ROLLBACK;
```

## 常见问题

**Q：`WHERE` 中能用聚合函数吗？**
A：不能。`WHERE` 在分组前过滤行，聚合函数基于分组后的结果——要用 `HAVING`。

**Q：`LEFT JOIN` 后 `WHERE o.status = 1` 把没订单的用户过滤了？**
A：这是正常现象——`WHERE` 条件把右表为 NULL 的行排除了，等价于 INNER JOIN。要保留左表全部，把条件写进 `ON` 子句。

## 总结

SQL 高频九式：**建表、增删改查、WHERE、JOIN、GROUP BY、HAVING、ORDER BY、LIMIT、事务**。把 [SQL 基础](/computer-science/sql-basics) 的示例敲熟，日常开发足够应对绝大多数场景。

## 相关知识

- [数据库基础概念](/computer-science/database-basics)
- [数据库索引原理](/computer-science/database-index)
- [数据库事务](/computer-science/database-transaction)
