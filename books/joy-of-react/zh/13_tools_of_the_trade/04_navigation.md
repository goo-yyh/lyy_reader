# 导航

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.02-navigation

终端的主要目的是使您能够围绕文件系统移动并打开/运行东西. 它基本上是我们每天使用的GUI文件探索器(如Finder,Windows Explorer)的文本版本.

为了帮助我们四处航行,有许多终端命令可以使用. 我们来探索一下

那个 `pwd` 命令代表“打印工作目录”,它类似于购物中心目录上的“你在这里”箭头。 它告诉你现在在哪里:

![Running the 'pwd' command, which shows the current path (/Users/joshu)](../../images/13_tools_of_the_trade_04_01_running_the_pwd_command_which_shows_the_current_path_users_joshu.png)

打开终端应用程序时,一般会丢入"家"目录,即包含文档和桌面目录的目录. 在我的机器上,这个目录位于 `/Users/joshu`.

您可以使用 `ls` 命令(简称“列表”):

![Running the 'ls' command, showing a set of all files and folders in the current working directory](../../images/13_tools_of_the_trade_04_02_running_the_ls_command_showing_a_set_of_all_files_and_folders_in_the_current_wor.png)

在我的特定终端里,目录是粗体的,用浅水的颜色书写,而单文件则是经常性的重量,用白色书写.

我们可以绕过文件系统 `cd` “更改目录”命令 :

![Running the 'cd' command, to enter one of the directories shown in the previous 'ls'. Afterwards, 'pwd' is run to confirm the new location](../../images/13_tools_of_the_trade_04_03_running_the_cd_command_to_enter_one_of_the_directories_shown_in_the_previous_ls.png)

这相当于在 GUI 文件探索器中双击“ stuff” 目录 。

> 注意迅速从瓦片字符(~)变为“块”。 在 Zsh shell 语言中,默认的提示由箭头和当前目录的名称组成,如“ – Documents ” 。
>
> 但是,等等,为什么它以前是一个瓷砖字符,而不是母目录的名称? 在macOS和Linux上,tilde字符是用户主目录的简称. 在我的机器上,“~”相当于“/用户/joshu”。
>
> 很容易误以为“~”是一个迅速的特征,如“$”在巴什。

如果我想升一级,回到家目录呢? 我可以用这个 `cd` 命令,并带有两个点(`..`).

![Running 'cd ..', which takes the user back up to the previous directory.](../../images/13_tools_of_the_trade_04_04_running_cd_which_takes_the_user_back_up_to_the_previous_directory.png)

点字符( N)`.`)在大多数贝壳语言中有特殊的含义:

- 单点( O)
  
  .
  
  ) 指
  
  当前目录
  
  .
- 两个点( T)
  
  ..
  
  提及
  
  父目录
  
  .

如果你已经工作 模块系统在 JavaScript你可能已经熟悉这个会议了 它使用相同的标记,使用两个点来指代父目录:

```js
import { COLORS } from '../../constants';
import Button from '../Button';
```

一件重要的事情要知道,我们 `cd` 它可以走复杂的道路。 终端初学者会经常一步步走, 就像他们在 GUI 文件探索器中:

![Using 'cd' to step down through 4 different directories](../../images/13_tools_of_the_trade_04_05_using_cd_to_step_down_through_4_different_directories.png)

这很有效,但还有很多额外工作 我们可以在这样的一步中 做同样的跳跃:

![Running the 'cd' command to make the same transition as before, but doing it in 1 single step: 'cd things/some-project/src/components'](../../images/13_tools_of_the_trade_04_06_running_the_cd_command_to_make_the_same_transition_as_before_but_doing_it_in_1_s.png)

## 标签自动补全

关于终端最令人惊恐的一件事就是它没有给你任何线索或暗示. 有了GUI文件探索器,您可以看到完整的文件和文件夹列表,以刷新记忆,帮助您找到想要的东西.

如果你想使用的话 `cd` 正如我提议的那样,从一个点跳到另一个点, 似乎你需要一个摄影记忆。 除非你记得链条中每个目录的确切名称,否则你无法做到,对吧?

幸运的是,一个令人难以置信的技巧 使这个更容易: *tab autocompletion*.

在短片里,我更能告诉你 事情是如何运作的:

> 视频跳过 。

在有效使用终端时,Tab键至关重要。 除了在此显示的导航技巧之外,我们还可以使用Tab来自动完成Git分支,或者填写一个命令的其余部分.

尝试在不同的环境下按 Tab, 看看会发生什么!
