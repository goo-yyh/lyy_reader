# 课程特点

Source: https://courses.joshwcomeau.com/joy-of-react/00-introduction/03-course-features

*The Joy of React* 完全通过我定制的课程平台分发。 有一些功能使它与其他在线课程有些不同.

## 代码播放场

在整个课程中,你会发现 交互式代码游乐场像这样的:

> 键盘导航
>
> 不使用指针设备(如鼠标,触摸屏)的人的快速便条:可以通过聚焦代码编辑器和点击Enter进入“编辑模式”。 在“编辑模式”中, Tab 键将用于缩进/缩进代码。
>
> 完成代码编辑后,点击"逃逸"键. 你现在应该能从编辑那里找出来

**Changes that you make to the code are automatically saved.** 现在可以测试一下:将“你好世界!”改为其他内容,并刷新页面。 您的编辑应恢复 。

这个游乐场有多个控制器可用. 让我们通过他们:

1. 重置代码
  
  ——删除任何编辑,并将代码恢复到其原始值.
2. 切换行号
  
  ——在代码编辑器左侧显示或隐藏行号.
3. 格式代码
  
  ——用Prettier,一种代码处理物质的代码格式化. 也可以使用操作系统的“保存”快捷键格式化代码(
  
  ⌘
  
  +
  
  编号
  
  )
4. 打开 CodeSandbox
  
  - 创建一个关于 CodeSandbox 使用当前代码。
  
  这是把你写的代码联系起来的好办法!
5. 全屏幕
  
  ——为了让自己真正沉浸在一项练习中,这个按钮允许你全屏代码编辑器,扩展以充充屏. 你可以按键
  
  越狱
  
  以退出全屏模式。

游乐场还有其他一些功能,如内置的ESLint警告,以及切换“Strict Mode”的能力. 必要时,我们会了解这些特征, 稍后在课程中。

**All of your edits are automatically saved.** 当您重温课程时, 您之前的编辑将被重新加载, 并将在 Playground 标题栏中以下列指标表示 :

![Close-up screenshot of the playground title bar showing the word “Restored” in yellow text](../../images/00_introduction_03_01_close_up_screenshot_of_the_playground_title_bar_showing_the_word_restored_in_yel.png)

如果您想要删除您保存的编辑, 您可以点击并按住 **Reset Code** 按钮 (). 您也可以删除与特定编辑器相关的代码 。 [Delete Snippets page](https://courses.joshwcomeau.com/joy-of-react/delete-snippets)。如果游乐场失去响应(例如,由于无限循环),可能需要这样做。

> 键盘快捷键
>
> 这个平台上的游乐场使用CodeMiror 6. 这个编辑器具有许多常见的IDE键盘快捷键. 您可以在 CodeMiror 文档中查看完整列表 :
>
> - 键盘快捷键

### 调整大小

课程平台的两个面板可以通过点击和拖动分页符来调整大小:

要将分隔符重置到原位置, 请双击 。

或者,也可以使用键盘控件. 左/右箭头键将移动分隔符,您可以通过点击 Enter 键来重置它.

> 解决问题
>
> 有时,显示现场预览的“结果”面板可能无法装入。 如果在标签中闲置一段时间,游乐场也可能失去反应。 **Usually, refreshing the page should fix it.**
>
> 在此之后,如果你无意中引入无限循环,你可能会“打破”操场。 因为编辑是自动保存/恢复的,所以在刷新时页面只会崩溃! 对于这样的情况,您可以使用以下页面删除已保存的代码编辑:
>
> - 删除已保存的片断
>
> 如果你遇到其他问题 请在Discord上贴些东西 [reach out to support](https://courses.joshwcomeau.com/support)我们会尽力把事情理清的

## 页:1

*The Joy of React* 是一个信息灵通的课程。 你会想做笔记, 确保你保留你学到的东西!

如果你已经有一个记账系统可以工作 我鼓励你继续用它来做这个课程 不过,如果你 *don't* 有个注意的解决方案 这个平台有一个! 这不是最复杂的工具,但它会让你 书签和/或注释你想要记住的东西。

当你在课中突出文字时,你会注意到一个工具提示弹出在选择之上. 您可以点击铅笔图标创建自定义注释 :

有许多方法可以使用这个特征. 你可以把它作为书签工具,标记你想要重读的课程的部分. 或者,你可以把它当作一个记事工具, 解释你学到的教训来帮助它粘.

如果盘旋或聚焦视频,类似的工具提示将允许您对视频进行注释.

你可以看一张你所有笔记的清单 [the Notes tab](https://courses.joshwcomeau.com/joy-of-react/notes)。您也可以使用右上角的“ ” 图标来查看您为当前课程所拍摄的音符。

**Give it a shot!** 尝试选择此文本, 并创建您的第一个音符 。 @ @ info

> 仅限桌面
>
> 不幸的是,该笔记仅用于桌面。 这是因为我选择的UI被移动选择指针重叠.
>
> 我希望今后将讨论这个问题。

## 参考模块

这一课程大多是按顺序进行的。 您应该从模块1开始,然后继续做模块和项目。

当我建造这门课程时 我意识到 *so much stuff* 那个 React 开发者预计将知道更多 React 它本身。 比如说:

- 牢牢把握着 JavaScript 基础
- 最新血流成河 JS 语法和特征.
- 理解涉及 Node/NPM(原始内容存档于2017-03-26). Webpack/Babel/etc.
- 知道如何使用终端和代码编辑器.

为了保持课程的精简,主课不讨论这些话题. 但是,我创造了两个额外的参考模块 挖掘它们:

1. JavaScript 初级
  
  , 关键 JS 基础和现代特征。
2. 贸易工具
  
  ,它审视了所有现代的工具 JavaScript 开发者应该知道。

当你通过课程时,你会注意到,随着这些参考模块变得相关,这些模块也有链接. 默认情况下,这些课会以叠加方式打开.

例如,请检查该参考课程在 [JavaScript Arrow Functions 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/04-arrow-functions)。小的“QQ” emoji让大家知道,这个教训将以滑动的方式打开,让你在内容上“Peek”而不失去你的位置。

**These extra modules are intended to be used as an optional reference.** 我建议你按需要跳进去 如果你希望你懂点什么 我并不建议一次全部通过;如果你主要坚持核心课程内容,你会更快乐!

## 搜索

这个课程平台确实有一个搜索功能,

您可以在 [Curriculum page](https://courses.joshwcomeau.com/joy-of-react) 通过单击搜索图标:

![Screenshot of the curriculum page showing a search icon in the main navigation bar, ahead of “Curriculum”, “Notes”, and other options](../../images/00_introduction_03_02_screenshot_of_the_curriculum_page_showing_a_search_icon_in_the_main_navigation_b.png)
