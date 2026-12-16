---
title: Linux 权限与进程
description: 文件权限模型、chmod/chown、进程管理与系统服务。
date: 2026-12-17
category: Engineering
tags:
  - Linux
  - 权限
  - 进程
type: concept
level: beginner
featured: false
---

# Linux 权限与进程

## 内容简介

理解 Linux 的权限模型与进程管理，是服务器运维的地基。

## 文件权限模型

```bash
ls -l
-rw-r--r--  1 deploy staff  1024 Dec 17 10:00 app.log
```

权限位含义：

```text
-          rw-       r--       r--
文件类型   属主(u)   属组(g)   其他(o)
           读4写2执1 读4       读4
```

- `r`=4 读、`w`=2 写、`x`=1 执行；`rw-r--r--` 即 644。
- 目录的 `x` 表示「可进入」，没有 x 即使有 r 也无法 cd。

## chmod 与 chown

```bash
chmod 644 app.log        # 数字法
chmod u+x deploy.sh      # 给属主加执行
chmod -R 755 public/     # 递归

sudo chown deploy:deploy app.log   # 改属主:属组
sudo chown -R www-data:www-data storage/
```

典型约定：脚本 755、普通文件 644、密钥 600。

## 进程管理

```bash
ps aux | grep node       # 快照查找
top                      # 交互式（P 按CPU排序，M 按内存）
kill <pid>               # 优雅终止（SIGTERM）
kill -9 <pid>            # 强杀（SIGKILL，最后手段）
pkill -f "node server"   # 按命令名杀
```

前后台：

```bash
cmd &          # 后台运行
jobs           # 后台任务列表
fg %1          # 调回前台
nohup cmd &    # 挂断不退（长任务常用）
```

## 系统服务 systemd

```bash
systemctl status nginx     # 状态
sudo systemctl start nginx
sudo systemctl enable nginx   # 开机自启
journalctl -u nginx -f        # 服务日志实时追踪
journalctl -u nginx --since "1 hour ago"
```

现代 Linux 服务器一律把自建服务注册为 systemd unit，而不是裸 nohup。

## 常见问题

**Q：`Permission denied` 排查顺序？**
A：`ls -l` 看权限位 → `whoami` 看当前用户 → 判断需要 chmod 还是 chown/sudo。

**Q：端口被占用？**
A：`lsof -i :3000` 或 `ss -tlnp | grep 3000` 找到 PID 后 kill。

**Q：kill 之后进程还在？**
A：进程处于不可中断态（D 状态）或还有子进程；先 `ps -ef | grep <pid>` 查清进程树再处理。

## 总结

权限记三组数字 **644 / 755 / 600**，进程管理优先 **SIGTERM + systemd**，强杀永远是最后手段。

## 相关知识

- [Linux 常用命令](/engineering/linux-commands)
- [Nginx 反向代理](/engineering/nginx-reverse-proxy)
