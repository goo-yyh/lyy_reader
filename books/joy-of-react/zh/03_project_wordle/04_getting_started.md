# 开始

Source: https://courses.joshwcomeau.com/joy-of-react/project-wordle/04-overview

好吧,所以你下载了源代码, 你有一个dev服务器运行... 现在怎么办?

视频摘要

- 在这部影片中,
  
  - 那个
    
    读取
    
    档案是您的基地。 它包括指导你完成过程每一步骤的详细指示.
  - 那个
    
    文件/最终结果.html
    
    文件提供了一个例子,说明我们希望在这个挑战结束时结束的原始标记。
- 全体 CSS 提前提供,内部
  
  样式.cs
  
  .只要按照建议加价,你就不用大惊小怪 CSS.
- 新的组件可以随
  
  新构成部分
  
  NPM 脚本。

> 视频跳过 。

我忘了在录像里提到一个小小的警告: `end-result.html` 意在充当 *example*你最后的记分可能看起来不完全一样, 没关系! 特别是, *no validation* 在提供的标记, 这可能不理想。

> “可爱的”文件/文件夹结构
>
> 如以上视频所示,每个组件都获得自己的目录,其结构特殊:
>
> ```
> src/
> └── components/
>     ├── App/
>     │   ├── App.js
>     │   └── index.js
>     └── Game/
>         ├── Game.js
>         └── index.js
> ```
>
> 你可能会想知道 *why* 我是这样安排的... 它看起来很过头,不是吗?
>
> 多年来,我尝试了很多不同的文件/文件夹的常规,这是我找到的最佳结构. 它能解决一些小但令人厌恶的问题.
>
> 在博客文章中, [“Delightful React File/Directory Structure”](https://www.joshwcomeau.com/react/file-structure/)如果你好奇的话,我建议读一下!
>
> 这种模式也更容易遵循。 `new-component` 软件包。 在这个项目中自动安装了它。 要安装到其他工程中, 您可以遵循指令 [on GitHub](https://github.com/joshwcomeau/new-component).
