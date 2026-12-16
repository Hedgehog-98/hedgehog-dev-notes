---
title: PHP 环境配置
description: PHP 开发环境：多版本管理、常用扩展与 Composer 安装配置。
date: 2026-12-17
category: PHP
tags:
  - PHP
  - 环境配置
type: tutorial
level: beginner
featured: false
---

# PHP 环境配置

## 内容简介

配置本地 PHP 开发环境的完整流程：版本管理、常用扩展、Composer 与调试工具。

## 版本管理

macOS 推荐用 Homebrew 或 Herd 管理多版本：

```bash
# Homebrew 方式
brew install php@8.3
brew link php@8.3

# 验证
php -v
```

Windows 环境可用 phpstudy / Laragon 管理多版本（按实际项目需要选择）。

## 常用扩展清单

日常开发与框架要求的高频扩展：

| 扩展 | 用途 |
| :--- | :--- |
| `mbstring` | 多字节字符串（中文处理必装） |
| `pdo_mysql` | MySQL 数据库连接 |
| `curl` | HTTP 请求 |
| `gd` / `imagick` | 图片处理 |
| `redis` | Redis 客户端 |
| `opcache` | 生产环境性能优化（必开） |
| `xdebug` | 开发环境调试（生产禁用） |

检查已加载扩展：

```bash
php -m
php --ini   # 查看加载的 php.ini 路径
```

## Composer

```bash
# macOS
brew install composer

# 或官方安装器
curl -sS https://getcomposer.org/installer | php
```

国内加速（阿里镜像）：

```bash
composer config -g repos.packagist composer https://mirrors.aliyun.com/composer/
```

详细用法见 [Composer 基础](/php/composer)。

## 内置开发服务器

快速启动，无需 Nginx：

```bash
php -S localhost:8000 -t public/
```

仅用于本地开发，生产环境必须使用 Nginx + PHP-FPM（见 [Nginx 反向代理](/engineering/nginx-reverse-proxy)）。

## 常见问题

**Q：`php -v` 与 Web 环境的 PHP 版本不一致？**
A：CLI 与 FPM 加载的是不同 php.ini（`php --ini` vs `phpinfo()`），改配置时两边都要确认。

**Q：扩展装了但不生效？**
A：确认 `extension=xxx.so` 写在正确加载的 php.ini 中，并重启 PHP-FPM。

## 总结

环境配置四步：**装 PHP → 装扩展 → 配 Composer → 内置服务器跑通**。

## 相关知识

- [PHP 基础语法](/php/basic-syntax)
- [Composer 基础](/php/composer)
