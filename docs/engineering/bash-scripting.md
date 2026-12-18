---
title: Bash 脚本编程
description: 变量、条件、循环、函数与参数处理——把重复命令写成可靠脚本。
date: 2026-12-18
category: Engineering
tags:
  - Bash
  - Shell
  - 自动化
type: tutorial
level: beginner
featured: true
---

# Bash 脚本编程

## 内容简介

Bash 是 Linux/macOS 默认的 Shell，也是把重复操作自动化的最直接工具。本文覆盖写脚本必备的语法要素：变量、条件、循环、函数、参数，以及让脚本健壮运行的几个关键开关。

> 与 [Linux 常用命令](/engineering/linux-commands) 的分工：那篇是单条命令速查，本篇是把命令组织成脚本。

## 第一个脚本

```bash
#!/usr/bin/env bash
set -euo pipefail

echo "Hello, Bash!"

# 保存为 hello.sh，然后：
# chmod +x hello.sh
# ./hello.sh
```

两个细节：

- `#!/usr/bin/env bash` 是 shebang，指定解释器。用 `env` 比写死 `/bin/bash` 更可移植。
- `set -euo pipefail` 是健壮性三件套，下文详解。

## 健壮性三件套（最重要）

```bash
set -e    # 任何命令失败（非 0）立即退出，不再往下执行
set -u    # 引用未定义变量时报错，而不是静默当成空字符串
set -o pipefail  # 管道中任一命令失败，整个管道算失败
```

**为什么必须加**：默认 Bash 遇到错误会继续执行——`cd /nonexistent` 失败后脚本仍在错误目录里跑，产生难以排查的连锁问题。三个开关把"静默失败"变成"立即暴露"。

例外场景：预期某命令可能失败并要处理时，用 `|| true` 显式吞掉：

```bash
grep "pattern" file.txt || true   # 明确允许 grep 无匹配
```

## 变量

```bash
name="hedgehog"          # 定义（等号两边不能有空格！）
echo "$name"             # 使用（加双引号）
echo "Hello, ${name}!"   # 边界处用花括号

# 只读与环境变量
readonly VERSION="1.0"
export API_KEY="xxx"     # 导出给子进程

# 命令替换
today=$(date +%F)
files=$(ls -1)
```

**铁律：变量引用一律加双引号**。不加引号时空格会被拆成多个参数：

```bash
file="my notes.txt"
cat $file       # ❌ 被拆成 "my" 和 "notes.txt" 两个文件
cat "$file"     # ✅ 正确
```

单引号 vs 双引号：

```bash
echo '$name'    # 原样输出 $name（不展开）
echo "$name"    # 展开变量
```

## 条件判断

```bash
if [ -f "$file" ]; then
  echo "文件存在"
elif [ -d "$dir" ]; then
  echo "是目录"
else
  echo "都不成立"
fi
```

注意 `[` 是命令，左右必须有空格。更推荐的现代写法是双方括号 `[[ ]]`：

```bash
if [[ "$str" == *.log ]]; then        # 支持通配符匹配
  echo "日志文件"
fi

if [[ -n "$var" && -f "$file" ]]; then # 逻辑组合
  echo "都满足"
fi
```

常用测试条件：

| 条件 | 含义 |
| :--- | :--- |
| `-f file` | 是普通文件 |
| `-d dir` | 是目录 |
| `-n str` | 字符串非空 |
| `-z str` | 字符串为空 |
| `a -eq b` | 整数相等（字符串用 `=`） |
| `a -gt b` | 大于 |

## 循环

```bash
# 遍历列表
for item in apple banana cherry; do
  echo "$item"
done

# 遍历文件
for f in *.log; do
  echo "处理 $f"
done

# C 风格计数
for ((i = 0; i < 10; i++)); do
  echo "$i"
done

# while 读文件（逐行）
while IFS= read -r line; do
  echo "$line"
done < input.txt
```

`while read` 技巧：`IFS=` 防止首尾空格被裁剪，`-r` 防止反斜杠被转义——两件套是逐行处理文件的标准写法。

## 函数

```bash
log() {
  local level="$1"
  shift
  echo "[$level] $*"
}

log INFO "开始处理"
log ERROR "出错了"

# 返回值用 echo，调用处用命令替换捕获
get_version() {
  echo "1.0.0"
}
version=$(get_version)
```

要点：

- `local` 声明局部变量，避免污染全局。
- 函数没有真正的返回值（只有退出码 0-255），要"返回数据"就 `echo`，调用处用 `$(...)` 捕获。
- 退出码用 `return`：`return 1` 表示失败。

## 参数处理

```bash
#!/usr/bin/env bash
set -euo pipefail

# $0 脚本名，$1 $2... 位置参数，$# 参数个数，$@ 全部参数
echo "脚本: $0"
echo "参数个数: $#"

if [[ $# -lt 1 ]]; then
  echo "用法: $0 <文件名>" >&2
  exit 1
fi

file="$1"
```

带选项的脚本用 `getopts`：

```bash
while getopts "n:v" opt; do
  case "$opt" in
    n) name="$OPTARG" ;;
    v) verbose=true ;;
    *) echo "无效选项" >&2; exit 1 ;;
  esac
done
```

复杂 CLI 建议直接上参数解析库或改用 Python——Bash 的 `getopts` 只支持短选项。

## 数组

```bash
items=("apple" "banana" "cherry")
echo "${items[0]}"         # 第一个
echo "${items[@]}"         # 全部
echo "${#items[@]}"        # 长度

for item in "${items[@]}"; do    # 注意 @ 要加引号
  echo "$item"
done
```

## 实用模式

### 安全删除

```bash
# 危险操作前先确认路径
[[ -d "$target" ]] || { echo "目录不存在: $target" >&2; exit 1; }
[[ "$target" == / ]] && { echo "拒绝删除根目录" >&2; exit 1; }
rm -rf "$target"
```

### 临时文件与清理

```bash
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT   # 脚本退出时自动清理，无论正常还是异常

echo "工作目录: $tmp"
```

`trap ... EXIT` 是脚本里最实用的保险之一——保证临时文件不残留。

### 超时控制

```bash
timeout 30s some-command || echo "命令超时或被杀"
```

## 调试

```bash
bash -n script.sh     # 只检查语法，不执行
bash -x script.sh     # 逐行打印执行的命令（调试利器）
```

在脚本内部局部开启调试：

```bash
set -x
# 需要调试的代码
set +x
```

## 常见问题

**Q：`[` 和 `[[` 有什么区别？**
A：`[` 是 POSIX 标准命令（等价于 `test`），`[[` 是 Bash 关键字，支持通配符、正则、更安全的解析。Bash 脚本优先用 `[[`。

**Q：为什么 `set -e` 有时不生效？**
A：`set -e` 在 `if` 条件、`&&`/`||` 链、命令替换的某些上下文中被忽略。这是设计如此——这些地方本就预期失败分支存在。

**Q：脚本里能用 Linux 命令吗？macOS 怎么办？**
A：注意跨平台差异（如 GNU `sed -i` 与 BSD `sed -i` 语法不同）。脚本要给团队用时，关键命令用 `command -v` 检测或统一用可移植写法。

## 总结

写可靠 Bash 脚本的四条底线：**shebang 指定解释器、`set -euo pipefail` 暴露错误、变量引用加双引号、危险操作前校验路径**。掌握这四条，脚本就从"能跑"变成"敢在生产跑"。

## 相关知识

- [Linux 常用命令](/engineering/linux-commands) — 单条命令速查
- [Linux 权限与进程](/engineering/linux-permission-process) — 权限模型与进程管理
- [Git 高级技巧](/tools/git-advanced) — 脚本在 Git 工作流中的应用
