---
title: MySQL 实战要点
description: 慢查询定位、EXPLAIN 分析、分页优化与常见线上问题排查。
date: 2026-12-17
category: Computer Science
tags:
  - MySQL
  - 性能优化
  - 问题排查
type: troubleshooting
level: intermediate
featured: false
---

# MySQL 实战要点

## 内容简介

整理线上最常见的数据库问题与排查路径：慢查询、索引失效、深分页、连接数暴涨。偏实战，可与原理文章对照阅读。

## 慢查询定位

```sql
-- 查看慢查询配置
SHOW VARIABLES LIKE 'slow_query%';
SHOW VARIABLES LIKE 'long_query_time';

-- 开启慢查询日志（临时）
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 1;  -- 超过 1 秒记录
```

分析工具：

```bash
mysqldumpslow slow.log                   # MySQL 自带
pt-query-digest slow.log                 # Percona 工具（更强）
```

## EXPLAIN 分析

```sql
EXPLAIN SELECT u.name, o.amount
FROM users u JOIN orders o ON u.id = o.user_id
WHERE u.city = '广州';
```

关键列：

| 列 | 关注点 |
| :--- | :--- |
| `type` | 性能从好到差：system > const > eq_ref > ref > range > index > **ALL（全表扫描）** |
| `key` | 实际使用的索引；NULL 表示没走索引 |
| `rows` | 预估扫描行数，越小越好 |
| `Extra` | `Using index`（覆盖索引，好）；`Using filesort`/`Using temporary`（需警惕） |

排查口诀：**先看 type 是不是 ALL，再看 key 是否命中预期索引，最后看 rows 与 Extra**。

## 深分页优化

```sql
-- ❌ 分页越深越慢：先扫描 100000 行再丢掉
SELECT * FROM orders ORDER BY id LIMIT 100000, 20;

-- ✅ 方案 1：游标分页（记录上一页最大 ID）
SELECT * FROM orders WHERE id > 100000 ORDER BY id LIMIT 20;

-- ✅ 方案 2：覆盖索引 + 延迟关联
SELECT o.* FROM orders o
INNER JOIN (SELECT id FROM orders ORDER BY create_time LIMIT 100000, 20) t
ON o.id = t.id;
```

原理：先在索引上完成分页（不回表），最后按主键取数据。

## 大批量写入

```sql
-- 批量 INSERT 减少往返
INSERT INTO logs (user_id, action) VALUES (1, 'a'), (2, 'b'), (3, 'c');

-- 大表数据归档：分批删除，避免长事务
DELETE FROM logs WHERE created_at < '2025-01-01' LIMIT 1000;
-- 循环执行，每批之间给数据库喘息
```

## 连接数暴涨排查

```sql
SHOW PROCESSLIST;              -- 看当前连接与状态
SHOW VARIABLES LIKE 'max_connections';
```

常见原因：

- 长事务未提交（大量 `Sleep` 连接）。
- 应用侧连接池配置过大或未正确归还。
- 慢查询堆积占满连接。

```sql
-- 杀掉指定连接
KILL <process_id>;
```

## 字段设计踩坑速查

| 场景 | 正确做法 |
| :--- | :--- |
| 存金额 | `DECIMAL(10,2)`，不用 FLOAT |
| 存 IP | `INT UNSIGNED` + `INET_ATON()`（或 VARCHAR(15)） |
| 存 JSON | MySQL 5.7+ 用 `JSON` 类型 + 生成列索引 |
| 存 Boolean | `TINYINT(1)` |
| 时间默认值 | `DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP` |

## 排查清单

遇到数据库问题按此顺序检查：

1. `EXPLAIN` 看执行计划。
2. 检查 WHERE 条件是否触发索引失效（见 [数据库索引原理](/computer-science/database-index)）。
3. 检查数据量与分页深度。
4. 检查事务隔离级别与锁等待（`SHOW ENGINE INNODB STATUS`）。
5. 检查连接数与慢查询日志。

## 常见问题

**Q：为什么加索引后没变快？**
A：① 查询没命中索引（失效场景）；② 数据量太小，优化器认为全表更快；③ 命中了索引但需要大量回表——考虑覆盖索引。

**Q：线上能直接 ALTER TABLE 加索引吗？**
A：小表可以；大表会锁表阻塞写入。MySQL 5.6+ 支持 `ALTER TABLE ... ALGORITHM=INPLACE, LOCK=NONE`，或使用 pt-online-schema-change / gh-ost 在线变更。执行前务必在从库或测试环境验证。

## 总结

性能问题的排查顺序：**执行计划 → 索引 → 数据量 → 锁 → 连接**。先看证据（EXPLAIN、慢日志、processlist），再动手改。

## 相关知识

- [数据库索引原理](/computer-science/database-index)
- [数据库事务](/computer-science/database-transaction)
- [Linux 常用命令](/engineering/linux-commands)（服务器侧排查基础）
