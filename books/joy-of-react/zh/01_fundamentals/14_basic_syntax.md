# 组件的基本语法

了解完高层概念，下面开始看代码。

React 组件通常定义为 JavaScript 函数。也可以用 `class` 关键字定义组件，但这是旧式方案，现代 React 应用一般不再推荐。

组件通常返回一个或多个 React 元素。

例如，`FriendlyGreeting` 组件会创建一个描述段落的 React 元素，并带有一些内联样式。这里只是为了简化示例；后面的[样式章节](../01_fundamentals/32_styling_in_react.md)会介绍 React 的其他样式方案。

渲染组件的写法与渲染 HTML 标签相似。不同之处在于，我们写的是 `<FriendlyGreeting>`，而不是 `<div>` 或 `<h1>`。

> 箭头函数与传统函数
>
> 现代 JavaScript 有两种常见函数语法：使用 `function` 关键字的传统函数，以及箭头函数。不熟悉箭头函数时，可以先阅读 JavaScript 入门模块的[“箭头函数”](../12_javascript_primer/05_arrow_functions.md)。
>
> 定义 React 组件时应该使用哪一种？简短答案是：都可以，React 对它们的处理没有区别。
>
> 用箭头函数改写 `FriendlyGreeting`：
>
> ```jsx
> const FriendlyGreeting = () => (
>   <p
>     style={{
>       fontSize: '1.25rem',
>       textAlign: 'center',
>       color: 'sienna',
>     }}
>   >
>     Greetings, weary traveller!
>   </p>
> );
> ```
>
> 箭头函数没有自己的 `this`，也不适合作为构造函数，但这些限制不影响函数组件。
>
> 选择哪种语法主要是风格问题。传统函数在组件代码中很常见，箭头函数同样完全有效；项目内部保持一致即可。

## 最重要的组件命名规则

创建组件的规则并不多，但有一条必须遵守：React 组件名必须以**大写字母**开头。JSX 编译器通过首字母大小写判断我们要渲染的是原生 HTML 标签，还是自定义 React 组件。

例如：

```jsx
const heading = <h1>Hello!</h1>
const greeting = <FriendlyGreeting />
```

编译成 JavaScript 后：

```js
const heading = React.createElement('h1', null, 'Hello!');
const greeting = React.createElement(FriendlyGreeting, null);
```

**React 元素是对目标对象的描述。** 有时它描述 `<h1>`、`<p>` 这样的 DOM 节点；有时它描述一个组件实例。

传给 `React.createElement` 的第一个参数就是目标对象的“类型”。第一个元素传入字符串 `"h1"`，第二个元素传入函数 `FriendlyGreeting`，而不是字符串 `"FriendlyGreeting"`。

React 组件名通常使用 PascalCase。严格来说，只要首字母大写即可，但 `FriendlyGreeting` 比 `Friendlygreeting` 更符合社区约定，也更容易辨认单词边界。

> 为什么要依赖字母大小写？
>
> 乍看之下，React 似乎可以直接维护一份 HTML 标签清单，从而自动判断某个名称是原生标签还是组件。
>
> 假设不存在“大写字母”规则：
>
> ```jsx
> const element = <button />;
> ```
>
> 这究竟表示内置 `<button>` 元素，还是用户定义的 `button` 组件？组件库也经常提供自己的按钮组件。
>
> 也许可以规定“组件不能与 HTML 标签同名”，但 HTML 规范仍会增加新标签。如果未来新增 `<carousel>`，所有已经使用同名组件的应用都可能突然出错。
>
> 通过大小写区分则没有这种冲突，而且读代码时一眼就能判断元素属于原生 HTML 还是自定义组件。
