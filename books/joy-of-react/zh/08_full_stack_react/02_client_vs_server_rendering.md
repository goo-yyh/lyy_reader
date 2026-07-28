# 客户端渲染与服务器渲染

渲染要回答一个简单的问题：**最初的 DOM 描述在哪里产生？** 对 React 应用来说，答案可以是浏览器、服务器，或者两者共同完成。

## 客户端渲染

传统的客户端渲染应用会先发送一个 HTML 外壳：

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Product catalog</title>
    <script type="module" src="/src/main.jsx"></script>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
```

浏览器必须先下载并执行 JavaScript，React 才能创建页面：

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.querySelector('#root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

这种策略称为**客户端渲染（CSR）**。如果应用的有效状态只有启动后才存在，它会很合适；但首次体验取决于浏览器下载、解析并执行足够多的 JavaScript，才能渲染出内容。

CSR 并不必然缓慢。较小的包、距离较近的数据源、合理缓存，以及 React 根节点之外的有效 HTML，都能带来快速页面。它的关键约束是：客户端工作执行之前，主要 React 内容无法出现。

## 服务器端渲染

使用**服务器端渲染（SSR）**时，React 会在服务器环境产生初始 HTML。响应里已经包含页面内容：

```html
<div id="root">
  <main>
    <h1>Product catalog</h1>
    <p>Three products are available.</p>
  </main>
</div>
<script type="module" src="/assets/client.js"></script>
```

浏览器可以在所有客户端 JavaScript 执行完之前解析并绘制这些 HTML。客户端组件仍然需要脚本，但脚本的任务从“在空根节点里创建全部可见内容”变成“让已经可见的页面具备交互能力”。

现代服务器通常会流式发送 HTML，而不是等待整棵树完成：

```jsx
import { renderToPipeableStream } from 'react-dom/server';
import App from './App.jsx';

export function handleRequest(response) {
  const { pipe } = renderToPipeableStream(<App />, {
    onShellReady() {
      response.setHeader('content-type', 'text/html');
      pipe(response);
    },
    onError(error) {
      console.error(error);
    },
  });
}
```

实际项目通常由框架管理这个入口。这里展示的是机制，并不是完整的生产服务器。

## 两种加载时间线

CSR 页面的大致关键路径是：

1. 收到 HTML 外壳。
2. 下载并执行 JavaScript。
3. 渲染 React 内容。
4. 获取渲染后才发起请求的数据。

SSR 页面的大致关键路径是：

1. 在服务器渲染。
2. 流式发送或一次发送有效 HTML。
3. 绘制内容。
4. 下载 JavaScript，并水合需要交互的部分。

SSR 可以让内容更早出现，但会增加服务器工作，也不会消除客户端 JavaScript。庞大的客户端组件树可能很早就显示出来，却要很久之后才能交互。

## 用证据选择策略

应使用面向用户的指标比较渲染策略：

- **TTFB** 衡量响应的首批字节到达得有多快。
- **FCP** 衡量第一批内容何时绘制。
- **LCP** 衡量最大的主要内容何时绘制。
- **INP** 衡量页面在多次用户交互中的响应速度。

如果服务器等待缓慢任务，SSR 可能增加 TTFB；但完整内容能改善 FCP 或 LCP。流式渲染与 Suspense 边界可以避免一个缓慢区域阻塞整个响应。

除了时间，还要检查实际行为：

- JavaScript 运行前，是否已经有有意义的内容？
- 哪些控件必须等待水合？
- 浏览器需要下载并执行多少 JavaScript？
- 路由是否依赖当前请求的数据？
- 结果能否缓存或预渲染？

## RSC 是另一个维度

服务器组件和 SSR 解决不同问题：

- SSR 把 React 结果变成初始 HTML。
- RSC 决定哪些组件模块只在服务器执行，哪些代码必须发送到浏览器。

客户端组件可以参加 SSR，再在之后水合。服务器组件可以贡献 HTML，却永远不会水合。现代全栈 React 页面通常会同时使用这两种机制。

React 当前的服务器 API 见 [React DOM 服务器 API](https://react.dev/reference/react-dom/server)。
