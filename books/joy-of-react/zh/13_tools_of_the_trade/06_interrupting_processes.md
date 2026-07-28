# 中断进程

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.04-interrupting

有些进程是长期性的,需要中断。

例如,打开您的终端应用程序并尝试运行以下命令: `ping 8.8.8.8`.

那个 `ping` 命令将对照给定的IP地址检查延迟。 用于检查给定服务器是否在线. `8.8.8.8` 是谷歌DNS服务器的IP地址.

![Running 'ping 8.8.8.8'. The terminal fills up with results, showing that the pings come back after 30-45 milliseconds.](../../images/13_tools_of_the_trade_06_01_running_ping_8_8_8_8_the_terminal_fills_up_with_results_showing_that_the_pings_c.png)

不像我们已经看到的命令, `ping` 这是一个长期的过程。 它从不停止;默认情况下,它会不停地拨打Google的DNS服务器直到时间结束.

当我们对结果感到满意时,我们可以通过持有Ctrl和按下C来打断它. 即使是在macOS上,大多数快捷键都使用QQ修改器,我们使用Ctrl.

另一个有用的指令是Ctrl + D. 这将结束本届会议。 如果Ctrl + C因某种原因不能工作,Ctrl + D 可能代之以工作.

最后,如果所有其他失败,您可以关闭当前标签/窗口 。 快捷键取决于OS和终端应用程序. 使用Hyper在macOS上,这是用QQ+W完成的.

> 正在退出 Vi / Vim
>
> 偶尔,你可能会发现自己用Vi或Vim来编辑文件. 这些编辑者臭名昭著地很难退出;Ctrl + C在这里不会帮助你!
>
> 要退出而不保存, 请遵循这些步骤 :
>
> - 新闻
>
>   越狱
>
>   .
> - 新闻
>
>   :
>
>   。这应该在终端底部添加一个提示。
> - 类型
>
>   q!
>
>   并按 Enter 键。
>
> 如果你想在退出前省钱,你会打字 `wq` (写出)而不是 `q!`.
