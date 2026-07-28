# 课程结构

来源：https://courses.joshwcomeau.com/css-for-js/00-introduction/02-structure

这门课程分成 10 个模块。

每个模块都可以看作一门小课程。平均来说，每个模块大约需要 3 到 6 小时，具体取决于你已有的知识储备，以及你完成模块时的深入程度。

**这门课程建议按顺序学习，但这不是硬性规则。** 许多学员发现，“跳着看”并探索自己感兴趣的主题也很有价值。

大多数模块都会以一个工作坊结束。工作坊是一个受真实世界启发的项目。我们会把模块中学到的技能应用到一个更大的问题中。

## 代码 Playground

这个课程平台使用了一个自定义的、可实时编辑的代码 Playground：

```html
<style>
  .title {
    color: slateblue;
  }
</style>

<h1 class="title">
  Try changing me!
</h1>
```

结果：

> Try changing me!

无法正常工作？

如果你在 “Result” 面板里看不到任何内容，或者看到错误信息，可能需要调整浏览器的隐私设置。请查看 [Playground 故障排查指南](https://courses.joshwcomeau.com/support/playground-trouble)。

另外：如果页面闲置了一段时间，Playground 的连接可能会断开，“Result” 面板会显示一个“损坏文件”图标。刷新页面应该就能修复这个问题。

有时，Playground 会包含多个标签页，并把 CSS 放在单独的文件里：

- `index.html`
- `styles.css`

结果：

> Hello World!

你可以切换到 “CSS” 标签页，查看额外的样式。

这种布局是为了更方便地突出相关 CSS。很多时候，我希望聚焦在几个特定的 CSS 声明上，但示例里还会有其他用于美化或布局的样式。最相关的 CSS 会放在主面板的 `<style>` 标签里，而额外的辅助 CSS 会收在单独的标签页中。

需要明确的是：我并不是在推荐使用 `<style>` 标签！这只是我找到的、在本课程里呈现示例的最佳方式。

Playground 源码：

有几位学员问过这个 Playground 组件是否开源。

很遗憾，它没有开源。不过，我是在 [Sandpack](https://sandpack.codesandbox.io/) 的基础上构建了这个版本的 Playground。Sandpack 是一个非常出色的开源项目，由 CodeSandbox 团队构建并维护。我还写过一篇介绍如何使用它的博客：["A World-Class Code Playground with Sandpack"](https://joshwcomeau.com/react/next-level-playground/)。

### Playground 控件

这个 Playground 提供了几个控件。我们逐个看一下：

- **Reset Code** - 移除所有编辑，把代码恢复到初始状态。
- **Toggle Line Numbers** - 显示或隐藏代码编辑器左侧的行号。
- **Format Code** - 使用 Prettier 这个代码格式化工具调整代码格式。你也可以使用操作系统的“保存”快捷键来格式化代码（`Command` + `S`）。
- **Fullscreen** - 如果你想更沉浸地完成练习，这个按钮可以让代码编辑器进入全屏，扩展到整个屏幕。按 `Escape` 可以退出全屏。

你的所有编辑都会自动保存。再次访问某节课时，之前的编辑会被重新加载，并且会在 Playground 标题栏里用下面这个标记提示：

![Playground 标题栏局部截图，其中用黄色文字显示了“Restored”](../../images/00_introduction_02_restored.png)

如果你想清除已保存的编辑，可以点击并按住 **Reset Code** 按钮。

键盘快捷键：

这个平台里的 Playground 使用 CodeMirror 6。这个编辑器支持许多常见的 IDE 键盘快捷键。你可以在 [CodeMirror 键盘快捷键文档](https://codemirror.net/docs/ref/#commands) 中查看完整列表。

## Aside 旁注

前面那个蓝色框，也就是解释 Playground 来源的区域，被称为 “Aside”。当我有一些“额外”信息时，就会使用这个组件。它可能有点像补充说明，也可能是某个主题的额外细节。

如果旁注内容比较长，它会以可展开形式呈现。可展开区域通常不会包含“必须知道”的信息。如果你已经熟悉正在讨论的概念，或者这部分与你无关，可以放心保持折叠状态。

## 搜索

这个课程平台确实有搜索功能，只是我把它藏得相当深。你可以在[课程目录页](https://courses.joshwcomeau.com/css-for-js)点击搜索图标进行搜索：

![课程目录页截图，显示主导航栏里位于“Curriculum”“Notes”等选项前方的搜索图标](../../images/00_introduction_02_search_function.png)

下一节：[笔记](https://courses.joshwcomeau.com/css-for-js/00-introduction/02.01-notes)
