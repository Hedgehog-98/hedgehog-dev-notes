---
title: Docker Compose
description: 多容器编排：compose 文件结构、常用命令与本地开发环境搭建。
date: 2026-12-17
category: Engineering
tags:
  - Docker
  - Compose
type: tutorial
level: intermediate
featured: false
---

# Docker Compose

## 内容简介

Compose 用一个 YAML 描述多容器应用，一条命令启停整套环境——本地开发环境管理的标准答案。

## 最小示例：Web + API + 数据库

```yaml
# docker-compose.yml
services:
  web:
    build: .
    ports:
      - "8080:80"
    depends_on:
      - api

  api:
    build: ./server
    environment:
      - DATABASE_URL=postgres://app:secret@db:5432/app
    depends_on:
      db:
        condition: service_healthy

  db:
    image: postgres:16-alpine
    environment:
      - POSTGRES_USER=app
      - POSTGRES_PASSWORD=secret
      - POSTGRES_DB=app
    volumes:
      - dbdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
      retries: 5

volumes:
  dbdata:
```

要点：

- 服务间用**服务名互访**（`api` 连 `db:5432`），Compose 自动建网络。
- 数据库密码等敏感值放 `.env` 文件（进 `.gitignore`），YAML 里用 `${POSTGRES_PASSWORD}` 引用。
- 有依赖关系必须写 `depends_on` + `condition: service_healthy`，裸 depends_on 只保证启动顺序不保证就绪。

## 常用命令

```bash
docker compose up -d        # 启动整套
docker compose down         # 停止并移除（卷保留）
docker compose down -v      # 连卷一起删（数据没了，慎用）

docker compose ps           # 状态
docker compose logs -f api  # 跟某个服务日志
docker compose exec api sh  # 进容器

docker compose build        # 重新构建
docker compose up -d --build  # 构建并滚动更新
docker compose restart api  # 重启单个服务
```

## 本地开发的标准用法

```yaml
services:
  db:
    image: mysql:8.0
    ports: ["3306:3306"]
    volumes:
      - dbdata:/var/lib/mysql
```

约定：**数据库/中间件容器化，业务代码本地跑**（挂载热更新），兼顾开发体验与环境一致性。CI 中则全容器化跑集成测试。

## 常见问题

**Q：改了 Dockerfile 不生效？**
A：`up` 默认不重新构建，需要 `up -d --build`。

**Q：服务之间连不上？**
A：检查是否在同一 compose 网络、是否用了服务名而非 localhost；`docker compose exec api ping db` 验证（镜像需含 ping 工具）。

**Q：数据丢了？**
A：`down -v` 会删卷。数据必须声明 `volumes` 顶层卷并挂载。

## 总结

Compose 三件事：**服务名互访、数据进命名卷、依赖加健康检查**。

## 相关知识

- [Docker 基础](/engineering/docker-basics)
- [Nginx 反向代理](/engineering/nginx-reverse-proxy)
