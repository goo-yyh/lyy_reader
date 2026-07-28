# 代码编辑器

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/02-code-editor

好吧,让我们谈谈代码编辑!

迄今为止,最受欢迎的编辑器 React 开发者是 [Visual Studio Code](https://code.visualstudio.com/),通常缩写为 VS 代码。

这是一个跨平台编辑器,可以下载 [on its homepage](https://code.visualstudio.com/).

## 扩展

扩展是社区开发的插件,以某种方式扩展编辑器.

以下是我安装的每个扩展的完整列表:

- 对于语法突出,我使用材料主题,海洋变体. 不幸的是,这个VS代码的主题一直是
  
  从平台上删除
  
  .
- 高级
  
  ——添加对Pretier格式化的支持. 我们来谈谈Pretier
  
  稍后在此模块中
  
  临Τ
- 电子文本
  
  ——添加对ESLint警告和错误的支持. 我们来谈谈ESLint
  
  稍后在此模块中
  
  .
- styled-components
  
  - 添加突出支持的语法 styled-components页:1 CSS-in-JS 解决方案。
- MDX 函数
  
  ——为MDX文件提供语法加亮. MDX是一种将Markdown和 React我用在博客和课程平台上 你可以跳过它。

> 就这样?
>
> 许多开发者惊讶地看到,我没有更大的扩展列表.
>
> 美国电影制片人Max Joseph 有一句我想说的:
>
> > 枪是终极拖延
>
> 这个引文是关于电影制作的, 但我认为它非常适用于软件开发。
>
> 我们自然想要优化布局,尽可能做到高效高效,产量高. 从直觉上讲,现在的少量时间投资可以节省一吨时间。
>
> 根据我的经验 **this hasn't really been the case.** 适应这些工具比我们想象的时间要长,它们往往比我们想象的时间节省得更少。 他们分散了我们的注意力 *should* 写代码! 此外,我们添加的每一个新插件都是新的失败点,这是可以打破的.
>
> 瑞典软件开发者MPJ有一个 [fantastic YouTube video](https://www.youtube.com/watch?v=dIjKJjzRX_E) 在这个问题上。 说真的,如果你认为我一定是错的, 那个编辑插件对生产力至关重要, 我希望你能全看这段视频。 在2016年我第一次看到它的时候, 一直以来,我仍然时不时地想着它, 当一些漂亮的新编辑插件抓住了我的眼睛。

## 在 VS 代码中打开项目

在VS代码中打开单个文件是可能的,但通过将所有文件装入其目录,同时打开整个项目更为实际.

这可以通过终端完成 `cd`- 进入项目目录并运行:

```
code .
```

那个 `code` 命令将在 VS 代码中打开指定的文件或目录。 正如我们所见 [the “Navigation” lesson](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.02-navigation),点字符(`.`)指当前目录。

如果你使用macOS,你会需要 [do a bit of work](https://code.visualstudio.com/docs/setup/mac) 实现 `code` 命令。
