# 页面过渡

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/04.01-page-transitions

因此,我们已经看到如何创建多条线路 在下一个,通过创建 `page.js` 组件,并将其放在子目录中。

我们还没有看到如何连接这些路线!

这是其中之一的话题 *seems* 表面上很简单,但实际上有一个 *incredible* 涉及大量复杂的工程。 在这个课中,我们将更深入地探讨下一步的路线如何运作.

视频摘要

这个项目以两条连接彼此的路线开始:

- 索引页
  
  /应用程序/网页.js
  
  )链接到“About”页面。
- 关于页面( A)
  
  /应用/关于/页.js
  
  )链接到索引页。

我用这个可靠的锚标记设置的 `<a href="/about">`.

这个 *works*但是,我们错过了 一个相当重大的优化!

目前,当我们点击一个链接时,我们正进行一个整页重载. 首先我们下载服务器生成的 HTML 文件,然后是 CSS 文件,然后是 JS.

然而这两页分享了99%的相同内容. 两者都有相同的布局 CSS,同样的 JS 依赖性。 将一切抛出,

在2010年初,Angular.js和Ember等框架变得真正流行. 这些框架对路由有了全新的认识。 早期的Angular apps 只有一个单 HTML 整个工程中的文件。 采用 JavaScript,当用户点击链接时,我们会按需要获取块代码。

这个图案被称为 *Single Page Applications* (SPAs). 我们创建 *illusion* 多个独立的 HTML 通过动态交换需要更改的部件来交换文件。 结果是 *much faster* 页面之间的转换。

客户端 React 应用程序(例如: React 路由器)使用此架构. 这就是为什么,当我们使用Parcel,应用程序只有一个 HTML 文档, `/public/index.html`!

现在,下一个 *not* 设计为单页App. 我们产生很多不同的 HTML 带有服务器侧渲染的文件 ! 但下一支队伍中的聪明的德夫们已经想通了如何将SPA架构的好处和好处结合起来. SSR.

为了占上风,我们需要特别的 `Link` 组件 :

```jsx
import Link from 'next/link';

function Home() {
  return (
    <main>
      <h1>Welcome to my website!</h1>
      <p>
        To learn more about this website, visit
        our <Link href="/about">About Page</Link>.
      </p>
    </main>
  );
}
```

本构成部分旨在取代 `<a>` 标记。 通过互换,我们实现了更快的客户端过渡.

当我们点击一个链接, 我们不下载一个全新的 HTML 文档。 我们下载不到1kb JavaScript即使有5mbps的轻节流阀 我们也能在一秒钟内得到我们需要的数据

如果我们检查数据,看起来是这样的:

```js
0:[["children","__PAGE__",["__PAGE__",{}],"$L1",[[],["$L2",null]]]]
3:I{"id":"(app-client)/./node_modules/next/dist/client/link.js","chunks":["app/about/page:static/chunks/app/about/page.js"],"name":"","async":false}
1:[["$","main",null,{"children":[["$","h1",null,{"children":"Welcome to my website!"}],["$","p",null,{"children":["To learn more about this website, visit our ",["$","$L3",null,{"href":"/about","children":"About Page"}],"."]}]]}],null]
2:[[["$","meta",null,{"charSet":"utf-8"}],null,null,null,null,null,null,null,null,null,null,["$","meta",null,{"name":"viewport","content":"width=device-width, initial-scale=1"}],null,null,null,null,null,null,null,null,null,null,[]],[null,null,null,null],null,null,[null,null,null,null,null],null,null,null,null,null]
```

如果我们通过这个代码,我们可以看到,它实际上包括了所有关于我们动态交换的内容的信息。 这个是 JS 代表新内容!

如果还有一件事 React 不错,它正在更新 DOM 基于 JS 草图。 **With client-side routing, navigating to a new page is essentially a state change.**

下一队再碰一碰:我们开始装上新路线 *when the user hovers over the link*。鉴于内容可以以~60ms下载,到用户实际下载时,很有可能 *clicks* 链接, 内容将已被下载 。

对我来说这很疯狂的是 每一条路线都有两条“modes”:

1. 它可以服务于 HTML 带有全部内容的文件。
2. 它可以服务于 JS 说明具体页面内容。

我很好奇这是怎么回事 所以我打开了 [Postman](https://www.postman.com/product/postman-interceptor/),是手动测试 API 端点的工具。 通过浏览寄来的信头,我能够确定 `Rsc` 信头负责说服后端发送 HTML 或 JS.

**A note on JS navigation:** 你可能会认为,由于这些链接不会重新装入完整页面,所以不是“真正的”导航。 当然,一定有一些缺点 人为地重建线路 JavaScript?

当它发生的时候,浏览器 有个叫做 [PushState API](https://developer.mozilla.org/en-US/docs/Web/API/History/pushState)。这个API允许我们与浏览器的历史/路由系统在 JS.

当我们使用 `Link` 组件,我们实际上正在推动一个新的状态 到历史堆栈。 用户可以使用浏览器的Back/Forward按钮在页面间移动.

因为 `Link` 制作一个 `<a>` 标签,我们仍然可以做所有我们习惯于使用主播的东西(如右键点击和"打开新标签").

在历史上,SPA导航最大的缺点是,像屏幕阅读器这样的无障碍工具与之挣扎. 他们不一定会注意到 当路线改变,因为 HTML 没有交换出去。

幸运的是,下一支队伍已经处理了这个问题。 如果你戳周围的 *Elements* 窗帘,你会发现一个神秘的元素, `<next-route-announcer>`。这个元素不会影响视觉用户的任何东西,但它使用 ARIA 使用屏幕阅读器和其他辅助技术向人们宣布路由更改的标签。

多年来,有一个共同的话题:

> React 是一个很好的工具 复杂的应用 有很多交互性, 但它是超能力 对于一个静态网站。

他们会继续说,开发者谁使用 React 对于规模较小的项目来说,这是自私的,将自己的开发者经验置于终端用户经验之上。 所有的框架 东西是膨胀 捆绑不必要, 并放慢性能。

就个人而言,我觉得让开发者 选择使用某种工具感到羞愧是有点傻的。 *are* 思考了很多关于最终用户的经验,但有 *so much more* 到 UX 时的单位为 JS 捆绑。

但是即使我们相信表演是最重要的 也不再相信 React 当你使用类似"下一个"的东西时,对表演不好!

- 因为下一个使用服务器侧面渲染, 初始 HTML 已完全交付。 如果我们建立我们的 HTML 在编译时间(更多关于这个很快),这是解决这个问题最快的解决方案.
- 可能需要一些时间 JS 捆绑下载, 制作网站
  
  全数
  
  互动的,但大多数的事情 仍然应该工作 同时。 如果单击链接于 JS 捆绑已经下载了,它仍然会带你去你想去的地方!
- 一旦 JS 捆绑
  
  已经
  
  下载后,所有链接点击都是
  
  快点燃
  
  ,
  
  办法
  
  比一堆平原还快 HTML 文档。

我忘了在视频里提到: JS 随着越来越多的图书馆进入,捆绑只会越来越小 React 服务器组件!

我不是说下一个 *fastest* 但是如果有人告诉你 React 他们很可能会依赖信息 *years* 过时。

> 视频跳过 。

你可以用这段视频的代码到处转转 Github:

- github.com/乐于反应/下一条路线-demo

里面还有其它东西 前面的课会讨论的

> 应借入的贷项
>
> 当我工作的时候 Gatsby (a) 联合国 React我了解我同事正在做的一些工作, 使我们的客户端路由器可以让使用屏幕阅读器的人使用。
>
> 他们做了一个 *ton* 研究和用户测试,以确保我们建立一个完全无障碍的路由器。 我强烈怀疑他们的工作影响了下一个方向。 `<next-route-announcer>`.
>
> 给Marcy Sutton、Madalyn Parker 还有所有做这个研究/测试的人的 巨大的道具 你可以多读读他们的工作 [on the Gatsby blog](https://www.gatsbyjs.com/blog/2019-07-11-user-testing-accessible-client-routing/).

> 资源用完了!
>
> 在以前的版本 Next, the `<Link>` 组件被设计为包围锚标签 :
>
> ```jsx
> <Link href="/about">
>   <a>About page</a>
> </Link>
> ```
>
> 从下13年开始,此API已经贬值; `<Link>` 现在是一个即时替换 `<a>`。如果看到任何将锚固定在内部的教程/指南 `<Link>`意思是已经过时了
