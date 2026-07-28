# React 服务器组件

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/02-server-components

视频摘要

以下是一些 PHP 代码 :

```html
<?php
  $siteTitle = 'Hello World!';

  $link = mysqli_connect("localhost", "root", "passw0rd");
  $data = mysqli_query($link, "SELECT * FROM products");
?>

<!DOCTYPE html>
<html>
  <head>
    <title><?php echo $siteTitle ?></title>
  </head>
  <body>
    <h1>Trending Products</h1>
    <?php
      while ($item = mysqli_fetch_array($data)) {
        echo "<article>";
          echo "<h2>" . $item['title'] . "</h2>";
          echo "<p>" . $item['description'] . "</p>";
        echo "</article>";
      }
    ?>
  </body>
</html>
```

PHP是一种服务器赋予的语言,实际上它真的很酷. ưμ㼯A *superset* 页:1 HTML; 每一个 HTML 文档是一个有效的PHP文档。 PHP拥有另外一种超能力,不过: `<?php>` 标记。

当用户访问此页面时, 服务器会评估所有这些 `<?php>` 生成静态的标签 HTML 将发送给用户的文件。 具体来说,我们正在连接到一个数据库, 收集所有的产品,然后在它们上映射。 最后的结果是这样的:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Hello World!</title>
  </head>
  <body>
    <h1>Trending Products</h1>
    <article>
      <h2>Toothbrush</h2>
      <p>A very important tool</p>
    </article>
    <article>
      <h2>Screwdriver</h2>
      <p>Also a very important tool!</p>
    </article>
  </body>
</html>
```

我十多年前就开始这样写代码了 似乎还是 *really cool* 对我来说。 威力超强!

缺点是PHP *only* 运行在服务器上。 如果我们想让此页面互动,允许用户重新安排 `<article>` 元素,或添加/删除项目,我们需要在 JavaScript一个完全不同的语言 正如你可能想象的, 这变得相当混乱。

让我们把这种PHP方法 比作我们如何解决 此类事情到目前为止在这个课程:

```jsx
import useSWR from 'swr';

async function fetcher(endpoint) {
  const response = await fetch(endpoint);
  const json = await response.json();

  return json;
}

function TrendingProducts() {
  // data: null, isLoading: true
  const { data, isLoading } = useSWR(
    '/api/get-trending-products',
    fetcher
  );

  if (isLoading) {
    return <p>Loading…</p>;
  }

  return (
    <>
      <h1>Trending Products</h1>
      {data.map((item) => (
        <article key={item.id}>
          <h2>{item.title}</h2>
          <p>{item.description}</p>
        </article>
      ))}
    </>
  );
}

export default TrendingProducts;
```

使用 SWR 库,我们发出网络请求 `/api/get-trending-products`。这个请求需要一些时间才能完成,所以我们添加一个装载状态。

我们 *have* 这样做是因为我们不能在浏览器中直接提出数据库请求。 因此,我们需要将数据库的征服逻辑移到服务器上,然后向服务器发射网络请求,为我们做这项工作。

(PHP版本没有加载状态可能看起来很糟糕:这是否意味着用户会在数据库查询运行时盯着空白的白色屏幕?). 这是真的,但是数据库查询本身往往相当快;慢的部分是等待数据通过网络发送. 通常,数据库运行在与网络服务器相同的机器上,这样我们就可以非常迅速地进行这些查询. )

因此,SWR版本既更为复杂,也可能是更糟糕的用户体验. 但是我们没有选择 在客户端建设 React 应用程序!

幸运的是,情况在全面改善, 当我们可以运行一些 JavaScript 服务器上的代码。 Next.js 他们选择如何解决这个问题:

```jsx
function Homepage({ data }) {
  return (
    <>
      <h1>Trending Products</h1>
      {data.map((item) => (
        <article key={item.id}>
          <h2>{item.title}</h2>
          <p>{item.description}</p>
        </article>
      ))}
    </>
  );
}

export async function getServerSideProps() {
  const link = mysqliConnect('localhost', 'root', 'passw0rd');
  const data = await mysqliQuery(link, 'SELECT * FROM products');

  return {
    props: {
      data,
    },
  };
}

export default Homepage;
```

`getServerSideProps` 是一种特殊功能。 当访问此页面时, Next 将引用此函数。 我们返回a `props` 对象,这些道具将被传递到初始服务器渲染的组件中。

这很酷,但有三个缺点:

1. 这不是"官方"的一部分 React,这是下一个功能。 其他完整的框架,如 Gatsby 或雷米克斯提出自己的公约。 这不是“标准化的”。
2. 我们不能这样
  
  任何
  
  React 组件,只有树顶的组件(例如我们可以在
  
  主页
  
  ,但不会
  
  登录格式
  
  ).
3. 那个 React 构成部分将
  
  永远
  
  水合物在客户端上,即使不需要它这样做(我们稍后再挖这个点).

在过去几年里, React 团队一直在悄悄地努力寻求解决这些问题的第一党解决办法。 他们想出的解决办法叫做 *React Server Components* (简称RSC).

代码是这样的:

```jsx
import React from 'react';

async function TrendingProducts() {
  const link = mysqliConnect('localhost', 'root', 'passw0rd');
  const data = await mysqliQuery(link, 'SELECT * FROM products');

  return (
    <>
      <h1>Trending Products</h1>
      {data.map((item) => (
        <article key={item.id}>
          <h2>{item.title}</h2>
          <p>{item.description}</p>
        </article>
      ))}
    </>
  );
}

export default TrendingProducts;
```

马上就来,这里情况很怪异 `TrendingProducts` 是一个 React 组件,但它也是一个 *async function??* 这是怎么回事?

“服务部件”的大想法是: **only run on the server.** 这有点像我们之前看到的PHP代码!

从技术上讲,服务器组件是 *never hydrated on the client*。它们打算用于不需要交互的组件。

**There's been a lot of confusion online about React Server Components.** 我发现这些东西 相当困惑。 但一旦我开始和他们玩, 它开始变得非常合理。

让我们来澄清一些最常见的混乱来源.

首先要理解的是,“React 服务器组件是用于 React有点像 `<StrictMode>`. React 服务器组件是一个新的范式,可以为特定的应用程序执行.

在可选的“模式”中,有两类组成部分: **Server Components** 和 **Client Components**.

(是的,令人困惑的是, *mode* 名为 React 服务器组件,在这个模式内,有“服务器组件”。 命名是很难的!)

服务器组件仅在服务器上渲染 。 因此,他们无法创建新的状态变量(如果状态改变,他们将无法重新投降!). 他们也不能消耗上下文, 或使用效果。 它们是典型的一小部分 React 组件。

客户部分是我们在整个课程中一直合作的组件. 目前为止,每个组件都是客户端组件.

混淆, 客户端组件 *still render on the server* 服务器侧渲染时 。 它们被称为“临界元件”,因为它们 *do* 与“服务部件”不同的是,在客户端上制作:

另一个常见的混淆来源是: React 服务器组件(RSC)与服务器侧渲染(SSR). RSC 是否为 SSR我们必须选择一个还是另一个?

**RSC and SSR are separate features.** 可以分别使用. 但是它们打算一起使用:

在那个 React 服务器组件范式,我们需要声明一个组件是服务器组件还是客户端组件. 我们可以用这个 *directives*:

```jsx
'use client';
import React from 'react';

function Counter() {
  const [count, setCount] = React.useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}

export default Counter;
```

如果你以前没看过这种东西 看起来很怪 为什么我们程序开始时会有随机串?

这个公约始于 `'use strict'`命令,收紧一些规则 JavaScript编辑 React 团队重新使用这个公约。

服务器组件不需要指令; 所有组件默认为服务器组件 。

迄今为止,唯一充分采用 React 服务器组件是下一个 。 在下一个中,默认所有组件都是服务器组件,这样我们就可以省略 `'use server'` 指令。 我们只需要指定客户端组件。

我知道这些东西 一开始会感到超强的 但是别担心! 我保证这些东西会开始点击 一旦我们开始试验它们。 实际练习马上就要开始了。

> 视频跳过 。

**Two corrections for the above video:**

- 我在视频中提到,
  
  "使用服务器"
  
  指令理论上可以用来宣布服务器组件,但事实并非如此;
  
  "使用服务器"
  
  用于一个完全独立的目的,是新动作API的一部分。 我们还没有在课程中覆盖这个API,
  
  输入 React 文档
  
  .
- 我显示一些连接 MySQL 数据库的功能,
  
  Mysqli 连接
  
  和
  
  Mysqli 查询
  
  。这些功能不是真实的;它们是占位符,目的是便于比较 PHP 和 JS 版本。
  
  - 如果您有兴趣使用 SQL 数据库 JavaScript我会用PostgreSQL代替MySQL. 那个 NPM 软件包
    
    页:1
    
    似乎是最受欢迎的选项 与 PostgreSQL 在 JS.

> 严格使用?
>
> 如果你好奇的话 `'use strict';` 我在视频里提到指令,你可以 [learn more about it on MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode).
>
> 此指令由Webpack等捆绑者自动添加. 你不需要自己加进去

> 无RSC SSR?
>
> 我最困惑的一件事, 当我第一次尝试 找出这些东西, 是如何使用 React 服务器组件不包含服务器系统渲染.
>
> **To be clear, this is *没有* an expected use case.** 理想的战略是共同使用。 但是,如果你也想知道这一点, 我会在这里解释。
>

>
> 帮助高级开发者理解 React 服务器组件 React 团队创建了一个仓库, [server-components-demo](https://github.com/reactjs/server-components-demo)。此演示应用程序使用 RSC *without* SSR尽量简单
>
> **Here's how it works:** 当Web包装捆绑时 JavaScript 代码,它 *pre-renders the Server Components*有点像我们之前说的"静态遗址生成"(SSG) HTML 文档。 它会产生 JS A. 关于《国际仲裁裁决汇编》、 React 从函数返回元素。
>
> 上面的应用 `TrendingProducts` 服务器组件将产生以下数据: React 元素树 :
>
> ```js
> {
>   type: React.Fragment,
>   children: [
>     {
>       type: 'h1',
>       children: 'Trending Products',
>     },
>     [
>       /* ✂️ React elements for the <article> tags */
>     ],
>   ],
> }
> ```
>
> 这块块 JS 将包含在我们 JS 捆绑 *instead* 会 议 日 程 和 议 程 `function TrendingProducts(){}` 组件代码。
>
> 水合时, React 说"啊,这个部件是预先交给我的" JS 对象,仿佛是向客户端提供的。 那个 `TrendingProducts` 组件从不向客户端提供。
>
> 所以,这就是这里的分工:
>
> - React 服务器组件是“ 发送前” 组件, 因此组件本身不包含在 JS 捆绑
> - 服务器系统渲染是生成 HTML ,将在应用程序水分时提供给用户。
>
> 一般而言,这两项战略是合并的,以便: React 服务器组件预交付完成 *as part of the Server Side Render*但是,从技术上讲,可以把它们分开,只用一种或另一种。
>
> 两者的区别 React 服务器组件和服务器系统渲染很微妙 花了我一段时间才明白 不要担心,如果这些东西 对你没有多大意义!

## A. 收益 React 服务器组件

正如我们在上面看到的, React 服务器组件是一个重大的范式转变,是思考组件的全新的方式!

为何要经历这么多麻烦? 有什么好处?

我最明显的好处是 *performance*如果应用程序中的一半组件是服务器组件,则意味着您 JS 捆绑会小很多 因为可以省略所有的代码

我们已经看到一些创新的发生: [Bright](https://bright.codehike.org/) 是一个语法高亮的库,专门设计用于与 React 服务器组件.

![Screenshot of the Bright homepage, showing a syntax-highlighted code snippet](../../images/08_full_stack_react_05_01_screenshot_of_the_bright_homepage_showing_a_syntax_highlighted_code_snippet.png)

如果我们想用这个图书馆做一个典型的 React 应用,它会增加一个购物 *250kb gzip* 我们的 JavaScript 捆绑。 语法突出的图书馆往往相当大,因为它们必须包含对可能数十种语言的复杂的符号化逻辑. 一般来说,这些图书馆必须作出大量的权衡,以便缩小到可接受的规模。

但是 Bright不会被加进你的 JS 捆绑! 它运行在服务器上,生成所有 HTML 需要显示语法高亮代码。 服务器组件不给客户端水合或重置,所以我们不 *need* 此代码要发送给浏览器 。

这对我来说是最明显的好处 React 服务器组件. 我和大家说话的时候 React 然而,核心团队,他们已经说过,还不清楚最大的好处是什么. 这是一个全新的范式,尚有待于观察它带来了什么好处.

## 用图表理解

让我们看看这些方法如何影响我们一直在研究的图表。 **Toggle between the different choices** 看情况如何变化:

服务器侧渲染

公司社会责任

SSR

SSR + RSC 组合键

0

10

20

30

服务器

客户端

渲染应用程序

渲染应用程序

水合剂

下载 JS

查询数据
