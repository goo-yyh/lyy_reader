# 旗帜

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.03-flags

之前我说过,巴什/兹什的指令就像在 JavaScript。类比在涉及到 *flags*.

旗帜是用预定义的方式调整命令行为的修饰剂.

例如,让我们看看 `rm` 命令。 此命令允许我们删除单个文件 :

![Running 'rm theme-song.mp3', and then running 'ls' to show that the file was deleted.](../../images/13_tools_of_the_trade_05_01_running_rm_theme_song_mp3_and_then_running_ls_to_show_that_the_file_was_deleted.png)

我们没有得到任何确认, 但是如果我们检查, `theme-song.mp3` 文件确实已被删除。 *

> 小心点!
>
> 更进一步之前,我应该警告你:终端可以相当无情。
>
> 那个 `rm` 命令没有“你确定吗?” 而无有逆顺. 删除文件时 `rm`,它不会去回收桶/垃圾桶。 这是 **permanently and irrevocably deleted**.*
>
> 这是与终端共同的主题. 没有多少安全机制。 所以请 **be very careful when using commands like “rm”!**

如果你尝试使用 `rm` 在目录上命令,您将遇到一个错误:

![Running the 'rm' command on a directory, and getting an error](../../images/13_tools_of_the_trade_05_02_running_the_rm_command_on_a_directory_and_getting_an_error.png)

默认 `rm` 只能删除单个文件,但我们可以通过 `r` 旗帜 :

![Running the 'rm' command with the 'r' flag, and successfully deleting the directory](../../images/13_tools_of_the_trade_05_03_running_the_rm_command_with_the_r_flag_and_successfully_deleting_the_directory.png)

那个 `r` 旗帜表示“重复”。 它会删除里面的一切 `stuff` 目录,目录中的任何内容 `stuff` 目录,目录内的任何内容 `stuff` 目录,等等。 *

您也可能遇到文件权限问题 。 为此, `f` 旗帜(Force)也常用. 我们可以用一个破折号来组合多个旗帜,像这样:

![Running the 'rm' command with the 'r' and 'f' flags](../../images/13_tools_of_the_trade_05_04_running_the_rm_command_with_the_r_and_f_flags.png)

旗帜有多种形状和大小. 按惯例,国旗通常有短式(如. `-f`)和一个长形式(`--force`). 长形一般使用两个破折号,使用整词而不是单个字母.

让我们再看看一个例子。 联合国 `ls` 我们之前看到的指令通常有两面旗帜:

- 那个
  
  页:1
  
  标记,“长”,将目录内容打印为带有元数据的详细列表。
- 那个
  
  (单位:千美元)
  
  旗帜,“所有”,包括隐藏的文件和目录。

这大大改变了产出:

![Running 'ls -la'. A detailed list is shown, along with hidden files and folders.](../../images/13_tools_of_the_trade_05_05_running_ls_la_a_detailed_list_is_shown_along_with_hidden_files_and_folders.png)

这里的噪音很大,包括荒谬无耻的许可甘油. 但一些元数据,比如文件上次更新时显示的日期,可以有用!

> 手册
>
> 为了了解更多命令,你可以使用 `man` 命令( 简写为“ 手动 ”) 以拉动其内置文档:
>
> ![Running the 'man' command to view 'ls' documentation](../../images/13_tools_of_the_trade_05_06_running_the_man_command_to_view_ls_documentation.png)
>
> 我会警告你,现在 `man` 文档密度大,往往难以分析。 但了解某些命令有哪些旗帜仍然有用.
>
> 在某些情况下,文件会在您默认的文本编辑器中打开,但经常会打开此图像中显示的“ 刻录” 。 这使用一个称为“ `less`.
>
> 滚动文档到 `less`键。 在现代版本的macOS上,也可以使用鼠轮来滚动,虽然这可能导致其他平台的buggy行为.
>
> 您也可以按键 `h` 查看帮助页面,了解如何使用 `less`.
>
> 完成后按下键 `q` 放弃。 它应该恢复典型的终端视图.
