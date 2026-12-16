---
title: PHP 常用开发实践
description: 日期处理、异常规范、数组函数组合与安全编码的日常实践清单。
date: 2026-12-17
category: PHP
tags:
  - PHP
  - 工程实践
type: tutorial
level: intermediate
featured: false
---

# PHP 常用开发实践

## 内容简介

汇总日常业务开发中高频且易错的实践点，形成团队可复用的约定。

## 日期时间

```php
// 统一用 DateTimeImmutable（不可变，避免副作用）
$now = new DateTimeImmutable();
$deadline = $now->modify('+7 days');

echo $now->format('Y-m-d H:i:s');

// 时间戳互转
$ts = $now->getTimestamp();
$fromTs = (new DateTimeImmutable())->setTimestamp($ts);
```

要点：涉及「当前时间」的测试用例必须可注入时间，不要在类内部直接 `new DateTime()`。

## 异常处理规范

```php
try {
    $result = riskyOperation();
} catch (InvalidArgumentException $e) {
    // 已知业务异常：记录上下文后转为业务响应
    logger()->warning('invalid arg', ['msg' => $e->getMessage()]);
    throw new BusinessException($e->getMessage(), previous: $e);
} catch (Throwable $e) {
    // 兜底：记录完整堆栈
    logger()->error('unexpected', ['err' => (string) $e]);
    throw $e;
}
```

约定：

- 自定义业务异常统一继承一个 `BaseException`。
- `catch` 后重抛必须带 `previous`，保留原始堆栈。
- 不允许空 `catch`；确实要吞异常时写注释说明原因。

## 数组函数组合

```php
// 从对象数组抽列 + 去重 + 保持键
$cityIds = array_unique(array_column($orders, 'city_id'));

// 按维度分组
$grouped = [];
foreach ($orders as $o) {
    $grouped[$o['status']][] = $o;
}

// usort 自定义排序（PHP 8 推荐 <=>
usort($list, fn($a, $b) => $b['score'] <=> $a['score']);
```

## 安全编码清单

| 风险 | 实践 |
| :--- | :--- |
| SQL 注入 | 一律 PDO 预处理，禁止字符串拼接 SQL |
| XSS | 输出转义 `htmlspecialchars($s, ENT_QUOTES, 'UTF-8')` |
| 文件上传 | 白名单扩展名 + 重命名 + 存储目录不可执行 |
| 密码 | `password_hash()` / `password_verify()`，绝不 md5 |
| CSRF | 表单带一次性 token 校验 |
| 敏感信息 | 日志脱敏；`.env` 不进 Git |

## 调试技巧

```php
// 结构化输出（生产禁用）
var_dump($mixed);
print_r($array);

// 临时日志
error_log(print_r($ctx, true));
```

规范做法：接入 Xdebug 断点调试，见 [PHP 环境配置](/php/environment-setup)。

## 常见问题

**Q：浮点金额计算误差？**
A：金额一律用整数分存储或 `bcmath` 扩展运算，禁止 float 直接加减。

**Q：`json_decode` 返回 null？**
A：JSON 语法错误或编码问题；用 `json_last_error_msg()` 定位，解码时加 `JSON_THROW_ON_ERROR` 让异常显式抛出。

## 总结

实践清单的核心是**可预期**：不可变时间对象、带上下文的异常、预处理 SQL、整数金额。

## 相关知识

- [PHP 面向对象](/php/oop)
- [Composer 基础](/php/composer)
