# 终端的初始设置

操作系统自带的终端已经足够用于 React 开发。编辑器的集成终端也很方便，因为它能和项目文件并排显示。主题、字体和提示符装饰可以改善使用体验，但不会改变命令本身的行为。

## 明确选择 Shell

大多数 JavaScript 文档展示的是 Bash、Zsh 等 POSIX 风格 Shell 命令。PowerShell 同样可以运行 Node.js 工具，但环境变量赋值、命令串联等 Shell 特性使用不同语法。

在 Windows 上，选择一种一致的环境：

- 使用 PowerShell，并在必要时转换 Shell 专属语法。
- 当项目依赖 Linux 工具，或需要接近 Linux 部署环境的行为时，使用适用于 Linux 的 Windows 子系统（WSL）。

WSL 内部文件与 Windows 主机文件的路径和权限行为可能不同。如果 Linux 工具的性能和语义很重要，应把 WSL 项目放在 Linux 文件系统中。

## 运行一条安全的命令

打开终端并输入：

```sh
echo "hello world"
```

Shell 会把这一行拆成命令 `echo` 和参数 `"hello world"`。引号让包含空格的内容保持为一个参数。命令输出参数后就会退出，于是新的提示符再次出现。

文档有时会用 `$` 表示提示符：

```text
$ npm install
```

实际只输入 `npm install`；`$` 不是命令的一部分。同样，不要把命令执行后的输出再次复制到 Shell 中。

开始执行安装说明前，先确认当前使用的 Shell 和目录：

```sh
pwd
echo "$SHELL"
```

`echo "$SHELL"` 在许多 POSIX 环境中有用，但它不是通用的 Shell 检测方法。在 Windows PowerShell 中，可以通过提示符和 `$PSVersionTable` 判断环境。关键在于明确当前 Shell 接受哪一种语法。
