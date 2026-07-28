# 启动新工程

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.01-creating

视频摘要

我开始新项目的功能是 [create-next-app](https://www.npmjs.com/package/create-next-app).

这个工具是 NPM 由下一个团队制作和维护的软件包。 这是正式的方式 拖带新的下一个项目。

你可以把它安装为全局的依赖, 但我更喜欢使用 npx 工具:

```bash
$ npx create-next-app
```

这个工具是建在右边的 NPM。它将自动下载任何缺失的依赖,并将执行软件包。

当您运行此代码时, 您可能被提示安装 `create-next-app` 软件包。 按"Enter"来确认这一点.

Creat-next-app 然后会问你很多问题, 来了解您的项目的配置 。 取决于你什么时候看这个 问题可能有些不同

这是我的答案:

![my answers for the npx utility: No to TypeScript, yes to ESLint, No to Tailwind, Yes to “src” directory, Yes to App Router, and No to customized import aliases](../../images/08_full_stack_react_20_01_my_answers_for_the_npx_utility_no_to_typescript_yes_to_eslint_no_to_tailwind_yes.png)

看看这段录像,

在回答最后一个问题后, Creat-next-app 将创建所有文件并安装 NPM 依赖性。 你应该都准备好了!

这个结构应该会觉得熟悉:我一直用这个精确的工具来创造我们迄今所看到的下一个项目!

说来话长 可能有点过分 有很多配置文件 比如 `.eslintrc`, `jsconfig.json`,以及 `next.config.js`我建议不要太担心他们 我从有机地了解到了配置选项, 经常从一个特殊的问题 和在 Stack Overflow 上得知,解决方案是调整配置文件。

> 视频跳过 。

您可以更多地了解创建- 下一步应用 [on NPM](https://www.npmjs.com/package/create-next-app).

> 先决条件
>
> 这段视频假设你已经有了 Node/NPM 安装,而且您可以使用命令行。 如果你觉得这段视频很困惑,请从“贸易工具”参考单元中查看这些资源:
>
> - 终端
> - Node联合国 NPM
