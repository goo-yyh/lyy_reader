# 哈罗 React

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/01-hello-react

让我们从“你好世界”开始 React 应用程序 :

我们从两个文件开始: `index.html` 包含赤骨的文件 HTML 文档,以及 `index.js` 最小文件 React 应用。

当我们运行这个代码时,我们留下了一个段落,以显示“Hello World!”的文字。

**There's a lot to unpack here.** 我们会逐个经过 如果你愿意,我鼓励你花 几分钟的扑扑和扑扑扑这个例子。 看看你能想出点办法吗?

## 1. 进口依赖性

```js
import React from 'react';
import { createRoot } from 'react-dom/client';
```

在文件的顶端,我们有两个导入语句,使用本地 JavaScript 模块系统。 我们正在输入核心 React 对话框 `react` 抚养权,以及 `createRoot` 函数从 `react-dom`.

如果你想知道为什么有两个不同的包, 这是因为 React 它本身就是“平台不可知论”。 我们有核心 `react` 软件包,然后有不同的平台 *renderers*:

- 反应大小
  
  用于网络
- 反应-内在
  
  用于移动(iOS / Android)或桌面(Windows / macOS)应用程序
- 反应- 三发
  
  用于使用 WebGL 和 Three.js 的 3D 场景

每个平台都有自己的“原始内容”,即我们用来创建UI的一套内置要素。 在网络上,原始人是 HTML 诸如 `<div>` 和 `<p>` 和 `<button>`相对而言, React 土著没有神,它有 `Text` 和 `View` 和 `Pressable`更疯狂的是反应三发, 原始人就是灯光、几何、材料和摄像头。

所有这些平台都将使用相同的核心 React 框架,来自 `react` 软件包。 但是,在实际将所有业务逻辑转化为用户界面时,我们需要我们平台的正确约束.

*This is actually a terrific thing,* 因为这意味着你创造的学习技能 React 也可以用来构建移动应用程序或3D接口,如果这就是你的兴趣或事业所带走的!

> 何谓"DOM不过呢?
>
> 那个 DOM 是构成现场网站/网络应用程序的活的,呼吸结构. 当我们访问一个网站,浏览器会转动静态 HTML 输入 DOM.
>
> 用类比法: HTML 是特定汽车的蓝图, DOM 是汽车本身,在城市周围拉链。
>
> 这里还有一个方法来看待它:
>
> - 当你右击和
>
>   “视频来源”
>
>   ,您可以看到 HTML,一个描述将要构建的静态文档。
> - 当你右击和
>
>   “检查要素”
>
>   ,打开
>
>   要件
>
>   窗帘,你与 DOM。您可以改变属性,并观看用户界面更新以响应。
>
> 当我们使用一个工具 React,它通过与 DOM 通过 JavaScript。它将创建、更新和删除 DOM 要点。
>
> 如果你好奇的话 DOM 代表文档对象模型。

## 2. 创建一个 React 元素

在我们的小型应用中,我们有以下代码:

```js
const element = React.createElement(
  'p',
  { id: 'hello' },
  'Hello World!'
);
```

`React.createElement` 是接受3个或更多参数的函数:

1. 要创建的元素类型 。
2. 我们希望元素的属性 。
3. 元素的内容 。 如果元素应该是空的, 我们可以省略它 。

此函数返回“React 要件”。 React 元素为普通旧 JavaScript 对象。 如果我们检查它与 `console.log(element)`我们会看到这样的东西:

```js
{
  type: "p",
  key: null,
  ref: null,
  props: {
    id: 'hello',
    children: 'Hello World!',
  },
  _owner: null,
  _store: { validated: false }
}
```

这个 JavaScript 对象是 *description* 假设的段落标记,并带有 `hello`,包含文本 `"Hello World!"`。这一信息将用于构建 *actual* 我们可以看到浏览器。

以后这个课程,我们会知道 `key` 和 `ref`最后两个财产, `_owner` 和 `_store`,用于内部 React,可以被我们安全地忽略。

> DOM 等级
>
> 那个 DOM 被组织成树。 与家庭树一样,个人因素可以有父母和祖父母、兄弟姐妹和子女。
>
> 例如,审议本文件:
>
> ```html
> <html>
>   <body>
>     <main>
>       <p>
>         <strong>Warning:</strong>
>         objects in mirror are closer than they appear.
>       </p>
>     </main>
>     <footer>
>       © 2022 Acme Inc.
>     </footer>
>   </body>
> </html>
> ```
>
> 那个 `<main>` 元素 :
>
> - 有过
>
>   <body>
>
>   作为它的家长。
> - 有个独生子
>
>   <p>
>
>   键。
> - 有一个兄弟,
>
>   <footer>
>
>   .
>
> 这种等级是网络的一大部分. 我们参考它 CSS,这样写选择者时:
>
> ```css
> p:first-child {
>   /*
>     Apply styles to the paragraph if it's the
>     first child within its parent container.
>   */
> }
> ```
>
> **React embraces this model as well.** 正如我们所见 React 要素可以具体说明“儿童”。 我们使用同样的语言,因为 React 元素构成一个等级,就像 DOM 元素确实如此。

## 3. 提出申请

我们到了最后几行代码:

```js
const container = document.querySelector('#root');
const root = createRoot(container);
root.render(element);
```

`document.querySelector` 这是一种有用的功能,让我们能够找到一个参考,来描述先前存在的 DOM 键。 这是现代版本的 `document.getElementById`如果你更熟悉这个功能的话

这案子很有效,因为我们 `index.html` 文件包括以下元素:

```html
<div id="root"></div>
```

**This element will be our application's container.** 当我们做我们 React 应用程序,它将创建和附加新的 DOM 此容器的元素。

与 `react-dom`说 `createRoot` 函数,我们规定,这一要素应当是我们应用的基础。 最后,我们用 `root.render(element)`.

你可以考虑 `render` 函数为转换的机器 React 元素进入 DOM 节点。 在这种情况下,我们 React 元素描述带有ID的段落标记,以及内部的一些文字。 `render` 将这一描述变为以下 DOM 结构 :

```html
<p id="hello">
  Hello World!
</p>
```

用这个 DOM 元素创建,然后添加到指定根的页面中。 基本上,这个代码需要 JavaScript- 基于一些描述 HTML,并使用它来产生现实世界 DOM 节点。

这可能是一个 *very* 创建段落的复杂方式! 但随着我们在整个课程中学习, *real* 当事情变了 魔法就会发生

> 最近变了!
>
> 如果你读过其他的 React 教程,你可能见过这样的东西:
>
> ```js
> import ReactDOM from 'react-dom';
>
> ReactDOM.render(
>   element,
>   container
> );
> ```
>
> 就是这样 React 申请是在第17版和之前提出的。 从第18版(2022年3月发布)开始,API改为 `createRoot` 和 `render` 上面显示的组合 。
>
> 在这个课程的一些视频中,你会看到这个API的一瞥,它是我升级之前录制的 React 到本课程平台上的最新版本。

## 构建系统

视频摘要

我们一直在看的游乐场有点奇怪 在这个课上: **There's no script tag!**

```html
<html>
<body>
  <div id="root"></div>
</body>
</html>
```

当我们没有密码时 我们的代码是如何运行的 `<script src="/index.js"></script>`?

要知道的东西 React 它被用在一个 *build system*。我们工作的文件是对这个系统的投入。

我们第一手看到这个 通过检查 HTML 在“结果”中 `<iframe>`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Sandbox - Josh’s Course Platform</title>
    <link rel="manifest" href="/manifest.json">
    <link rel="shortcut icon" href="/favicon.ico">
    <link rel="mask-icon" href="/csb-ios.svg" color="#fff">
    <script src="/static/browserfs12/browserfs.min.js" type="text/javascript"></script>
    <script>
      (window.process = BrowserFS.BFSRequire('process')),
        (window.Buffer = BrowserFS.BFSRequire('buffer').Buffer);
    </script>
    <link href="/static/js/babel.7.12.12.min.js" rel="prefetch" as="script">
    <script charset="utf-8" src="/static/js/2.61b71a6f1.chunk.js"></script>
    <script charset="utf-8" src="/static/js/6.147d49776.chunk.js"></script>
  </head>
  <body>
    <div id="root">
      <p id="hello">Hello World!</p>
    </div>
  </body>
</html>
```

那个 `index.js` 文件,连同依赖关系(React, React DOM),被捆绑成密码文件,例如 `2.61b71a6f1.chunk.js`,则a `<script>` 标记是动态注入到 HTML.

我不指望你明白这些标记是什么 或者为什么它存在 重要的是,现在,有一个 *active process* 这改变了我们写的文件。

如果你没有用其他的 JS 框架,这似乎 疯狂的过度设计,你。 为什么我们不能自己加入我们的代码,使用 `<script>` 标签,我们如何与 jQuery 和其他库合作?

这有几个原因:

- 我们会学会的 JSX 需要汇编成 JS
- 它能够改善生活质量,比如能够使用血源 JS 特性
- 这对良好的表现是必要的,因为 React 应用程序往往有数百甚至数千个 JS 需要捆绑的文件。

> 视频跳过 。

我们将更多地了解建筑系统 [“Tools of the Trade” reference module](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade).

> 关于视频摘要
>
> 该课程的许多视频都有文本摘要。 您可以在视频下方点击“视频摘要”按钮显示本摘要。
>
> **Please note, however:** 阅读摘要并不足以替代观看视频。 他们主要是为了帮助审查, 提醒你自己,你之前看的一段录像中的内容。
>
> 若您有先前 React 经验,你认为你可能已经知道 视频中的一切, 你可以使用摘要 快速衡量,如果这是真的。 但总的来说,我建议观看视频。 你总是可以提高回放速度 以更快地通过它们!
