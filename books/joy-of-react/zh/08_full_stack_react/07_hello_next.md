# 下一个!

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/03.01-hello-next

视频摘要

在这个视频中,我们走过一个最基本的 Next.js 13个项目。

这是一个非常视觉的视频, 并且没有办法让我做一个总结的正义。 请看这个!

下面简要总结一下我们所报道的内容:

- 现代 Next 项目所需的最小文件 。
- 运行 Dev 服务器
  
  npm 运行 dev
- 那个
  
  应用
  
  目录,作为我们创建路径的方式
- 页: 1
  
  让我们"出版"一个 React 组件使其在网络上可见
- 版式.js.
  
  提供了共享结构,供一个或多个页面使用。 本质上,每个可见的页面都是布局+页面组件的组合.
  
  - 不像Parcel和其他建造工具 我们制造
    
    整个
    
    DOM 下个结构,从根开始
    
    <html>
    
    标签,该
    
    <body>
    
    标签,和一切。 没有
    
    .html.
    
    在下一个工程中的文件。
- 默认,"根"
  
  版式.js.
  
  和
  
  页: 1
  
  用于访问现场(例如:
  
  本地主机 3: 00
  
  或
  
  (原始内容存档于2018-03-09). my website.com
  
  ). 如果我们想要创建额外的URL, 我们可以建立目录 。
- 例如,如果我们创建
  
  /src/app/about/page.js.
  
  ,该组件将在访问时显示
  
  本地主机 1: 00/ 大约
  
  编辑
  
  版式.js.
  
  默认将重新使用。
- 这是与Next的基本流。 我们创造一堆
  
  页: 1
  
  反映我们想访问的浏览器路径的文件。 那个 Next.js App路由器包括很多其它的精致定制,我们会看到其中的一些在这个课程,虽然我们不会去
  
  还有
  
  深处
- 所有组件在 Next.js 默认为服务器组件。 如果我们尝试增加一个
  
  React使用效果( )
  
  电话,我们会得到一个错误。 我们可以将任何组件转换成客户端组件
  
  "使用客户端"
  
  指令。
- Next.js 我最喜欢和他合作 React,这是一个特别令人兴奋的时刻!

> 视频跳过 。

**Note:** 在这段视频中,我简要地展示了一个使用 Create 的项目设置 React App,因为这是最初用于前两个项目的构建工具. 从那以后,我迁移了这些项目 使用Parcel。 幸运的是, Parcel and Create React App结构相同,因此比较仍然相关.

如果你想玩这个最小的启动器 你可以访问这里:

- 视图 Github
- 视图 CodeSandbox

> 最低 Node 版本
>
> Next.js 至少需要一个 **Node 18.18** 以正确的方式工作。 如果您尝试以更低的版本运行这些项目 Node,你可能会 运行到密码 / 难解析错误消息。
>
> 您可以检查您的当前版本 Node 使用终端命令 `node -v`。如果数值低于18.18,则要升级 Node 页:1 [current LTS (Long Term Support) version](https://nodejs.org/en).
>
> 我建议用一个版本管理器 [nvm](https://github.com/nvm-sh/nvm) 这样您就可以安装多个版本的 Node 并轻而易举地跳过他们。 如果您是 Windows 用户, 您可能需要使用 WSL, 讨论在 [“Tools of the Trade” reference module 👀](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.01-initial-setup).
