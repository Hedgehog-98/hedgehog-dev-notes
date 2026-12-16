---
title: Docker 基础
description: 镜像、容器、常用命令与 Dockerfile 编写要点。
date: 2026-12-17
category: Engineering
tags:
  - Docker
  - 容器
type: tutorial
level: beginner
featured: true
---

# Docker 基础

## 内容简介

Docker 的核心概念、高频命令与 Dockerfile 最佳实践。

## 核心概念

| 概念 | 类比 | 说明 |
| :--- | :--- | :--- |
| 镜像 Image | 安装包 | 只读模板，分层存储 |
| 容器 Container | 运行中的程序 | 镜像的运行实例 |
| 仓库 Registry | 应用商店 | 存放镜像（Docker Hub 等） |
| Dockerfile | 菜谱 | 构建镜像的脚本 |

## 高频命令

```bash
# 镜像
docker pull nginx:1.27-alpine
docker images
docker rmi <image>

# 容器生命周期
docker run -d --name web -p 8080:80 nginx:1.27-alpine
#  -d 后台  --name 命名  -p 宿主端口:容器端口

docker ps               # 运行中
docker ps -a            # 全部
docker stop / start / restart web
docker rm web           # 删除（先 stop）
docker logs -f --tail 100 web   # 日志
docker exec -it web sh  # 进入容器（alpine 用 sh）

# 清理
docker system df              # 占用统计
docker system prune           # 清理无用资源（谨慎）
```

## Dockerfile 要点

```dockerfile
# 选小体积基础镜像，锁定版本
FROM node:22-alpine AS build
WORKDIR /app

# 先拷贝依赖清单，利用层缓存
COPY package*.json ./
RUN npm ci

# 再拷贝源码
COPY . .
RUN npm run build

# 运行阶段：多阶段构建，只带产物
FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

优化原则（按收益排序）：

1. **多阶段构建**：运行镜像不带构建工具链。
2. **层缓存友好**：变动少的步骤放前面（依赖先于源码）。
3. **小基础镜像**：alpine / slim 系列。
4. **合并 RUN**：减少层数，同层清理缓存。

## 数据卷

```bash
docker run -v /host/data:/var/lib/data app   # 绑定挂载
docker run -v appdata:/var/lib/data app      # 命名卷（推荐）
docker volume ls
```

容器层是临时的——**所有持久数据必须放卷**。

## 常见问题

**Q：容器一启动就退出？**
A：前台进程结束容器即停止。检查 CMD 是否前台运行（如 nginx 的 `daemon off;`），用 `docker logs` 看退出原因。

**Q：镜像越拉越大？**
A：`.dockerignore` 排除 node_modules/.git；RUN 中安装后同层清理（`rm -rf /var/cache/apk/*`）；改用多阶段构建。

**Q：容器内连不上宿主机服务？**
A：Mac/Win 用 `host.docker.internal`；Linux 加 `--add-host=host.docker.internal:host-gateway`。

## 总结

Docker 三条军规：**多阶段构建、层缓存有序、数据进卷**。

## 相关知识

- [Docker Compose](/engineering/docker-compose)
- [Linux 常用命令](/engineering/linux-commands)
