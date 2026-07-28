# 生产大楼

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.03-building

在整个课程中,我们一直在谈论“发展模式”和“生产模式”之间的区别。

在“发展模式”中, React 和下一个都优化为 *developer experience*我们得到的东西像:

- 更好的错误消息 。
- B. 改善与《公约》 React 开发工具
- React 严格模式
  
  帮助我们抓住边缘问题 做一些事情,比如两次运行效果

相对而言,“生产模式”是优化的。 *user experience*基本上,这是一种注重性能的微弱下降模式。 那个 JS 捆绑成为 *way* 较小,以及 React'使性能变得 *much* 好多了,你觉得呢?

有时值得检查一下我们的应用在“生产模式”中的表现。 这将使你更准确地了解如何使用你的应用程序。

在这个教训中,我们要谈谈如何建立生产应用,如何在当地经营生产建设.

视频摘要

这段视频展示了如何建造我们 `sample-next-app` 从之前的教训 制作。

首先,打断你的dev服务器。 如果在dev服务器还在运行时尝试运行一个构建,则会发生怪事.

然后,运行这个命令:

```bash
$ npm run build
```

这将产生所有的文件 服务我们的应用程序制作。 那个 JSX 将汇编成 JS,单个文件将被捆绑成逻辑块,路径本身将被创建。

你应该看到这样的输出:

![Screenshot of build output](../../images/08_full_stack_react_22_01_screenshot_of_build_output.png)

我们可以忽略第二个表格;它指的是遗留下来的“页面”路由器,它目前只用于404页(我想这个路由会很快移到更新的App路由器).

每行都是不同的路线. 我们看到主路线`/`)是一个需要82kb的5kb文件 JS编辑 `/about` 路由较小,因为没有太多的内容, 它需要少一点 JS (因为它没有使用) `next/image` 或 `next/font`).

这些文件是在 `.next` 目录。 此目录本质上是 Next 的工作空间 。 它根据需要生成文件,既用于dev服务器,也用于制作构建. 这就是为什么我们不能让一个dev服务器运行 当我们做一个构建: 它最终会覆盖重要文件!

如果我们在这个目录中拼写, 我们可以找到 HTML 与我们两个路线相关的文件, 但我们不能完全打开它们。 我们需要运行下一个服务器,它将服务文件并做任何所需的动态工作.

我们可以用以下终端命令做到这一点:

```bash
$ npm run start
```

这将启动一个新的服务器,类似于 `npm run dev`它甚至默认在同一端口!

然而,与dev服务器不同,这是一个 *production* 服务器。 它使用生产版本 React 接下来 这意味着在捆绑大小和运行时间性能方面,它更具代表性.

它也没有热重装机;如果我们修改了我们的代码,我们需要中断服务器,重新运行构建,重新运行服务器.

所以,它太高了,不能用于我们的一般工作流程, 但是在进行性能测试时,知道如何建立和运行本地生产服务器, 或者试图对应用程序如何运行有一个更准确的感知。 这是最冷酷的方法 检查出来!

> 视频跳过 。

总结最重要的位点:

- 您可以运行生成一个生产建筑
  
  npm 运行构建
  
  .
- 您可以运行本地生产服务器
  
  npm 运行开始
  
  .
- 在运行其中任一命令之前, 注意停止您的 dev 服务器 。

## 港口冲突

开发服务器和生产服务器都默认在3000端口运行.

开发服务器是灵活的. 如果3000港口被夺去,它会尝试3001. 然后是3002号 它一直持续,直到找到一个可用的:

![Terminal screenshot showing a dev server that eventually starts on port 3003](../../images/08_full_stack_react_22_02_terminal_screenshot_showing_a_dev_server_that_eventually_starts_on_port_3003.png)

制作服务器很烦人,没有那么灵活。 如果默认端口已经运行了某些东西, 它会抱怨:

![Terminal screenshot showing an error: listen EADDRINUSE: address already in use.](../../images/08_full_stack_react_22_03_terminal_screenshot_showing_an_error_listen_eaddrinuse_address_already_in_use.png)

如果在端口3000上已经运行了其它东西,进程会抛出一个错误,而不是尝试下一个可用的端口.

如前所述,你想在启动一个生产服务器之前停止dev服务器,因此,如果仅仅在单个项目上工作,这不会成为问题. 但是如果你努力的话 *multiple* 同时项目,你会遇到这个问题。

例如,我在这个课程平台上工作的时候,我在3000端口运行dev服务器. 然后,我开始我的博客, 它运行在港口3001。 如果我想看看我的博客是如何运行的,我会杀死博客的dev服务器,但课程平台仍在3000运行.

幸运的是,有一个工作:

```json
// package.json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "start:local": "next start -p 4004",
    "lint": "next lint"
  },
}
```

我创造了一个新的 NPM 脚本 `start:local`它和标准一样 `start` 脚本,但它指定了使用 `-p` 旗帜。 在这种情况下,我选择了港口4004,但实际上,我为每个项目选择了不同的号码,以避免冲突.

**Why not edit the existing `start` script?** 接下来的课,我们会讲 `start` 当我们在服务器上部署网站时,也会使用脚本. 如果我们编辑这个脚本, 我们可能会打破我们的部署。 因此,我们最好单独制作一个脚本,可以完全用在本地的机器上.
