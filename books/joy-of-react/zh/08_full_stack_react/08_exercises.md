# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/03.02-initial-exercises

好吧,我们开始练习吧!

**The exercises in this module work a bit differently.** 我们不能使用典型的嵌入式游乐场 因为 Next.js 是一个完整的框架, 我们需要一个服务器!

取而代之的是,在本单元的大部分练习中,你会得到两个选项:

1. 本地开发, 在您的机器上
2. 在线, 使用 CodeSandbox

### 地方发展

选项1是将代码下载到您的计算机上并运行本地开发服务器.

幸运的是,这个过程与我们在运行本地的dev服务器时所遵循的过程相当相似。 [Wordle](https://courses.joshwcomeau.com/joy-of-react/project-wordle) 和 [Toast Component](https://courses.joshwcomeau.com/joy-of-react/project-toast) 项目。

流经如下:

1. 下载代码从 Github或下载
  
  齐普
  
  文档。 将为以下每项工作提供链接。
2. 联合国
  
  输入包含全部文件的新创建文件夹。
3. 运行
  
  npm 安装
  
  以安装所有依赖。
4. 运行
  
  npm 运行 dev
  
  启动本地开发服务器。

为了更详细地完成这些步骤,不妨提及: [“Local Development” instructions 👀](https://courses.joshwcomeau.com/joy-of-react/project-wordle/03-dev-server) 从Wordle项目。 那项目是用Parcel,不是 Next.js,但地方发展指示相同.

> 最低 Node 版本
>
> Next.js 至少需要一个 **Node 18.18** 以正确的方式工作。 如果您尝试以更低的版本运行这些项目 Node,你可能会 运行到密码 / 难解析错误消息。
>
> 您可以检查您的当前版本 Node 使用终端命令 `node -v`。如果数值低于18.18,则要升级 Node 页:1 [current LTS (Long Term Support) version](https://nodejs.org/en).

### 运行中 CodeSandbox

对于选择2,你需要 [sign up for a free account](https://codesandbox.io/signin) 与 CodeSandbox 以便进行任何编辑。

我也该警告你 你可能会遇到一些麻烦 CodeSandbox。它使用 VM 运行 Node.js在浏览器中,这是一个令人难以置信的成就,但可能仍然有一些错误.

如果你遇到任何问题 CodeSandbox,你总是可以运行 本地代码代替。

> 正在浏览您的编辑 CodeSandbox
>
> 为了使您的编辑可以在预览窗口中查看,您需要:
>
> - 使用“ 保存” 快捷键保存文件 (S)
>
>   ⌘
>
>   +
>
>   编号
>
>   )
> - 在代码编辑器外单击,使其失去焦点.
>
> 执行其中一项动作应当重新编译应用程序并更新预览.
