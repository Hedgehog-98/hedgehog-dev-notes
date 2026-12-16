---
title: Composer 基础
description: Composer 依赖管理：install/update 语义、镜像配置、脚本与常见故障。
date: 2026-12-17
category: PHP
tags:
  - PHP
  - Composer
  - 工具
type: tutorial
level: beginner
featured: true
---

# Composer 基础

## 内容简介

Composer 是 PHP 的事实标准依赖管理工具。本文整理高频命令、`composer.json` 关键字段、镜像加速与常见故障处理。

## 核心概念

- `composer.json`：项目依赖声明与元信息。
- `composer.lock`：锁定依赖的精确版本，**必须提交到 Git**。
- `vendor/`：依赖安装目录，**禁止提交**（加入 `.gitignore`）。

## 常用命令

```bash
# 初始化项目
composer init

# 按 lock 文件精确安装（部署用）
composer install

# 更新依赖（会改 lock 文件，开发环境用）
composer update

# 只更新某个包
composer update vendor/package

# 添加依赖
composer require vendor/package
composer require --dev phpunit/phpunit  # 开发依赖

# 移除
composer remove vendor/package

# 自动加载重建（类找不到时先试这个）
composer dump-autoload

# 查看过期依赖
composer outdated
```

`install` 与 `update` 的区别是最常见考点：**install 尊重 lock，update 重新解析并改写 lock**。

## PSR-4 自动加载

```json
{
    "autoload": {
        "psr-4": {
            "App\\": "src/"
        }
    }
}
```

命名空间 `App\Service\OrderService` 对应文件 `src/Service/OrderService.php`。修改 `autoload` 后执行 `composer dump-autoload`。

## 镜像加速

```bash
# 全局配置阿里镜像
composer config -g repos.packagist composer https://mirrors.aliyun.com/composer/

# 仅当前项目
composer config repos.packagist composer https://mirrors.aliyun.com/composer/

# 取消全局镜像
composer config -g --unset repos.packagist
```

## 脚本

```json
{
    "scripts": {
        "test": "phpunit",
        "post-install-cmd": [
            "@php artisan optimize --no-interaction"
        ]
    }
}
```

```bash
composer test
```

## 常见问题

**Q：`composer install` 报内存溢出？**
A：设置 `php -d memory_limit=-1 $(which composer) install`，或优化 `php.ini` 的 `memory_limit`。

**Q：依赖冲突怎么排查？**
A：`composer why-not vendor/package version` 查看阻塞来源；`composer why vendor/package` 查看依赖链。

**Q：类没找到（Class not found）？**
A：先 `composer dump-autoload`；再核对 PSR-4 路径与命名空间大小写是否完全一致。

## 总结

Composer 三原则：**lock 提交、vendor 忽略、install 部署 update 开发**。

## 相关知识

- [PHP 环境配置](/php/environment-setup)
- [PHP 面向对象](/php/oop)
