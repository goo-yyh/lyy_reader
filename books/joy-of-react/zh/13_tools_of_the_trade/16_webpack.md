# 网络软件包

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/07-webpack

Webpack是一个“捆绑者”。 这是我们运行的主要工具 生产我们的应用程序。

目前开发者很少直接配置Webpack. 通常,我们将使用一个工具 像Parcel或 Next.js 为我们管理它。 但值得理解谜题是如何组合在一起的。

例如,你可能会在想:如果我们用巴贝尔改造我们 JSX 输入方便浏览器 JavaScript为什么我们需要Webpack? 这两个工具之间的界限在哪里?

在这个课中,我们将回答这些问题, 并建立一个精神模型 如何构建实际的工作。

## 转接对 Bundling

视频摘要

- Babel等Transpillers意在以1:1的方式处理文件. 如果我把Babel指向 这个课程平台的密码库 它会转换800 JSX/TS 文件进入800个浏览器方便 JavaScript 文档。
- 这是无法维持的文件数量 。 每个人要永远下载 JS 特别是因为它发生在一个连锁瀑布。
- 诸如浏览器或Webpack等Bundlers存在来解决这个问题. 它们跟踪所有进出口报表,并将其包装成数量少得多的 JavaScript 文档。
- Webpack是管弦乐团的指挥. 它使用我们已经看到的工具, 如 Babel 和 Pretier, 处理文件 当它捆绑。
- Webpack 做了很多其他的智能功能,比如区分多个捆绑对"单一使用"文件需要的"普通"代码,仅在一个捆绑中需要.
- 似乎有点现代 JavaScript 工具被过度设计 / 过于复杂, 但我实际上不认为这是真的。 那个
  
  问题
  
  这限制了解决方案的简单程度。

> 视频跳过 。

> HTTP/2不解决性能问题吗?
>
> HTTP/2是HTTP协议的较新版本,一种所谓的好处是它加速了"平行"的文件传输. 从理论上讲,我们应该能装上几十个或几百个 JS 全部存档,无需执行处罚。
>
> 不幸的是,这不是那么直截了当。 我为一个组织工作 试图使他们的捆绑者致残, 它 [didn’t work out so well](https://blog.khanacademy.org/forgo-js-packaging-not-so-fast/)。它应该在 *theory*但现实有点不一样
>
> 想象一个没有捆绑者的未来, JavaScript 但老实说, 我认为我们永远不会达到这个点。 正如我在以上视频中简要提到的那样, 我们将会遇到一个级联/瀑布问题, “入口”模块必须全部下载后,
>
> 从理论上来说,这个问题可以通过一个程序来解决,这个程序可以剖析我们整个依赖树,并找出每一条路由所需的全套模块,但此时,为什么不把它们捆绑在一起呢?

## 进口资产

所以,这里有一个奇怪的事情 你可能会看到一些 React 密码库 :

```js
import catSrc from '../../assets/cat.jpg';

function CatAvatar() {
  return (
    <img
      alt="Cute cat sitting in a chair like a person"
      src={catSrc}
    />
  );
}
```

这不是 *actually* 无效 JavaScript。如果你尝试运行这个内浏览器,你会得到一个语法错误!

因为Webpack正在组织我们的整个建筑, 但是,它需要一些自由。 在这种情况下,它允许我们把图像当作是 JavaScript 模块。

如果我们检查捆绑的输出, 它可能看起来是这样的:

```js
const catSrc = '/public/assets/cat-a1b2c3.jpg';

function CatAvatar() {
  return (
    React.createElement(
      'img',
      {
        alt: 'Cute cat sitting in a chair like a person',
        src: catSrc,
      }
    );
  );
}
```

Webpack会将图像导入转换成标准变量,指向图像在生产中存在的地方. 通过让Webpack做到这一点,我们可以让它进行某些优化,提高性能.

同样,Webpack让我们导入 CSS 文档, SVG 档案,各种东西!

所使用的确切机制和优化方法超出了本课的范围. 这些天,我们可以让Webpack做它的事情,而不必担心太多。

> 其他捆绑者
>
> 在这个课中,我们用Webpack作为例子,因为它历史上是最广泛使用的捆绑者. 这开始改变:
>
> - Next.js 用途
>
>   涡轮包装
>
>   .
> - Vite 用途
>
>   兴建
>
>   .
>
> **Fundamentally, though, all bundlers do the same thing.** 除了不同的捆绑者可能使用不同的语法来对待非JS 资产。
>
> Webpack与这些现代替代品的主要区别在于速度. 例如,Turbopack公司自称是Webpack公司的“继承者”,提供同样的功能,但由于其以Rust为基础的实施,它做得更快。 同样,Esbuild也开始是因为其创作者认为捆绑者可以更快的10-100x.
>
> **Ultimately, it shouldn't really matter which bundler we use.** 这是一个低级的“实施细节”问题。 这些天,我们一般使用更高级的工具,将捆绑者抽走. 了解这些东西在高层次上是如何工作的仍然很有帮助,但无论使用哪个捆绑者,高层次的东西都是一样的.
