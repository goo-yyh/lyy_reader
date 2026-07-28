# 自定义脚本

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/03.03-custom-scripts

## (备选课程)

NPM 脚本是定义需要不时执行的小任务的完美场所.

例如,也许你决定使用像Cypress这样的工具来创建端到端的测试. 运行 Cypress 的命令是 `cypress run`但是我们可以通过创造新的 NPM 脚本 :

```json
{
  "scripts": {
    "test": "cypress run"
  }
}
```

我喜欢这个大会,因为它意味着我的所有项目 都拥有相同的测试指令。`npm run test`即使它们使用不同的测试工具。

NPM 脚本变为 *super* 当我们利用一些CLI逻辑时 力量就会强大

> 可选课程
>
> 在这个课中,我们将学习如何用 NPM 脚本. 如果你是新来的 NPM 脚本,我建议书签 这个教训以后。 我们进入一些相当先进的东西 在这里,没有 一个严格要求 它与工作 React.

### 前后脚本

有时候,我想做一些动作 *before* 另一个脚本运行。

例如,在我的博客上, [joshwcomeau.com](https://joshwcomeau.com)我写了一个 Node 生成RSS feed的XML文件的脚本,这样使用RSS阅读器的人就可以读取我的新文章.

为了保证RSS的种子总是最新的,我想每当我建立网站时都会重新生成XML文件. 我可以用一个“预建”剧本来做:

```json
{
  "scripts": {
    "prebuild": "node ./build-helpers/generate-rss-feed.js",
    "build": "next build",
  }
}
```

通过使用 `pre` 前缀,我保证 `prebuild` 脚本将在 `build` 脚本。 当我跑的时候 `npm run build`, NPM 将首先运行 `prebuild` 脚本,然后 `build` 脚本。

我们可以做同样的事情 `post` 前缀,如果我们想事后运行一个脚本。 任何剧本名都行 不只是 `build`.

例如:

```json
{
  "scripts": {
    "party": "echo 'Party time!'",
    "preparty": "echo '3… 2… 1…'",
    "postparty": "echo '🥳'"
  }
}
```

当我们运行此脚本时,我们看到以下输出:

```bash
$ npm run party

3… 2… 1…
Party time!
🥳
```

### 链式脚本

好吧,我们得到一点点 在杂草这里, 但我想分享一个特殊的技巧,我用 NPM 脚本.

有时候,我想 *multiple* 剧本运行前的事情 在我的博客上,我需要生成RSS的种子,但我 *also* 想要为 SEO 建立网站地图, 并生成 Twitter/ Facebook 的社会图像 。

我是这样安排的:

```json
{
  "scripts": {
    "build:rss": "node ./build-helpers/generate-rss-feed.js",
    "build:sitemap": "node ./build-helpers/generate-sitemap.js",
    "build:og-images": "node ./build-helpers/generate-og-images.js",
    "prebuild": "npm run build:og-images && npm run build:sitemap && npm run build:rss",
    "build": "next build",
  }
}
```

我创造了三个个人剧本: `build:rss`, `build:sitemap`,以及 `build:og-images`结肠`:`)是一种公约,没有功能效力. 我用它来表明,这些任务都与建筑有关。

在那个 `prebuild` 剧本,我逐个运行 这3个剧本,与 `&&` 操作员。 喜欢在 JavaScript,则 `&&` 操作员允许我们将多个表达式连在一起. 检查一下 [“Logical Operators” lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/10-logical-operators) 为了更多背景。

当我跑的时候 `npm run build`,则 `prebuild` 脚本是自动发射的,它依次调用3个脚本. 三个人完成后 常规 `build` 运行,建造我的生产场地。

> 同时
>
> 有一点值得注意 `&&` 运算符:它按顺序运行脚本,而不是平行运行. 第一个任务在执行第二个命令之前完成.
>
> 就我而言,这没什么大不了的 因为每个剧本只持续几秒钟 但是,如果你需要运行 多个脚本 需要大量时间完成, 它可能值得使用 [Concurrently](https://www.npmjs.com/package/concurrently).
>
> 同时是一个 NPM 用于运行的软件包 NPM 脚本(或实际上任何一组终端命令)平行. 这可以确保它们更快地完成。 它也对运行多个长寿任务(如dev服务器+测试监视器)有用.
>
> 同时使用这个课程的范围远远超出了这个课程的范围,但是你可以学会如何使用它 [in their README](https://github.com/open-cli-tools/concurrently)
