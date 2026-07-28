# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/07.01-rendering-strategies-exercises

## 修复我们的命中计数器

之前,我们建了个计数器:

不幸的是,这个计数器和我们的 " 工时戳 " 一样有问题 - - - -它很好 *development*但及时被冻住了 *production*.

你的任务是更新代码 让它在生产中起作用

**Link to exercise code:**

- 从 Github

没有 CodeSandbox 连线这次,对不起! 需要在当地做这个,这样你就可以在当地经营一个建筑,服务于生产.

**Acceptance Criteria:**

- 当运行时
  
  生产
  
  建筑(
  
  npm 运行构建
  
  并随后
  
  npm 运行开始
  
  ),命中计数器应继续正常运行,每页访问次数增加1次.

**Solution:**

> 视频跳过 。

**Note:** 我们覆盖了一些新的地面 在这个视频中,深入挖掘 `.next` 目录和检查构建输出。 我建议给这只手表 即使你解决了运动!

> 解决方案代码
>

>
> ```jsx
> // src/app/page.js
> import React from 'react';
> import {
>   readFile,
>   writeFile,
> } from '../helpers/file-helpers';
>
> const DATABASE_PATH = '/src/database.json';
>
> export const dynamic = 'force-dynamic';
>
> function Home() {
>   let { hits } = JSON.parse(
>     readFile(DATABASE_PATH)
>   );
>
>   hits += 1;
>
>   writeFile(
>     DATABASE_PATH,
>     JSON.stringify({ hits })
>   );
>
>   return (
>     <main>
>       <h1>Welcome!</h1>
>       <p>You are visitor number {hits}.</p>
>     </main>
>   );
> }
>
> export default Home;
> ```

> Vercel 部署失败
>
> 如果你试图在Vercel上部署这个解决方案, 你会发现一个错误:
>
> 错误: ENOENT: 没有此类文件或目录, 打开“ / var/ task/ src/ database.json ”
>
> 错误消息告诉我们 `src/database.json` 无法打开文件,因为它不存在。 但是,嗯,它在哪里去了吗? 为什么它不存在?
>
> **Here's the problem:** 为了节省时间,Vercel不会自动上传 *all* 将我们寄存器中的文件移到实时服务器环境。 它只上传它能显示正在使用的文件. 它通过一个被称为 *file tracing*.
>
> 在这种情况下,Vercel不够聪明才意识到 `/src/database.json` 文件正在实际用于生产。 因此,它不会被上传。 当用户访问页面时,应用程序试图打开一个不存在的文件.
>
> 为了解决这个问题,我们需要明确告诉Next 包括这一点 `database.json` 备有部署文件。 我们可以通过创建(或修改) a `next.config.js` 文件,并添加以下配置:
>
> ```js
> module.exports = {
>   outputFileTracingIncludes: {
>     '/*': ['./src/database.json'],
>   },
> };
> ```
>
> `outputFileTracingIncludes` 允许我们指定哪些文件应该按路由逐条列出。 在这里,我们说, `'/src/database.json'` 文件应当为所有路径提供(由通配符代表) `/*`).
>
> 基本上,我们告诉下一个: *Hey, this application requires this random JSON file, please upload it along with the compiled application during deployment.*
>
> 您可以更多地了解此配置选项 [in the Next.js docs](https://nextjs.org/docs/app/api-reference/next-config-js/output).
>
> 注意,如: [mentioned earlier](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/03.02-initial-exercises#production-woes)这个柜台不会 *actually* 在生产中工作, 因为所有上传的文件都是只读的; 我们不能编辑 `database.json` 文档。 你需要把点击的# 存储在一个真正的数据库。
