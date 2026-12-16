---
title: 数据库事务
description: ACID、隔离级别、MVCC 与行锁机制，解释并发下的读写异常。
date: 2026-12-17
category: Computer Science
tags:
  - 数据库
  - 事务
  - MVCC
type: concept
level: intermediate
featured: false
---

# 数据库事务

## 内容简介

事务保证"一组操作要么全做要么全不做"。本文解释 ACID、隔离级别与 MVCC，帮你在并发场景下选对隔离级别并理解锁行为。

## ACID

| 特性 | 含义 | 实现思路 |
| :--- | :--- | :--- |
| A 原子性 | 要么全成功，要么全回滚 | undo log |
| C 一致性 | 数据从一个合法状态到另一个合法状态 | 约束 + 前三者共同保障 |
| I 隔离性 | 并发事务互不干扰 | 锁 + MVCC |
| D 持久性 | 提交后数据永久保存 | redo log |

关键日志：

- **undo log**：记录"如何撤销"，支撑回滚与 MVCC 的历史版本。
- **redo log**：记录"做了什么"，崩溃后重放已提交事务（WAL 机制）。

## 并发引发的问题

| 现象 | 说明 |
| :--- | :--- |
| 脏读 | 读到另一个事务**未提交**的数据 |
| 不可重复读 | 同一事务内两次读同一行，结果不同（被别人 UPDATE 了） |
| 幻读 | 同一事务内两次范围查询，行数不同（被别人 INSERT 了） |

## 四种隔离级别

| 隔离级别 | 脏读 | 不可重复读 | 幻读 | MySQL InnoDB |
| :--- | :--- | :--- | :--- | :--- |
| 读未提交 RU | ✅ 可能 | ✅ | ✅ | 很少用 |
| 读已提交 RC | ❌ | ✅ 可能 | ✅ | 常用 |
| 可重复读 RR | ❌ | ❌ | ✅ 可能（InnoDB 基本解决） | **默认** |
| 串行化 Serializable | ❌ | ❌ | ❌ | 性能极低 |

```sql
-- 查看隔离级别
SELECT @@transaction_isolation;

-- 设置（会话级）
SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;
```

选择原则：**MySQL 默认 RR 已能解决绝大多数场景；如需更高的读并发可用 RC**（减少间隙锁范围）。

## MVCC 原理

MVCC（多版本并发控制）让"读"不加锁也能保证隔离性，是 RC/RR 隔离级别的实现基础。

组成：

1. **隐藏列**：每行记录 `DB_TRX_ID`（最后修改它的事务 ID）、`DB_ROLL_PTR`（指向 undo log）。
2. **undo log 版本链**：同一行的多次修改串成链。
3. **Read View**：事务读时生成的快照，记录当前活跃事务 ID 集合。

可见性判断简化版：

```text
读取某版本时：
- 版本事务 ID < Read View 中最小活跃 ID → 可见（已提交）
- 版本事务 ID = 当前事务 ID → 可见（自己改的）
- 版本事务 ID 在活跃集合中 → 不可见（未提交）
- 其他情况 → 沿 undo log 链找上一版本
```

**RC 与 RR 的差异就在 Read View 生成时机**：

- RC：每条 SELECT 都生成新 Read View → 能看到别人已提交的修改（不可重复读）。
- RR：事务第一次 SELECT 生成 Read View，之后复用 → 整个事务看到一致快照（可重复读）。

## 锁机制

```sql
-- 共享锁（S 锁，读锁）
SELECT * FROM users WHERE id = 1 LOCK IN SHARE MODE;

-- 排他锁（X 锁，写锁）
SELECT * FROM users WHERE id = 1 FOR UPDATE;
```

| 锁类型 | 说明 |
| :--- | :--- |
| 记录锁 Record Lock | 锁住单行（命中索引时） |
| 间隙锁 Gap Lock | 锁住索引区间，防止插入（RR 下） |
| 临键锁 Next-Key Lock | 记录锁 + 间隙锁，InnoDB RR 默认 |
| 表锁 | 锁整张表（无索引时可能退化为此） |

**重要**：InnoDB 的行锁是**加在索引上**的。UPDATE 不走索引时会锁全表——这是线上死锁与性能问题的常见根源。

## 死锁

```sql
SHOW ENGINE INNODB STATUS;  -- 查看最近死锁日志
```

预防：

1. 按固定顺序访问表和行（如总是先锁用户再锁订单）。
2. 尽量用索引条件更新，缩小锁定范围。
3. 控制事务粒度，避免长事务。

## 常见问题

**Q：`SELECT ... FOR UPDATE` 什么时候必须用？**
A：需要"先查后改"且期间不允许他人修改时（如扣库存）。普通 UPDATE 语句自带排他锁，不需要额外加。

**Q：RR 级别下还会幻读吗？**
A：InnoDB 用 Next-Key Lock 在**当前读**（SELECT ... FOR UPDATE、UPDATE）下基本消除幻读；但**快照读**（普通 SELECT）在特殊时序下仍可能出现——这是 MySQL 与标准定义的细微差异。

## 总结

事务的地基是 **undo/redo log → ACID；锁 + MVCC → 隔离性**。理解 RC/RR 的 Read View 时机差异，就理解了不可重复读与可重复读的本质。

## 相关知识

- [数据库基础概念](/computer-science/database-basics)
- [数据库索引原理](/computer-science/database-index)
- [SQL 基础](/computer-science/sql-basics)
