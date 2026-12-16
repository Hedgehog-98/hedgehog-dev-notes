---
title: PHP 面向对象
description: PHP OOP 核心机制：类、继承、接口、trait、静态与魔术方法。
date: 2026-12-17
category: PHP
tags:
  - PHP
  - 面向对象
type: concept
level: intermediate
featured: false
---

# PHP 面向对象

## 内容简介

整理 PHP 面向对象的核心机制与日常约定，基于 PHP 8.x 的现代写法。

## 类与构造器提升

```php
<?php
class User
{
    // 构造器属性提升（PHP 8+）
    public function __construct(
        private string $name,
        private int $level = 1,
    ) {}

    public function greet(): string
    {
        return "Hello, {$this->name}";
    }
}

$user = new User('菜甫');
echo $user->greet();
```

## 继承与多态

```php
class Animal
{
    public function speak(): string
    {
        return '...';
    }
}

class Hedgehog extends Animal
{
    public function speak(): string
    {
        return 'sniff sniff';
    }
}
```

要点：

- `parent::method()` 调用父类实现。
- `final` 类/方法禁止覆盖。
- `abstract` 类不能实例化，子类必须实现抽象方法。

## 接口与 trait

```php
// 接口：契约
interface JsonSerializable2
{
    public function toJson(): string;
}

// trait：横向代码复用
trait Loggable
{
    protected array $logs = [];

    public function log(string $msg): void
    {
        $this->logs[] = $msg;
    }
}

class Order implements JsonSerializable2
{
    use Loggable;
    // ...
}
```

选择原则：**接口定义「能做什么」，trait 复用「怎么做的代码」，继承表达「是什么」**。

## 静态与常量

```php
class Config
{
    public const VERSION = '1.0';

    private static array $items = [];

    public static function get(string $key): mixed
    {
        return self::$items[$key] ?? null;
    }
}

Config::get('db.host');
Config::VERSION; // PHP 8.3+ 支持常量动态访问，此前用 constant()
```

## 常用魔术方法

| 方法 | 触发时机 |
| :--- | :--- |
| `__construct` | 实例化 |
| `__get` / `__set` | 访问不可见属性 |
| `__call` / `__callStatic` | 调用不可见方法 |
| `__toString` | 对象转字符串 |
| `__invoke` | 对象当函数调用 |

魔术方法有性能与可读性成本，业务代码中优先显式实现。

## 枚举（PHP 8.1+）

```php
enum Status: string
{
    case Active = 'active';
    case Paused = 'paused';

    public function label(): string
    {
        return match($this) {
            Status::Active => '进行中',
            Status::Paused => '暂停',
        };
    }
}

$status = Status::from('active');
```

## 常见问题

**Q：`self` 和 `static` 的区别？**
A：`self` 绑定到定义类，`static` 支持后期静态绑定（子类调用时指向子类）。

**Q：`private` 能被子类访问吗？**
A：不能，子类只能访问 `protected`/`public`。

## 总结

现代 PHP OOP 组合拳：**构造器提升 + 接口契约 + trait 复用 + 枚举替代魔法字符串**。

## 相关知识

- [PHP 基础语法](/php/basic-syntax)
- [PHP 常用开发实践](/php/practice)
