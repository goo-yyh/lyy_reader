# 水分

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/01.01-hydration

当我们使用服务器侧渲染时,浏览器会接收一个完整成型的页面. 理想的,所有必要的 HTML 和 CSS 应纳入。

不过 *huge* 构成部分 React 应用程序是 *interactivity*. React 全部是构建动态的,状态化的应用程序。 我们大部分时间都在学习如何使我们的应用程序具有互动性,

改变最初静态的过程 HTML 将文件输入交互式网络应用程序 *hydration.*

我真的很喜欢这条路 React 核心团队成员Dan Abramov解释道:

> 水分就像给“干”浇水 HTML 与互动和事件处理者的“水”相结合。

在高水平上,水合过程是这样的:

- 进行“快速渲染”,以确定我们组件树的形状,并初始化我们
  
  组件实例
  
  .
- 连接所有交互( 添加事件听众、 附加参考等) 。

在一个 *client*- 侧渲染环境,初始渲染力负责创建所有 DOM 节点。 与 *server*- 但是,所有这一切 DOM 节点已经存在 。 相反, React 必须“通过” DOM.

我是这样想象的:

静态

交互式

灰盒代表静态 DOM 节点,嵌入服务器生成的 HTML在客户端上 React 快速构建组件树并将其匹配到 DOM,这样它就可以对事件听众进行窃听,并使应用程序具有交互性。

> 花样优化
>
> 我们稍后在这个模块中学习,现代 React 有一个 *bunch* 来提高水合性能 这种可视化显示了这个过程最简单,最不优化的版本.

## 更新我们的图表

以下是我们更新的“......SSR“图表看起来是,既然我们知道水合:

0

10

20

30

服务器

客户端

水合剂

下载 JavaScript

提交申请

我们的“损失” JavaScript“步骤已分为两个阶段: JS 捆绑和水分 React 应用。

## 代码中的水化

这要求采取一种略有不同的做法。 这就是我们如何改变 `index.js` 位于我们根部的文件 React 应用程序 :

```diff
import React from 'react';
-import { createRoot } from 'react-dom/client';
+import { hydrateRoot } from 'react-dom/client';

function App() {
  return (
    <h1>Hello world!</h1>
  );
}

-const root = createRoot(document.querySelector('#root'));
-root.render(<App />);
+hydrateRoot(document.querySelector('#root'), <App />);
```

那个 `hydrateRoot` 方法就是我们如何采用 DOM 结构。

现在,说清楚 **we don't generally write this code ourselves.** 服务器侧渲染通常是 React 元框架类 Next.js,他们处理这些东西的内部。

我认为重要的是要理解这些东西是如何在概念上起作用的。 有几个“gotchas”带有水合,服务器侧渲染一般。 我们稍后在这个模块中探索它们.
