# 在文件系统中导航

Shell 命令会相对于**当前工作目录**运行。在安装包、执行脚本或修改文件之前确认所在目录，可以避免许多不必要的错误。

下面几条命令覆盖了最基本的导航流程：

```sh
pwd
ls
cd projects
pwd
```

- `pwd` 输出当前目录。
- `ls` 列出其中的内容。
- `cd path` 切换当前目录。

路径可以是从文件系统根目录开始的**绝对路径**，也可以是从当前目录开始的**相对路径**：

```sh
cd /Users/alex/projects/reader
cd projects/reader
```

有几个路径片段具有特殊含义：

- `.` 表示当前目录。
- `..` 表示父目录。
- 常见 POSIX Shell 会把 `~` 展开为当前用户的主目录。
- POSIX 系统使用 `/` 分隔路径；Windows 原生路径通常使用 `\`。

可以组合多个片段，不必逐层进入目录：

```sh
cd ~/projects/reader/src/components
cd ..
cd -
```

`cd ..` 进入父目录。在常见 POSIX Shell 中，`cd -` 会切换回上一个目录。

路径中包含空格或可能被 Shell 解释的字符时，应使用引号：

```sh
cd "Design Projects/reader app"
```

长路径不要完全依靠记忆输入，而应使用 Tab 补全。先输入开头几个字符，再按 Tab；如果匹配唯一，Shell 会自动补全，否则会显示候选项。补全既能减少拼写错误，也能确认路径确实存在。

相对模块导入同样使用 `.` 和 `..`，但它由 JavaScript 模块系统相对于发起导入的文件解析，与终端的当前工作目录无关：

```js
import Button from '../Button.js';
```
