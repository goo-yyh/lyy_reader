# 初始设置

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.01-initial-setup

好吧,所以有两件事我们需要做 在其他事情之前。

首先我们需要一些终端软件 这是运行命令行环境的应用程序 。

大约每个操作系统都会有一个内置终端,比如macOS的终端.app,或者Windows的指令提示. 这些应用是有效的,但是它们相当低沉. 大部分开发者选择使用其他的东西.

终端应用程序的选择不是 *super* 重要的是,只要你用现代的东西。 也就是说,我有两个主要建议:

1. 超时
  
  . Hyper是一个现代的,多平台的终端应用程序. 它很美丽,并带有一些手巧的现代特征,如能分裂成多个面板.
2. 如果使用VS代码作为代码编辑器,VS代码会随着一个强大的,现代的终端而来. 这是很好的,因为它意味着 你的代码和终端可以运行 并肩运行在同一应用程序。 您可以选择 。
  
  视图
  
  →
  
  终端
  
  .

还有许多其他有效的选择。 很久以来,我用过 [iTerm2](https://iterm2.com/) 在马科斯。 我也听过现代的好话 [Windows Terminal](https://www.microsoft.com/en-us/p/windows-terminal/9n0dx20hk701)。如果你已经有一个终端应用程序 你很高兴, 没有必要改变!

现在,终端应用只是方程式的一半. 我们还需要确保我们运行的权利 *shell language*.

当我们将命令输入终端并按“进入”键时,该命令将由shell语言解释。 本质上是终端应用内部运行的环境.

最流行的外壳语言是 **Bash**。当在线看到命令行指令时,指令很可能是假设Bash. 这是大多数Linux发行版使用的默认 shell语言.

现代macOS版本飞船 **Zsh** 而不是巴什,但Zsh非常相似:它是同一个"家族"的一部分,并且几乎共享所有相同的指令. 为了我们的目的,它们可以互换使用。

如果你使用Linux或macOS,你可以走了。 你的电脑已经使用了一种"行业标准"的外壳语言. 但是如果你在使用Windows, 我们还有工作要做。

> 有用的类比
>
> 您是否曾在您的网页浏览器中打开开发者控制台以运行一些任意操作 JavaScript 密码?
>
> ![Screenshot of the Chrome developer tools' console tab, showing a couple of basic JS statements being executed](../../images/13_tools_of_the_trade_03_01_screenshot_of_the_chrome_developer_tools_console_tab_showing_a_couple_of_basic_j.png)
>
> 在这种情况下,申请是Chrome,语言是 JavaScript. Chrome提供命令行界面,但当我们运行命令时,这些命令会使用 JavaScript.
>
> 与终点站相同的设置. 像Hyper这样的终端应用程序可能正在运行 Bash shell 语言. 然而,与网页浏览器不同,终端应用程序可以在多种 shell 语言之间切换!

## 窗口设置

巴什语是一种基于Linux的 shell语言,不会在Windows中本土运行. Windows确实有一个内置终端支持几种 shell 语言,但不幸的是,Bash并不是其中之一. Windows是一个完全不同的电影宇宙.

幸运的是,Windows现在有了安装和运行Linux的能力,就像它是其他应用程序一样. 这叫做 *Windows Subsystem for Linux*,通常缩写为WSL.

以下是贯穿所需步骤的教程:

- 在 Windows 10 中如何安装和使用 Zsh
  
  .

我亲自走过这些步子, 虽然它肯定有点工作 把它设置起来,我觉得这是绝对值得的。

**I highly recommend using WSL, if you’re a Windows user.** 无论好坏, JavaScript 生态系统使用Linux或macOS(它们有着共同的历史,并且相当相似,在引擎盖下). 因此,你更有可能在Windows上遇到混淆的bug. WSL允许您在Windows机上拥有与Linux/macOS defs相同的开发者体验!

一旦建立起来,你就可以配置你的终端应用程序来使用Bash或Zsh. 您可以在此学习如何配置使用 Zsh 的 Hyper [lovely blog post](https://maggieappleton.com/aesthetic-commands) 玛姬·阿普顿的

> 终端模拟器
>
> 上面的指示允许我们在Windows操作系统中运行Linux,从而使用Bash或Zsh shell语言. 这是最好的解决方案,因为它是真正的交易。
>
> 也就是说,如果你在设置WSL时遇到问题, 还有一个潜在的选择:终端模拟器。
>
> “终端模拟器”是重新执行在Bash或Zsh中找到的命令的Windows应用程序。 它可能与真实的Bash并非100%相同,但比Windows Powershell更接近.
>
> 这里有两个终端模拟器 我听说过的好东西:
>
> - 计数器
> - 基特巴什语Name
>
> 最后,我仍然建议使用WSL,如果可能的话。 这是确保我们不会遇到Windows特定问题的最佳方法. 但这可能是一个可以接受的备选办法。

## 我们的第一个命令

当您第一次打开终端应用程序时,您会遇到这个相当无益的界面:

![A terminal application showing a default prompt](../../images/13_tools_of_the_trade_03_02_a_terminal_application_showing_a_default_prompt.png)

根据您的操作系统 / 终端应用程序 / shell 语言, 您的终端看起来可能有点不同 。 然而,你最终可能会看到一行文字, 和一堆空地。

单行文字称为 *prompt*。它被称为“瞬间”,因为它正在等待你提供某种指导。

我们的第一个命令,请输入文字 `echo "hello world"` 按下输入 :

![Running the 'echo' command, repeating a short string](../../images/13_tools_of_the_trade_03_03_running_the_echo_command_repeating_a_short_string.png)

语法有点不同,但你可以像内置命令一样思考 JavaScript 函数。 那个 `echo` 命令与 `console.log` 函数在 JavaScript.

和函数一样,命令会采取参数. 在这种情况下, `echo` 使用单个参数,字符串输出。

当我们按“进入”时,立即执行命令,并记录我们的价值。 下面是一个新的提示,让我们知道 它已经准备好接受下一个指示。

就是这样,你指挥了第一个终端!

> 跳过“$” !
>
> 读取安装指令时 NPM 包,你会经常看到这样的事情:
>
> ```null
> $ npm install some-package
> ```
>
> 如果你试图运行这整点的文本,你会有一个错误. 这是因为美元标志(`$`)并非意在包含. 你本该打字的 *after* 美元标志。
>
> 为什么安装指令会包含一个实际上不属于命令的随机符号! 在巴什语中 `$` 是“即时字符”,显示终端已准备好接收命令。
>
> 当在安装指令中显示时,它的意思是表示"嘿,这是一个应该在终端运行的命令!".
>
> 虽然 `$` 而不是在Zsh等许多现代贝壳语言中作为即时字符,
