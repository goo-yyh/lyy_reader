# 地方发展

Source: https://courses.joshwcomeau.com/joy-of-react/project-wordle/03-dev-server

整个课程到目前为止, 你一直在建设你的 React 在这个课程平台内嵌入式代码操场中的技巧. 这个部件对于更小的自成一体的练习来说是很棒的,但它并不完全适合这里的任务.

相反,我们将在本地开发机上下载并运行该项目.

> 不是你第一次骑马?
>
> 这个教训是让项目下载 并运行在您的本地开发机器上。 如果你已经对吉特很熟悉 NPM你可以跳过这个课。
>
> 这是 Github Repo URL,用于复制和运行 NPM:
>
> - https://github.com/joy-of-react/project-wordle

> 一个在线备份
>
> 为了取得最好的结果,我建议在你的本地机器上运行这个项目。 也就是说,如果你在开发环境的建立和运行上有困难的话,就会有备用选项使用 CodeSandbox:
>
> - 有关工作 CodeSandbox
>
> CodeSandbox 是一个在线开发环境。 您需要创建一个账户来创建您自己的项目可编辑副本 。
>
> 那个 `README.md` 文件包含您要完成此工程的所有信息 。

## Node, NPM命令行

在这个课中,我们将使用 Node.js通过命令行安装依赖关系并运行本地开发服务器.

**Not sure how to use these tools?** 那个 [Tools of the Trade](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade) 奖金模块涵盖你需要知道的一切。 以下是最关键的经验教训:

1. 终端
  
  和相关子课余
2. 代码编辑器
3. Node联合国 NPM
  
  和相关子课余

如果你是现代前端开发的相对新人 我建议你通过 **[entire bonus module](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade)!**

如果你有任何问题,请随意问Discord。

## 下载源代码

项目源代码存在于 Github,在以下 URL 中: [https://github.com/joy-of-react/project-wordle](https://github.com/joy-of-react/project-wordle).

如果你对Git很熟悉,你可以将这个项目叉开,复制到自己的电脑上.

如果你对Git不熟悉,可以下载包含所有所需内容的.zip文件:

![Screenshot showing where the “download” button is found on the linked Github page](../../images/03_project_wordle_03_01_screenshot_showing_where_the_download_button_is_found_on_the_linked_github_page.png)

我建议建立一个 `/joy-of-react` 此目录和未来 Joy of React 工程, 但你可以复制/复制项目, 只要对您最有效!

## 运行本地开发服务器

正如我们迄今学到的 现代 React 应用需要一些相当复杂的工具。 我们需要做一些事情,比如:

- 编译我们的 JSX 进入平原 JavaScript.
- 把我们所有的人都包起来
  
  页:1
  
  合并文件,因此浏览器不必下载几十/百个文件.
- 压缩和缩小我们的 JS 以便捆绑更小。

现在,幸运的是,我们不需要手动配置这些东西。 有许多能为我们管理这一切的奇妙工具,为我们提供了一个从这些特点中受益的友好途径。

在这个项目中,我们将使用 [Parcel](https://parceljs.org/)这是一个现代的,超快的,包含电池的建造工具 为我们隐藏了所有的复杂性。

要运行本地开发服务器,我们首先需要安装第三方依赖性(例如. React帕塞尔 这可以通过 `cd`- 进入根工程文件夹并运行以下命令:

```bash
npm install
```

一旦依赖性被下载,您就可以运行一个dev服务器,其命令如下:

```bash
npm run dev
```

这将启动本地开发服务器 。 终端输出应该是这样的:

![Terminal output showing a development server successfully booted up](../../images/03_project_wordle_03_02_terminal_output_showing_a_development_server_successfully_booted_up.png)

我们从这个输出中可以看到本地开发服务器运行于 `http://localhost:1234`。在大多数终端应用程序中,您应该能够点击此URL访问浏览器。 如果点击无效,可以复制/粘贴.

您应当看到以下内容:

![Screenshot of a browser window showing the title “Word Game”, and not much else](../../images/03_project_wordle_03_03_screenshot_of_a_browser_window_showing_the_title_word_game_and_not_much_else.png)

如果你看到这个,你都准备好了!

## 解决问题

### 马洛克问题

最近,有几名学生报告说发生了这个错误:

```
malloc: Incorrect checksum for freed object 0x1234: probably modified after being freed.
```

这似乎是一个问题 随着最新发布 Node. Js. 为了修复它,可以切换到LTS(Long Term Support)版本. 在编写本报告时,这是第20.18版。

我建议使用 [NVM](https://github.com/nvm-sh/nvm) (Node 版本管理器,它允许您在多个版本之间安装和跳转 Node/NPM这非常方便,因为不同的项目不同 Node 版本要求.

如果你是一个窗口用户,你需要 [set up WSL](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.01-initial-setup#windows-setup) 为了利用NVM.

### win32-x64 个问题

如果你使用Windows,你可能会遇到这样的问题:

```
Error: The specified module could not be found.
C:\Users\josh\project-wordle\node_modules\@parcel\fs-search\fs-search.win32-x64-msvc.node
    at Object.Module._extensions..node (internal/modules/cjs/loader.js:1144:18)
  code: 'ERR_DLOPEN_FAILED'
```

如果您的计算机缺少微软Visual C++,则会发生这种情况. 您可以在此下载 :

- 视觉 C++ 2015年可修复Visual Studio

**You can also fix this issue by moving to WSL (Windows Subsystem for Linux).** 这使得您可以在Windows内运行Linux,这一般能解决许多问题,因为其中有许多软件包和工具 JavaScript 建立社区时铭记了Linux/macOS。

我同意设置WSL的指示:

- 交易工具, 窗口设置

### 热重装不工作

有些学生报告说,“热重装”功能行不通。 保存更改时, 页面不会自动更新,

我们发现了两个主要原因:

1. 如果您正在使用 WSL (Windows subsystem for Linux),项目文件必须存储在 Linux 内, 以便 Parcel 管理所有 dev 服务器文件 。 最简单的设置方法是运行
  
  git 克隆软件
  
  直接从 WSL 终端命令。
2. Neovim在编辑文件时会销毁和重现文件,这意味着Parcel永远不会收到"编辑"信号. 你可以通过运行来修正
  
  : 设置备份=是
  
  在尼欧维姆内部

### 缺少 @ parcel/ 核心依赖

一些学生犯了这样的错误:

```
@parcel/core: Failed to resolve 'public/index.html'
@parcel/resolver-default: Could not resolve module "@parcel/core" from ".../node_modules/@parcel/resolver-default/node_modules/@parcel/fs/lib/index.js"
```

这是与旧版本的 NPM。如果您更新了最新版本的 Node/NPM,它应该解决这个问题。

我建议使用 [NVM](https://github.com/nvm-sh/nvm) (Node 版本管理器,它允许您在多个版本之间安装和跳转 Node/NPM这非常方便,因为不同的项目不同 Node 版本要求.

如果你是一个窗口用户,你需要 [set up WSL](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.01-initial-setup#windows-setup) 为了利用NVM.

### 审计警告

当你第一次跑的时候 `npm install`你可能会注意到一些警告, 包括一些非常可怕的警告,

![Screenshot of a terminal output showing “2 high severity vulnerabilities”](../../images/03_project_wordle_03_04_screenshot_of_a_terminal_output_showing_2_high_severity_vulnerabilities.png)

**Here's the good news:** 无需采取行动。 没有实际的弱点,这个可怕的信息是一个虚假的警报.

NPM 安装依赖关系时将进行安全审计,但审计程序目前存在严重缺陷。 React 开发者,以至于完全不可信.

我们安装的99%的依赖 只能靠本地开发机运行 他们不会被包含 在我们的最后捆绑, 或运往最终用户。 因此,脆弱性的实际风险是微不足道的。

如果你想知道更多,你可以读一个 [deep dive about NPM audit](https://overreacted.io/npm-audit-broken-by-design/) 由 React 核心团队成员丹·阿布拉莫夫.

## 查看读取器

对于本课程的项目, **the `README.md` is your home base.** 它包括每项工作的指示,包括显示预期结果的有用全球信息框架。

如果你使用VS代码作为编辑器,我 *strongly* 建议使用其内置的标记下显示器:

除了有用的格式化外,此视图允许您 *see the images*这一点至关重要。

我们要的指令是 `Markdown: Open Preview`要输入此命令,请按 QQ + Shift + P 打开命令调色板。
