---
title: Nginx 反向代理
description: 反向代理配置、HTTPS、常见场景模板与排障方法。
date: 2026-12-17
category: Engineering
tags:
  - Nginx
  - 部署
  - 反向代理
type: tutorial
level: intermediate
featured: false
---

# Nginx 反向代理

## 内容简介

Nginx 是部署链路的守门人。本文整理反向代理的核心配置、HTTPS 与常见场景模板。

## 正向代理 vs 反向代理

- 正向代理：代理**客户端**，服务器不知道真实客户端（如科学上网）。
- 反向代理：代理**服务端**，客户端不知道后端结构（本篇主角）。

反向代理的价值：统一入口、负载均衡、TLS 终结、静态资源加速、隐藏后端。

## 核心配置：SPA + API 代理

```nginx
server {
    listen 80;
    server_name example.com;

    # 前端静态资源
    root /var/www/dist;
    index index.html;

    # SPA 路由回退：刷新不 404
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API 反向代理
    location /api/ {
        proxy_pass http://127.0.0.1:3000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # 静态资源缓存
    location /assets/ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

`proxy_pass` 末尾带 `/` 时会**替换** location 前缀：`/api/users` → 后端收到 `/users`。这是最常出错的细节。

## 负载均衡

```nginx
upstream backend {
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
    # least_conn;          # 最少连接策略
    # ip_hash;             # 会话保持
}

server {
    location / {
        proxy_pass http://backend;
    }
}
```

## HTTPS（Let's Encrypt）

```bash
sudo certbot --nginx -d example.com
```

certbot 自动改写 server 块：80 端口 301 到 443，证书自动续期。

## 常用命令与排障

```bash
nginx -t                     # 配置语法检查（改配置后必跑）
sudo systemctl reload nginx  # 平滑重载（不中断）
sudo tail -f /var/log/nginx/error.log
```

**502 Bad Gateway 排查顺序**：后端进程活着吗（`ss -tlnp | grep 3000`）→ proxy_pass 地址端口对吗 → 防火墙/SELinux。

## 常见问题

**Q：代理后拿到的都是 Nginx 的 IP？**
A：没传 `X-Real-IP` / `X-Forwarded-For` 头，后端框架按文档启用信任代理头。

**Q：上传大文件 413？**
A：`client_max_body_size 50m;`（默认 1m）。

**Q：WebSocket 连不上/频繁断开？**
A：location 中加：

```nginx
proxy_http_version 1.1;
proxy_set_header Upgrade $http_upgrade;
proxy_set_header Connection "upgrade";
proxy_read_timeout 300s;
```

## 总结

Nginx 配置三件套：**try_files 保 SPA、proxy_set_header 保真实 IP、nginx -t 再 reload**。

## 相关知识

- [Docker Compose](/engineering/docker-compose)
- [Linux 权限与进程](/engineering/linux-permission-process)
