# 基本语法

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03.02-basic-syntax

好了,够了高层次的想法。 让我们看看一些代码!

内 React,组件的定义为: JavaScript 函数。 也可以使用 `class` 关键词,尽管这被认为是 遗产的替代方案 在现代不推荐 React 应用。

通常情况下, React 组件返回一个或多个 React 元素。

本部分, `FriendlyGreeting`创建 React 元素描述一段,带有一些内置样式。 简而言之,我们在这里使用内线风格;我们将更多地谈论 React富饶的生态系统 [in an upcoming lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/09-styling).

我们以同样的方式 使一个组成部分 HTML 标记。 而不是制作 `<div>` 或一个 `<h1>`,我们制造一个 `<FriendlyGreeting>`.

> 箭头函数对传统函数
>
> 现代 JavaScript 支持两种不同的语法用于书写函数. 除了传统方式外, `function` 关键字,也可以使用“arrow 函数”。 如果你不熟悉箭头功能 请检查 JavaScript 入门课 [“Arrow Functions” 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/04-arrow-functions).
>
> 定义时应该使用哪种功能 React 组件? 简短的回答:无所谓. 他们的工作方式完全一样。
>

>
> 反之,这是我们的 React 使用箭头函数写入组件 :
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
> 在箭头函数方面有一些功能限制,比如没有自己的功能 *this* 价值,而不是对构建者友好。 但当它涉及到 React 这些限制都无关紧要。 箭头功能与传统功能一样有效.
>
> 我个人更喜欢用传统功能 React 组件,似乎更常见。 但老实说这没什么区别

## 大块块规则

在创建组件时没有一吨规则,但有一个铁板: React 组件需要从 *Capital Letter*。这就是如何 JSX 编译器可以分辨我们是否在尝试内置 HTML 标签或自定义 React 组件。

比如说,这里有两个 JSX 要素:

```jsx
const heading = <h1>Hello!</h1>
const greeting = <FriendlyGreeting />
```

......这里是这些相同的元素,被编译成 JavaScript:

```js
const heading = React.createElement('h1', null, 'Hello!');
const greeting = React.createElement(FriendlyGreeting, null);
```

**A React element is a description of a thing we want to create.** 在某些情况下,我们希望建立一个 DOM 节点,像一个 `<h1>` 或一个 `<p>`。在其他情况下,我们希望创建一个 *component instance*.

我们传递的第一个论点 `React.createElement` 是我们要创造的东西的“类型”。 对于第一个元素,它是一个字符串(`"h1"`). 对于第二个元素,这是一个 *function!* 这是 `FriendlyGreeting`,而不是 `"FriendlyGreeting"`.

公约是用PascalCase? 向所有人开放 React 组件名称,虽然技术上它只是第一个真正重要的字母. 我们 *could* 说吧 `Friendlygreeting`但更传统的是 `Friendly**G**reeting`.

> 为什么它是基于字符外壳?
>
> 乍一看,整个规则 感觉有点不必要的。 当然 React 能分辨出我们是否在试图 HTML 标记还是组件? 只有这么多的内置 HTML 标记,对不对?
>
> 可悲的是,事情没有看起来那么简单...
>

>
> 让我们假装"资本信"规则不存在,我们有以下 JSX 片断 :
>
> ```jsx
> const element = <button />;
> ```
>
> 如果此编译为内置 `<button>` HTML 标签? 或者,用户是否创建了 *component* 调用 `button`许多组件库毕竟有一个“按钮”组件!
>
> 好吧,也许我们可以有一个新的规则: **Components can't share names with HTML tags.** React 会有一个大列表 所有内置 HTML 标记,并被视为“保留词”。
>
> 这听起来不错,除了 事实,偶尔,我们得到一个新的 HTML 标记! 名单 HTML 标记不是用石头设置的。 想想有多少个 React 如果 W3C 的应用会中断吗 ? 决定明年创建新的 `<carousel>` 标记!
>
> 归根结底,我觉得利用人物案很有道理 它让我们可以快速识别某个特定元素是否内置 HTML 标签或自定义组件。 我当然没有更好的主意了!
