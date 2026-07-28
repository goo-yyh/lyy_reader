# 应用程序结构

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/04-app-structure

无论大小,大多数 React 应用程序将共享一个共同的结构。

以下是这个结构的例子. 花点时间四处逛逛 看看一切如何运作

我们分解一下这些文件

## 指数

词根 `index.js` 文件通常是将执行的代码的第一个位。 它负责让我们 React 应用程序,打开 React 我们写到现场的元素 DOM 节点。

总的来说, **there will only be 1 spot** 整个编码库中 `createRoot` 和 `render` 方法从反应比。 虽然可以有多种应用根基,但一般只有在逐渐迁移到 React,来自另一个框架或技术堆栈。

在这个文件中也常见"设置"的任务. 例如, 此文件是导入全局文件的好地方 CSS 文件,或设置任何错误日志服务。

因为 `index.js` 我们通常不想制造一堆 JSX 在这里。 把信头、按钮和脚脚都放进去会很怪的 事情发生了 *in* 应用程序,我们仍然是 *setting up* 这里的应用程序。

除了一些供应商组件(讨论) [later in the course](https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.04-provider-component)),此文件一般只使单个元素: `<App />`.

## 应用

我们的项目通常有一个叫做 `App`,简称为“应用”。

这是“家庭基地” React 我们项目的组成部分,是所有其他组成部分的祖先。 在 a 中选择随机组件 React 应用,你应该能够追踪它的血统 `App`.

这个组件有时会管理"核心"的布局内容,比如头和脚印. 在较小的应用中,像这里所显示的"你好世界"一样,我们在这个组件中制造了额外的UI,尽管我们往往不会看到随着应用程序大小的增大而增加的UI.

如果你在使用一个路由解决方案 就像 React 路由器 我们的顶级路线经常包含在这个文件中.

每一个项目都是不同的,对于如何构建这个组成部分没有严格的规则. 重要的是 `App` 应当显示应用程序的结构。 这是开发商的家用基地,可以检查,熟悉事情是如何运作的.

## 模块

我们一般使用ES模块系统将我们的应用程序分成多个文件.

如果你不熟悉这个 `import`/`export` 语法,你可以在 [“JavaScript Modules” lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/07-javascript-modules) 从 JavaScript 初标参考模块.

## 前进

我想分享一下这个关于应用结构的快速教训,因为在这个课程中我们将在很多沙盒中使用它,前进!

例如,你可能会看到这样的东西:

```html
import FancyButton from './FancyButton';

function App() {
  return (
    <FancyButton>
      Click me!
    </FancyButton>
  );
}

export default App;
```

为了把事情集中到最低限度 我们没有展示 `index.js`,与 `createRoot` 和 `render()` 电话 每当它不显示, 你可以假设它是渲染 `App` 组件。

在一些沙盒中也会有一些最小的风格,包括"隐蔽的". 如果你想知道某些风格是如何工作的,你总是可以在浏览器开发工具中检查它们!
