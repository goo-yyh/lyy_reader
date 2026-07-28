# CSS Modules

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/09.01-intro-to-css-modules

在这个课程平台上,我有一个“Sidenote”部分,用来增加简略的信息。 你可能已经注意到了, 他们看起来像这样:

> 我是副笔记!
>
> 我有些话要说!

让我们构建一个简化版本 这个组件!

以下是一个粗略的草图,在道具和标记方面:

```jsx
function Sidenote({ title, children }) {
  return (
    <aside>
      <h3>{title}</h3>
      <p>{children}</p>
    </aside>
  );
}
```

我们的风格是这样的 CSS Modules:

**There's a lot of weird stuff going on here.** 我会解释这一切是如何运作的,但首先,我建议 花一些时间去调查这件事!

比如,你认为什么 `styles` 导入是? 猜猜看,然后看你是否对 通过记录它,与 `console.log(styles)`.

观察这段影片,

视频摘要

- React 应用程序一般需要编译,以便转换 JSX 输入方便浏览器
  
  React创建元素
  
  函数调用。
- 在同一汇编步骤中,我们也可以做其他事情! Webpack等现代捆绑器支持导入非JS 类似文件 CSS 模块。
- 当我们 CSS 文件结束于
  
  模块.css
  
  ,我们输入它像一个 JS 模块,三件事发生:
  
  1. 生成较长、有保证的独特类名 CSS 模块中的类
  2. 生下来的 CSS,使用更长生成的类名,附于文档
    
    <head>
    
    .
  3. 页:1
    
    样式
    
    生成对象,将短类映射到生成的替代品。

我们最终会发现这样的东西:

```js
{
  wrapper: "_components_Sidenote_module__wrapper",
  title: "_components_Sidenote_module__title",
}
```

键(例如. `wrapper`是那些我们写在 CSS 文档。 数值(例如: `_components_Sidenote_module__wrapper`)是生成、保证-唯一值,实际用于 CSS.

在我们 JSX我们写:

```jsx
<aside className={styles.wrapper}>
```

...相当于:

```jsx
<aside className="_components_Sidenote_module__wrapper">
```

- 这意味着我们得到了像BEM这样的命名方法的所有好处,但没有任何缺点! 我们不需要手动提出聪明的独特名字,我们不污染我们的代码与gargantuan课程,我们不需要超人学科来记住使用系统. 这对我们来说都是自动发生的。
- 它怎么知道每个名字都会得到独一无二的保证?
  
  它使用文件系统! 每个 CSS 类会有文件的完整路径作为前缀,由于两个文件不可能在同一空间存在,我们可以100%确定每个类将是独一无二的.

> 视频跳过 。

你可以更多地了解Webpack [Webpack “Tools of the Trade” bonus lesson 👀](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/07-webpack).

> 命名“ 样式” 导入
>
> 在一些辅导中 CSS Modules,该输入被命名为“类”而不是“型号”:
>
> ```js
> import classes from './Sidenote.module.css';
> ```
>
> **Ultimately, this is the same thing.** 网络包装处理 CSS 作为“默认导出”的模块,因此我们可以将其命名。
>
> 详情请查看 [“JavaScript Modules” lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/07-javascript-modules) 输入 JS 初标.
