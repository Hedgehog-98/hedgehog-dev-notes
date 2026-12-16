---
title: Linux 常用命令
description: 文件操作、文本处理、查找与打包压缩的日常命令集。
date: 2026-12-17
category: Engineering
tags:
  - Linux
  - 命令行
type: tutorial
level: beginner
featured: true
---

# Linux 常用命令

## 内容简介

服务器日常操作的高频命令集，按使用场景分组。

## 文件与目录

```bash
pwd                  # 当前目录
ls -lah              # 列表（含隐藏、人类可读大小）
cd -                 # 回上一个目录
mkdir -p a/b/c       # 递归建目录
cp -r src dst        # 递归拷贝
mv old new           # 移动/重命名
rm -rf dir           # 危险！递归强删，执行前确认三次
tree -L 2            # 目录树（需安装）
```

## 查看文件

```bash
cat / less file      # 全文 / 分页（less 中 /搜索，q 退出）
head -20 file        # 前 20 行
tail -f app.log      # 实时追踪日志（排障第一命令）
wc -l file           # 行数
```

## 查找

```bash
# 按名找文件
find . -name "*.log" -mtime +7        # 7 天前的日志
find . -type f -size +100M            # 超 100M 文件

# 按内容找（配合管道）
grep -rn "ERROR" logs/                # 递归带行号
grep -c "timeout" app.log             # 计数
```

## 文本处理三剑客速用

```bash
# 统计访问最多的 10 个 IP
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -10

# 取第二列
cut -d',' -f2 data.csv

# 替换
sed 's/http:/https:/g' config.txt
```

## 管道与重定向

```bash
cmd1 | cmd2            # 管道：前者输出作为后者输入
cmd > out.txt          # 覆盖写入
cmd >> out.txt         # 追加
cmd 2>&1 | tee log.txt # 合并错误流并落盘同时看输出
```

## 打包压缩

```bash
tar -czf app.tar.gz dir/    # 打包 + gzip
tar -xzf app.tar.gz         # 解压（记住 xfz 三兄弟）
zip -r app.zip dir/
unzip app.zip
```

## 磁盘与内存速查

```bash
df -h          # 磁盘剩余空间
du -sh dir     # 目录总大小
du -sh * | sort -rh | head   # 找出最占空间的目录
free -h        # 内存
```

## 常见问题

**Q：`rm -rf` 有后悔药吗？**
A：普通文件系统没有。纪律：删除前 `ls` 确认目标；批量删除先用 `find ... -print` 预览再换 `-delete`。

**Q：命令输出太长怎么翻？**
A：接 `| less`；搜索按 `/`，退出按 `q`。

## 总结

Linux 日常三板斧：**tail -f 看日志、grep 找内容、df/du 查空间**。

## 相关知识

- [Linux 权限与进程](/engineering/linux-permission-process)
- [Docker 基础](/engineering/docker-basics)
