# NPM 脚本

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/03.02-npm-scripts

那个 `package.json` 显示文件还有一个有趣的特征:它定义了可以运行于 `npm` CLI. 这些被称为 *scripts*

例如,本课程中的“Word Game”项目有以下剧本:

```json
{
  "scripts": {
    "dev": "parcel public/index.html",
    "build": "parcel build public/index.html",
    "new-component": "new-component"
  },
}
```

我们通过打字来运行这些脚本 `npm run [scriptName]`。例如,我们可以通过运行启动开发服务器 `npm run dev`.

虽然有一些常规的脚本名称,如 `dev` 和 `build`我们可以点出我们想要的脚本 他们就像变异的名字。

脚本可以是任何有效的 shell 命令. 例如,我们可以这样定义自己的“你好世界”剧本:

```json
{
  "scripts": {
    "hello-world": "echo 'Hello World!'",
  },
}
```

当我们运行此脚本时, shell 命令会运行,打印字符串:

```
$ npm run hello-world
> Hello World!
```

关键是, NPM 脚本可以访问安装在 `node_modules`我们 `dev` 以上命令可访问 `parcel` 依赖性。

多数 React 适用相同的公约:

- dev 数据
  
  (有时)
  
  开始
  
  )将启动本地开发服务器。
- 构建
  
  将生成 HTML/CSS/JS 需要部署生产应用程序。
