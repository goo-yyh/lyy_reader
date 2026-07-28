# 提示 N 的诡计

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.05-tips-n-tricks

这些年来,我得到了一些 漂亮的小终端提示。 他们不是 *critical*,但有助于改进开发者使用终端的经验.

## 循环和拖动命令

许多终端应用程序会保留您在特定会话中运行的每个命令的日志. 您可以使用“ 上” 箭头循环通过先前的命令 。

如果我知道最近我运行了一个命令,通常比打"上"几次更快,而不是从头打出来!

再来一个 *amazing* 刚才我学到的小把戏: `-` 字符键。

假设我们想在两个目录之间反弹 `cd`。我们可以输入整个路径,一遍又一遍:

> 视频跳过 。

## 清理终端

与清晰的办公桌一样,清晰的终端可以导致清晰的思维.

实现这一点有几种方法。 有一个 `clear` 命令,它会删除所有先前输入的命令,并让它看起来像你刚刚开始一个新的终端会话。

还有一条通用的捷径 `ctrl` + `L`。这与 `clear` 命令。 它应该跨越macOS,Windows,和Linux.

这个命令/短器在Bash/Zsh内部执行. 它是壳体环境的一部分. 这意味着它只在壳体闲置时,即有急迫等待接收指令时才起作用.

某些终端应用程序也执行自己的快捷键,这些快捷键可以工作 **even while the shell is busy.** 以下是我所知的捷径列表:

- 在 macOS 上,横过任何外壳(Terminal.app, iTermin2, Hyper),快捷键是
  
  ⌘
  
  +
  
  页:1
- 如果您在非 MacOS 平台中使用 Hyper, 快捷键是
  
  缩写
  
  +
  
  变换
  
  +
  
  页:1
  
  .

**These application-level shortcuts are way better.** 贝壳忙的时候也可以用

例如,让我们假设你在运行一个dev服务器. 这是一个长期的过程,所以 `ctrl` + `L` 快捷键不起作用 。 当您在项目上工作时,许多消息会登录在终端窗口. 应用程序快捷键允许您清除 stale 日志, 好像归档旧邮件一样 。 **This is really helpful,** 也是现代终端应用 如何让我们生活更加轻松的伟大例子

感谢 [Aleksandr](https://twitter.com/hovhaDovah/status/1516444641960382466) 还有Joseph Cagle 帮助我理解 这在非 MacOS 平台上是如何运作的!

## 别名

偶尔我会发现自己一遍又一遍地打出同样的命令. 如果这个命令很长或者很复杂,那么每一次都要打出来,然后逐字记起来,就很烦人.

巴什和兹什支助 *aliases*,一种创建自定义快捷键的方法。 例如,我可以设置它 这样,每当我进入 `hi`自动运行 `echo "Hello World!"`:

![Running the 'alias' command, to create an alias for the echo command](../../images/13_tools_of_the_trade_07_01_running_the_alias_command_to_create_an_alias_for_the_echo_command.png)

设置别名有点超出此教程的范围, 并且根据您的 shell 语言, 指令也有些不同 。 以下是一些更深入的有益的教程:

- 巴什别名
- Zsh 别名

## 切换到 GUI 文件探索器

除非您已经与终端达到黑带状态,否则会有一些时间您想要在GUI文件探索器中打开工作目录.

在马科斯, `open .` 命令将这样做 :

那个 `open` 命令一般用于打开一个文件,同样的方式是双击一个文件在GUI文件探索器中打开它。

当我们试图打开一个 *directory*然而,它会选择打开一个新的Finder窗口,显示该目录的内容.

自从点字符(`.`)指当前目录, `open .` 允许我们从终端切换到Finder,继续我们在终端外的工作.

在 Windows 上,您可以使用 `explorer .`

关于Linux, `xdg-open` 可用于打开文件, 或当前目录, 尽管这可能无法在所有 Linux 分发中工作 。

## 链式命令

每当我复制一个新项目的时候 Github我通常想连续做两件事:

- npm 安装
  
  ,以获取第三方依赖关系
- npm 运行 dev
  
  ,用于启动本地开发服务器

那个 `npm install` 命令通常需要几分钟。 我没有时间去观看依赖性下载, 所以我会经常用推特来分散注意力。 接下来的事情我知道, 20分钟已经过去, 我完全忘了我要去 启动一个dev服务器。

我们可以用 *chaining*。这里是这样运作的:

![Chaining two NPM commands with double ampersands](../../images/13_tools_of_the_trade_07_02_chaining_two_npm_commands_with_double_ampersands.png)

那个 `&&` 操作员允许我们将多个命令连在一起. 第一个命令会被执行, `npm install`。一旦完成,第二个命令将自动运行,启动dev服务器。

一旦我得到了锁链的吊链, 我开始在任何地方使用它。 我会经常排队 一堆吉特命令:

```
git add . && git commit -m "Stuff" && git push origin main
```

## 终端板块和标签

好吧,让我们谈谈 如何保持我们的工作空间。

运行 Dev 服务器 `npm run dev` 这是一个长期的过程。 我经常有dev服务器运行不间断 几个星期一次!

当终端会话忙于任务时,它无法接受额外的命令. 记住,该提示是用来显示终端正在等待命令;如果我们看不到一个提示,我们就不能在指定的会话中运行任何东西!

幸运的是,现代终端应用程序使得许多终端会话在同一应用程序中运行变得容易.

在Hyper中,可以通过选择 Shell - > 将窗口分割成多个垂直窗体 分头行动 在macOS上,快捷键是 `Shift` + `⌘` + `d`由此设立了两个独立的会议:

![Two terminal sessions, one on top of the other](../../images/13_tools_of_the_trade_07_03_two_terminal_sessions_one_on_top_of_the_other.png)

通过将窗口分成多个会话,顶部会话可以专注于运行dev服务器,并突出错误和其它重要信息. 最底层会话可用于运行较短的任务.

有时,项目需要多个长期运行的任务;也许我们有一个dev服务器 *and* 测试观察者。 这样的话,我们就把窗户分成三场

在Hyper中,我们也可以创建 *multiple tabs*。可以用 Shell - > 新标签创建新标签。 在macOS上,快捷键与在网页浏览器中创建新标签相同: `⌘` + `t`.

**When do we use tabs vs. tiles?** 我喜欢每个项目有一个标签。 每个分页可按该具体项目需要的多个会话分为多个分页.

> 编辑器+终端安排
>
> 我这样安排我的代码编辑器和终端应用程序:
>
> ![Screenshot of my code setup, with a two-pane code editor on the left and a terminal column on the right, split vertically into 2 sessions](../../images/13_tools_of_the_trade_07_04_screenshot_of_my_code_setup_with_a_two_pane_code_editor_on_the_left_and_a_termin.png)
>
> 我使用一个27"显示器,这个尺寸只是足够大,可以支持两个全高码视图和一个终端应用程序,最多可以有3个分割的面板. 代码编辑器占用了2/3的可用水平空间.
>
> 我用这个 [Rectangle](https://rectangleapp.com/) 管理窗口位置。 使用键盘快捷键,我可以快速地将我的编辑器和终端应用程序解析到位.
>
> 矩形是 macOS 的特异性, 但这里有一些对其他平台的建议:
>
> - 对于Windows 11,您可以使用内置的平板特性,其中
>
>   窗口
>
>   +
>
>   页:1
>
>   .
> - 对于 Windows 10, 您可以使用
>
>   FancyZones 工具软件
>
> 我不熟悉Linux的任何工具;有建议请在Discord告诉我!
>
> 我还想说: *super subjective.* 你可能更喜欢使用安装在代码编辑器中的终端工作,这完全有效!
