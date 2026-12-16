---
title: HTTP 基础
description: 请求方法、状态码、头部、Cookie 与 HTTPS 握手要点。
date: 2026-12-17
category: Computer Science
tags:
  - HTTP
  - 网络
type: concept
level: beginner
featured: true
---

# HTTP 基础

## 内容简介

HTTP 是 Web 的通用语言。本文整理请求响应模型、方法语义、状态码、缓存与 HTTPS。

## 请求响应模型

```text
客户端                          服务端
  │  ── 请求行 + 头部 + body ──→  │
  │  ←─ 状态行 + 头部 + body ──  │
```

```text
GET /api/users/1 HTTP/1.1        ← 请求行：方法 路径 版本
Host: example.com
Authorization: Bearer xxx
Content-Type: application/json

HTTP/1.1 200 OK                  ← 状态行
Content-Type: application/json
Cache-Control: max-age=3600

{"id": 1}
```

## 方法语义

| 方法 | 语义 | 幂等 |
| :--- | :--- | :--- |
| GET | 读取 | ✅ |
| POST | 创建/提交 | ❌ |
| PUT | 全量替换 | ✅ |
| PATCH | 部分更新 | ❌ |
| DELETE | 删除 | ✅ |

**幂等**：同一请求执行多次与一次效果相同。网络重试只对幂等方法安全。

## 状态码速查

| 段 | 含义 | 高频成员 |
| :--- | :--- | :--- |
| 2xx | 成功 | 200 OK / 201 Created / 204 No Content |
| 3xx | 重定向 | 301 永久 / 302 临时 / 304 缓存有效 |
| 4xx | 客户端错误 | 400 参数 / 401 未认证 / 403 无权限 / 404 / 429 限流 |
| 5xx | 服务端错误 | 500 内部错误 / 502 网关后端挂 / 504 网关超时 |

记忆锚点：**4xx 是「你」的问题，5xx 是「我」的问题**。

## 缓存

```text
强缓存：Cache-Control: max-age=31536000（带指纹的静态资源）
协商缓存：ETag / Last-Modified，304 时免传输 body
```

实践组合：`index.html` 不强缓存，`assets.[hash].js` 一年强缓存。

## Cookie 与认证

- Cookie 按**域名**存储、每次同域请求自动携带；`HttpOnly` 防 JS 读取、`Secure` 仅 HTTPS、`SameSite` 防 CSRF。
- Token（JWT）方式则由客户端显式放 `Authorization` 头，无自动携带的 CSRF 面。

## HTTPS 握手（TLS 1.3 概览）

1. ClientHello：客户端发随机数 + 支持的密码套件。
2. ServerHello + 证书：服务端返回随机数与**证书链**。
3. 证书校验：验证签发链与域名。
4. 密钥协商（ECDHE）：双方算出对称会话密钥，此后全部对称加密。

意义：**加密（防窃听）+ 完整性（防篡改）+ 身份认证（防冒充）**。

## 常见问题

**Q：GET 能有 body 吗？**
A：规范不禁止但语义上无定义，多数服务器/代理会忽略。查询参数才是正途。

**Q：301 与 302 如何选？**
A：永久迁移用 301（SEO 权重转移、浏览器缓存）；临时跳转必须 302/307，避免浏览器记住。

## 总结

HTTP 三个必懂机制：**方法幂等性、缓存两级（强/协商）、HTTPS 的三个保证**。

## 相关知识

- [TCP/IP 基础](/computer-science/tcp-ip-basics)
- [Nginx 反向代理](/engineering/nginx-reverse-proxy)
