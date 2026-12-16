---
title: 工程实践路线
description: Linux、Docker、Nginx 到部署监控的服务器侧学习路径。
date: 2026-12-17
category: Roadmaps
tags:
  - 工程实践
  - 学习路线
  - Linux
  - Docker
type: tutorial
level: beginner
featured: false
---

# 工程实践路线

目标：掌握「代码之外」的能力——把应用稳定跑在服务器上。

## 学习步骤

| # | 知识点 | 文章 | 状态 |
| :-- | :--- | :--- | :--- |
| 01 | Linux 文件与文本命令 | [Linux 常用命令](/engineering/linux-commands) | ✅ |
| 02 | 权限与进程管理 | [Linux 权限与进程](/engineering/linux-permission-process) | ✅ |
| 03 | Docker 镜像与容器 | [Docker 基础](/engineering/docker-basics) | ✅ |
| 04 | 多容器编排 | [Docker Compose](/engineering/docker-compose) | ✅ |
| 05 | Nginx 反向代理与 HTTPS | [Nginx 反向代理](/engineering/nginx-reverse-proxy) | ✅ |
| 06 | CI/CD 与自动化部署 | 待沉淀 | ⬜ |

## 实战检查点

- [ ] 能在陌生服务器上排查「服务挂了」（进程 → 端口 → 日志 → 资源）
- [ ] 能为一个前端项目写出多阶段 Dockerfile
- [ ] 能用 Compose 一键拉起 Web + API + DB 本地环境
- [ ] 能配置 Nginx 完成 SPA 部署 + API 代理 + HTTPS

## 前置知识

- [Linux 常用命令](/engineering/linux-commands)
- [HTTP 基础](/computer-science/http-basics)
