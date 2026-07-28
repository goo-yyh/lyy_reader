# 本地开发

Wordle 是一个多文件项目，因此完整的本地开发环境更适合进行编辑、依赖管理和端到端测试。本节会介绍如何获取项目文件、安装依赖、启动开发服务器，并排查常见的环境问题。

> 已经熟悉 Git 和 NPM？
>
> 克隆 [project-wordle 仓库](https://github.com/joy-of-react/project-wordle)，在项目根目录运行 `npm install` 和 `npm run dev`，然后以 `README.md` 为练习入口即可。

## 准备 Node、NPM 与命令行

这个项目通过命令行调用 Node.js 和 NPM。NPM 负责安装依赖和执行项目脚本，Parcel 则负责转换 JSX、打包模块并启动本地服务器。

Node 版本应优先遵循项目仓库中的 `.nvmrc`、`.node-version` 或 `package.json` 的 `engines` 字段。如果仓库没有指定版本，使用仍受支持的 Node.js LTS 版本通常最稳妥。

## 获取项目文件

项目位于 [project-wordle GitHub 仓库](https://github.com/joy-of-react/project-wordle)。

熟悉 Git 时，可以先 fork 仓库，再把自己的副本克隆到本地。这样便于保存提交和同步修改。不使用 Git 时，也可以在仓库页面打开 **Code** 菜单，选择 **Download ZIP**，然后解压到有写入权限的目录。

![GitHub 页面中“下载”按钮的位置](../../images/03_project_wordle_03_01_screenshot_showing_where_the_download_button_is_found_on_the_linked_github_page.png)

建议为开发项目建立单独的目录，例如 `/projects`，但不要把项目放进另一个现有 Node 项目的内部，以免混淆依赖和 Git 仓库边界。

## 启动本地开发服务器

现代 React 应用需要把 JSX 转换成浏览器能够执行的 JavaScript，把多个模块打包，并在开发期间自动刷新页面。本项目使用 [Parcel](https://parceljs.org/) 完成这些工作，不需要手动配置构建流程。

在终端进入项目根目录，也就是包含 `package.json` 的目录，然后安装依赖：

```bash
npm install
```

安装成功后启动开发服务器：

```bash
npm run dev
```

终端会输出本地地址，通常是 `http://localhost:1234`：

![开发服务器成功启动后的终端输出](../../images/03_project_wordle_03_02_terminal_output_showing_a_development_server_successfully_booted_up.png)

在浏览器中打开终端显示的实际地址。初始页面应显示 “Word Game” 标题：

![浏览器窗口显示“Word Game”标题](../../images/03_project_wordle_03_03_screenshot_of_a_browser_window_showing_the_title_word_game_and_not_much_else.png)

看到这个页面，说明依赖、入口文件和开发服务器都已正常工作。保持该终端进程运行；结束开发服务器时按 `Ctrl + C`。

## 故障排查

排查环境问题时，先确认当前目录正确，再记录 `node --version`、`npm --version` 和完整错误信息。删除依赖或更换版本之前，最好保留 `package-lock.json`，因为它定义了项目原本解析出的依赖树。

### malloc 错误

某些 Node 与原生依赖的组合可能出现类似错误：

```text
malloc: Incorrect checksum for freed object 0x1234: probably modified after being freed.
```

先检查仓库要求的 Node 版本，并切换到与之匹配的受支持版本。可以使用 [NVM](https://github.com/nvm-sh/nvm) 安装和切换多个 Node 版本。切换版本后，重新运行 `npm install`，让原生依赖针对当前运行时正确安装。

Windows 用户可以在 WSL 中配合 NVM，也可以使用兼容 Windows 的 Node 版本管理器。切换版本后，要在同一环境中重新安装依赖，不要复用由另一套运行时生成的 `node_modules`。

### win32-x64 原生模块错误

Windows 可能出现以下错误：

```text
Error: The specified module could not be found.
C:\Users\developer\project-wordle\node_modules\@parcel\fs-search\fs-search.win32-x64-msvc.node
    at Object.Module._extensions..node (internal/modules/cjs/loader.js:1144:18)
  code: 'ERR_DLOPEN_FAILED'
```

这通常表示原生模块未能加载。确认 Node 架构与系统一致，并安装项目依赖所需的 Microsoft Visual C++ Redistributable。另一种做法是在 WSL 中完成开发，但此时不要在 Windows 与 WSL 之间共用同一个 `node_modules` 目录。

### 热更新没有生效

如果保存代码后页面不自动刷新，可以依次检查：

1. 开发服务器是否仍在运行，终端中是否出现编译错误。
2. 在 WSL 中运行 Parcel 时，项目是否位于 Linux 文件系统，而不是 `/mnt/c` 等挂载目录。
3. 编辑器是否通过删除并重建文件来保存内容。Neovim 用户可以设置 `:set backupcopy=yes`，避免文件监听器丢失修改事件。
4. 浏览器是否打开了终端当前显示的端口，而不是上一次启动遗留的地址。

### 缺少 @parcel/core

以下错误通常与依赖树不完整或 Node、NPM 版本不兼容有关：

```text
@parcel/core: Failed to resolve 'public/index.html'
@parcel/resolver-default: Could not resolve module "@parcel/core" from ".../node_modules/@parcel/resolver-default/node_modules/@parcel/fs/lib/index.js"
```

先确认正在项目根目录执行命令，再按仓库要求切换 Node 与 NPM 版本。删除不完整的安装，并根据锁文件重新安装依赖；始终在同一套运行环境中安装和运行依赖。

### NPM audit 警告

`npm install` 可能显示依赖漏洞警告：

![终端显示“2 high severity vulnerabilities”](../../images/03_project_wordle_03_04_screenshot_of_a_terminal_output_showing_2_high_severity_vulnerabilities.png)

警告不等于当前应用一定可被利用，也不应直接忽略。先阅读关联公告，确认受影响版本、攻击前提、代码路径是否可达，以及依赖只在开发环境还是也会进入生产运行时。优先进行常规依赖升级，并检查锁文件变更和测试结果。不要在不了解影响的情况下运行 `npm audit fix --force`，因为它可能安装包含破坏性变更的主版本。`npm audit --omit=dev` 可以提供只关注生产依赖的视图，但开发依赖仍可能影响开发机器和 CI。

## 使用 README

项目的 `README.md` 是五个练习的主入口，其中包含每一步的目标、建议标记结构和预期结果。开始练习前先完整阅读当前步骤，完成后逐项对照验收条件。

在 VS Code 中，可以打开命令面板并执行 `Markdown: Open Preview`，让标题、列表、代码和图片按 Markdown 形式呈现。预览只负责显示说明；真正的功能仍应在浏览器中通过输入、提交、胜负流程和控制台错误进行验证。
