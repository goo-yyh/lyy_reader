# Hello React

先从一个“Hello World”React 应用开始。

项目包含两个文件：`index.html` 提供最基本的 HTML 文档，`index.js` 则包含一个最小可用的 React 应用。

运行代码后，页面会显示一段文字：“Hello World!”。

这个小例子里已经包含了不少重要概念。下面按步骤拆解；阅读前也可以先自行修改代码，观察每项变化会带来什么结果。

## 1. 导入依赖

```js
import React from 'react';
import { createRoot } from 'react-dom/client';
```

文件顶部使用 JavaScript 原生模块系统写了两条导入语句：从 `react` 依赖中导入 React 核心库，再从 `react-dom` 中导入 `createRoot` 函数。

之所以分成两个包，是因为 React 核心与具体平台无关。`react` 提供通用框架，不同平台则使用各自的渲染器：

- `react-dom`：用于 Web
- `react-native`：用于移动应用（iOS / Android）或桌面应用（Windows / macOS）
- `@react-three/fiber`：结合 WebGL 和 Three.js 构建 3D 场景

每个平台都有一组用于构建界面的“基础元素”。Web 使用 `<div>`、`<p>`、`<button>` 等 HTML 元素；React Native 使用 `Text`、`View`、`Pressable`；react-three-fiber 使用光源、几何体、材质和相机等 3D 对象。

这些平台共享 `react` 包中的核心模型，但要把业务逻辑真正渲染成界面，还需要对应平台的绑定。

这种分层很有价值：学习 React 时建立的组件与状态管理能力，也能迁移到移动应用或 3D 界面开发中。

> DOM 到底是什么？
>
> DOM 是网站或 Web 应用运行时的动态结构。浏览器访问网页时，会把静态 HTML 解析成 DOM。
>
> 可以把 HTML 想成一辆汽车的设计图，而 DOM 是按照图纸制造出来、真正行驶在路上的汽车。
>
> 还可以从浏览器工具理解两者的区别：
>
> - 右键选择“查看网页源代码”时，看到的是 HTML——描述初始页面结构的静态文档。
> - 右键选择“检查”并打开 Elements 面板时，操作的是 DOM。修改其中的属性，界面会立刻响应。
>
> React 通过 JavaScript 与 DOM 交互，按需创建、更新和删除 DOM 元素。
>
> DOM 是 Document Object Model（文档对象模型）的缩写。

## 2. 创建 React 元素

接下来是这段代码：

```js
const element = React.createElement(
  'p',
  { id: 'hello' },
  'Hello World!'
);
```

`React.createElement` 接收三个或更多参数：

1. 要创建的元素类型。
2. 元素需要具有的属性。
3. 元素的内容。如果元素为空，可以省略这一项。

函数会返回一个 React 元素，也就是描述目标界面的对象。从概念上看，它包含下面这些公开信息：

```js
{
  type: "p",
  key: null,
  props: {
    id: 'hello',
    children: 'Hello World!',
  }
}
```

这个对象描述了一个假想的段落：它的 ID 是 `hello`，内容是 `"Hello World!"`。React 之后会根据这份描述创建浏览器中真正可见的段落。

应把 React 元素视为不透明、不可变的值。控制台中的元素可能包含额外的开发模式字段或内部字段，而这些细节会随版本变化。应用代码应通过 JSX 或 `createElement` 创建元素，而不应读取或修改内部结构。

> DOM 的层级结构
>
> DOM 以树形结构组织。与家谱类似，每个元素可以有父元素、祖先元素、兄弟元素和子元素。
>
> 例如：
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
> `<main>` 元素：
>
> - 父元素是 `<body>`。
> - 只有一个子元素 `<p>`。
> - 只有一个兄弟元素 `<footer>`。
>
> 这种层级关系是 Web 的基础。CSS 选择器也会引用它：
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
> **React 同样沿用这一模型。** React 元素可以指定 `children`，并像 DOM 元素一样组成层级结构，因此会使用相同的“父级”“子级”等术语。

## 3. 渲染应用

最后三行代码如下：

```js
const container = document.querySelector('#root');
const root = createRoot(container);
root.render(element);
```

`document.querySelector` 用于获取一个已经存在的 DOM 元素引用。如果你更熟悉 `document.getElementById`，可以把它理解为功能更灵活的现代接口。

这里能找到元素，是因为 `index.html` 包含：

```html
<div id="root"></div>
```

**这个元素将作为应用的容器。** React 渲染应用时，会在其中创建并追加新的 DOM 元素。

`react-dom` 的 `createRoot` 会把这个容器指定为应用根节点，随后 `root.render(element)` 开始渲染。

可以把 `render` 理解成一台把 React 元素转换为 DOM 节点的机器。这里的 React 元素描述了一个带 ID 和文本的段落，因此渲染结果是：

```html
<p id="hello">
  Hello World!
</p>
```

创建完这个 DOM 元素后，React 会把它添加到指定根节点中。换句话说，这段代码把 JavaScript 中对 HTML 的描述变成了真实 DOM。

仅仅为了创建一个段落，这套流程看起来确实很复杂。React 真正的优势会在状态发生变化时体现出来。✨

> React 18 调整了根节点 API
>
> 较早的 React 教程中可能会看到下面的写法：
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
> React 17 及更早版本使用这种方式渲染应用。从 2022 年 3 月发布的 React 18 开始，API 改为上文所示的 `createRoot` 与 `render` 组合。
>
> 旧代码仍可能使用 `ReactDOM.render`，新应用应使用 `createRoot` API。

## 构建系统

前面的 HTML 中有一件值得注意的事：**它没有手写 `<script>` 标签。**

```html
<html>
<body>
  <div id="root"></div>
</body>
</html>
```

既然没有 `<script src="/index.js"></script>`，`index.js` 又是如何运行的？

React 项目通常运行在一套**构建系统**中。开发时编写的文件只是这套系统的输入。

构建完成后，浏览器收到的 HTML 会引用生成的 JavaScript 资源。一个简化的生产文档可能如下：

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>React App</title>
    <link rel="stylesheet" href="/assets/index-a1b2c3.css">
    <script type="module" src="/assets/index-d4e5f6.js"></script>
  </head>
  <body>
    <div id="root">
      <p id="hello">Hello World!</p>
    </div>
  </body>
</html>
```

生成的 JavaScript bundle 包含应用模块，以及浏览器运行应用所需的运行时代码。构建工具还可能转换 JSX、打包模块导入、拆分代码，并为文件名添加内容哈希以便缓存。关键是认识到：存在一个构建过程，会转换我们编写的文件。

构建步骤之所以有用，是因为 JSX 需要转换为 JavaScript、包导入需要解析，生产资源还可以按部署目标进行优化、拆分并添加缓存哈希。现代浏览器也能直接加载原生模块，因此并非必须把所有文件打进一个 bundle；工具会为应用选择合适的输出策略。
