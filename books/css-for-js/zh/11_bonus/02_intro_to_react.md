# 介绍 React

Source: https://courses.joshwcomeau.com/css-for-js/bonus/02-intro-to-react

> 视频跳过 。

播放此视频的最终代码 CodeSandbox:[codesandbox.io/s/intro-to-react-pqdof](https://codesandbox.io/s/intro-to-react-pqdof)

这段视频覆盖:

- 为什么要学一个
  
  一点点
  
  页:1 React即使你对成为 React 开发者。
- 怎么样 JSX 与 HTML
- 如何设置内线样式 JSX
- 为什么组件这么大
- 创建自定义组件
- 使组件适应带有道具的数据

## 儿童道具

我忘了在录影带里提到一件很重要的事: `children` 螺旋桨。

假设我们在建一个 `IconButton` 组件。 它会制作一个带有图标的按钮:

回家来

这里有一个方法,我们可以 构建这个组成部分:

```jsx
function IconButton({ icon, contents }) {
  return (
    <button className="IconButton">
      <Icon icon={icon} />
      {contents}
    </button>
  );
}

// We would render it like this:
<IconButton
  icon="home"
  contents="Go home"
/>
```

我们的部件需要两个道具 `icon` 和 `contents`。这些是两件事是可变的,从一个实例到下一个实例。

但当我们想到 HTML但其实我们不会这么做的 "内容"通常放置在打开的标记和关闭的标记之间.

这里还有另一种写法:

```jsx
function IconButton({ icon, children }) {
  return (
    <button className="IconButton">
      <Icon icon={icon} />
      {children}
    </button>
  );
}

// We would render it like this:
<IconButton icon="home">
  Go home
</IconButton>
```

这是合成糖吗? React 正在传输我们之间的任何信息 `children` 道具,用来模仿 HTML.

## 额外资源

- 我还有另一门课
  
  欢乐 React
  
  打算成为初学者友好的学习方式 React,并成为舒适的构建网络应用程序。
- 联合国
  
  正式文件
  
  在2023年更新, 是一个令人难以置信的有用资源。
- 阿里・斯皮特尔的
  
  “《初级指南》 React“(2020年版本)
  
  更详尽的介绍 React还有我找到的最好的免费资源!
- FreeCodeCamp 免费
  
  React 初学者手册
  
  由弗拉维奥·科珀斯写成.

> 说得通 JSX
>
> 面对现实吧 假装HTML 我们的内心 JS 这是一个奇怪的事情, 它感觉绝对神秘 起初。
>
> *You don't need to understand how this works in order to work through the materials in this course* (甚至成为精通 React 开发者! 虽然如此,我知道它可能是一个令人费解的谜团,一些开发者会想知道它是如何工作的,以便用它来感到舒适.
>

>
> 首先要明白的是,我们... JS 浏览器中不会立即执行我们撰写的文件 。 首先,他们必须是 *transpiled*.
>
> 这是一个类似于其他编程语言如何编译的过程. 而不是编译一个C程序到机器代码,而是编译一个 `jsx` 文件为 `js`.
>
> 以下是这一过程的前后:
>
> ```jsx
> // Before
> ReactDOM.render(
>   <div className="wrapper">
>     Hello world!
>   </div>,
>   document.querySelector('#root')
> );
>
> // After
> ReactDOM.render(
>   React.createElement(
>     'div',
>     { className: 'wrapper' },
>     'Hello world!'
>   ),
>   document.querySelector('#root')
> )
> ```
>
> 每个 HTML 元素在 JSX 变成一个 `React.createElement` 函数调用。
>
> 此函数创建组件实例,并将该信息传递给 `ReactDOM.render` 打电话 就是这个 `render` 收集我们组件的所有信息并创建 *real* HTML 节点并插入到文档中。
>
> 最终 JSX 是合成糖吗? 可以用吗? React 不使用 JSX但读起来更乱 更难看 我估计是99... React 开发者使用 JSX一旦你克服了这是多么的奇怪, 这是一个令人愉快的抽象!
>
> 转动的转动器 JSX 输入 JS 名为 [*Babel*](https://babeljs.io/). Babel可以做很多事情, 包括变漂亮现代 JS 变成"遗产" JS 像Internet Explorer这样的更古老的浏览器能够理解.
