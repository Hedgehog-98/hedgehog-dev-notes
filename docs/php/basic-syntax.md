---
title: PHP 基础语法
description: PHP 核心语法速查：变量、数组、函数、命名空间与字符串处理。
date: 2026-12-17
category: PHP
tags:
  - PHP
  - 基础
type: tutorial
level: beginner
featured: false
---

# PHP 基础语法

## 内容简介

日常开发高频的 PHP 语法要素速查手册，基于 PHP 8.x。

## 变量与类型

```php
<?php
$name = 'hedgehog';      // string
$version = 8;            // int
$pi = 3.14;              // float
$active = true;          // bool
$tags = ['go', 'php'];   // array

// 类型声明（现代 PHP 必写）
function add(int $a, int $b): int {
    return $a + $b;
}
```

## 数组：PHP 的核心数据结构

```php
// 索引数组
$list = ['a', 'b', 'c'];

// 关联数组
$user = [
    'name' => '菜甫',
    'role' => 'developer',
];

// 常用操作
array_push($list, 'd');       // 尾部追加
array_map(fn($x) => $x * 2, [1, 2, 3]);
array_filter([1, 2, 3], fn($x) => $x > 1);
array_column($users, 'name', 'id'); // 抽列并按 key 索引
in_array('php', $list);       // 存在性
array_keys($user);            // 所有键
count($list);                 // 长度
```

## 字符串处理

```php
sprintf('Hello, %s', $name);
str_contains('hedgehog', 'hog');   // PHP 8+
str_starts_with($s, 'http');       // PHP 8+
str_starts_with / str_ends_with    // PHP 8+
mb_strlen('你好');                  // 多字节长度（中文必用 mb_ 系列）
json_encode($data, JSON_UNESCAPED_UNICODE); // 中文不转义
```

## 函数进阶

```php
// 箭头函数（PHP 7.4+）
$double = fn($x) => $x * 2;

// 默认参数与命名参数（PHP 8+）
function notify(string $msg, bool $urgent = false) {}
notify('hello', urgent: true);

// 可变参数
function sum(int ...$nums): int {
    return array_sum($nums);
}
```

## 命名空间与自动加载

```php
<?php
namespace App\Service;

class OrderService {}

// 使用
use App\Service\OrderService;
$svc = new OrderService();
```

命名空间与 Composer 的 PSR-4 自动加载一一对应，见 [Composer 基础](/php/composer)。

## 比较运算的坑

```php
// 严格比较永远是首选
0 == 'foo'  // PHP 7: true / PHP 8: false（8.0 已修复字符串转数字逻辑）
0 === 'foo' // false，永远安全

// in_array 默认松散比较，敏感场景加第三个参数
in_array('1', [1], true);
```

## 常见问题

**Q：`foreach` 遍历中修改元素？**
A：`foreach ($arr as &$v)` 用引用可修改，但循环结束后必须 `unset($v)`，否则后续复用变量会意外改写最后一项。

**Q：中文长度为什么不对？**
A：`strlen` 按字节计算，中文 UTF-8 每字 3 字节。一律用 `mb_strlen`。

## 总结

现代 PHP（8.x）要点：**全程类型声明、严格比较、mb_ 系列处理中文、命名空间组织代码**。

## 相关知识

- [PHP 面向对象](/php/oop)
- [Composer 基础](/php/composer)
