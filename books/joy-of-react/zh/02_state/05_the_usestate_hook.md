# 使用状态钩

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/03-use-state

让我们先看看一个常见的例子,一个最低限度的“反面”演示。

单击按钮,观看计数增加:

还有 *a lot* 继续前进,让我们打破它。

我们的目标是追踪用户点击按钮的次数. 每当我们有这样的“动态”值时,我们需要使用 React 状态。 状态用于随时间变化的值。

要创建状态变量,我们使用 `useState` 函数。 此函数仅取一个参数:初始值. 在这种情况下,这种价值被初始化为: `0`。选择这个值是因为当页面首次加载时,我们已经点击按钮0次。

`useState` 是一个 *hook*。钩子是一种特殊的功能类型,可以让我们"进入" React 内经. 我们以后会更多地了解钩子

那个 `useState` 钩子返回包含两个项目的数组 :

1. 状态变量的当前值 。 我们决定称它为
  
  计数
  
  .
2. 我们可以用来更新状态变量的函数 。 我们给它取了名字
  
  设置
  
  .

> 调整转让结构
>
> 如果你不熟悉阵列的分解 这个语法对你来说可能有点疯狂!
>
> 为了帮助你理解发生了什么, 同样的逻辑, 但用解结构的指派来表达:
>
> ```js
> const countArray = React.useState(0);
>
> const count = countArray[0];
> const setCount = countArray[1];
> ```
>
> 你可以多学点 [“Array Destructuring” lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/06-array-destructuring) 从 JavaScript 初标参考模块.

## 命名公约

当我们创建状态变量时,我们可以任意命名两个变量. 例如,这同样有效:

```js
const [hello, world] = React.useState(0);
```

尽管如此,按照惯例,遵循“x,setX”公约:

```js
const [user, setUser] = React.useState();
const [errorMessage, setErrorMessage] = React.useState();
const [flowerBouquet, setFlowerBouquet] = React.useState();
```

第一个被解结构的变量就是我们追踪的东西的名称. 第二个变量前缀名称 `set`,表示它是一个可以称为改变事物的功能. 这有时被称为“改进函数”,因为它确定了状态变量的新值。

> 进口钩子?
>
> 有点 React 教程以略微不同的方式写出这种代码 :
>
> ```js
> import React, { useState } from 'react';
>
> function App() {
>   const [num, setNum] = useState(0);
>
>   return (
>     <div>{num}</div>
>   );
> }
> ```
>
> 而不是写 `React.useState`我们输入 `useState` 函数在文件的顶端并自行使用, `useState`.
>
> **Here's the bottom line:** 这些方法完全一样, 任何一种都很好。
>
> 就我个人而言,我不想对进口大惊小怪。 这让我有点分心 我宁愿每次多写几个角色 但是,这是100%的个人喜好, 你可以管理这一点,无论你愿意。

## 初始价值

React 状态变量可以给出初始值 :

```js
const [count, setCount] = React.useState(1);
console.log(count); // 1
```

我们还可以提供 *function*. React 将在计算初始值的第一个渲染时调用此函数:

```js
const [count, setCount] = React.useState(() => {
  return 1 + 1;
});

console.log(count); // 2
```

这有时被称为 *initializer function*。如果我们需要进行昂贵的操作来计算初始值,它偶尔会有所帮助。 例如,从本地存储读取:

```js
const [count, setCount] = React.useState(() => {
  return window.localStorage.getItem('saved-count');
});
```

如果您对本地存储 API 不熟悉, 这是一种我们保存用户设备上的值的方法, 这样它即使在浏览器标签关闭后仍能持续, 并且可以在他们的下次访问时访问.

这里的好处是,我们只做一次昂贵的工作(从本地存储器读取),在初始渲染上,而不是在每一个渲染上做.

我们可以看到一个完整的例子 如何坚持 React 状态到本地存储 [later in the course](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.02-initial-effect-exercises#locally-persisted-state).

> 等一下... 什麽?
>
> 一些学生想知道,为什么这种"中等形式"会有所改变. 我们不是只计算一次吗?
>
> 这两种形式究竟有什么区别?
>
> ```js
> // Form 1:
> const [count, setCount] = React.useState(
>   window.localStorage.getItem('saved-count')
> );
>
> // Form 2:
> const [count, setCount] = React.useState(() => {
>   return window.localStorage.getItem('saved-count');
> });
> ```
>

>
> 我想这是其中的一个案例, 它可以帮助忘记这一切 React,并把它当作平庸的 JavaScript.
>
> 假设我们有这个功能:
>
> ```js
> function run() {
>   console.log('Hello');
> }
> ```
>
> 每当我叫 `run` 函数,我们会登录“你好”一词。 如果我打5次电话,我会得到5个"你好"在控制台。
>
> 现在,假设我们调整它:
>
> ```js
> function run() {
>   const sayHi = () => {
>     console.log('Hello');
>   };
> }
> ```
>
> 现在,当我叫 `run` 函数,没有记录到控制台。 那是因为 `console.log` 以内置函数包装, `sayHi`每次我们叫 `run` 函数,我们 *creating* 一个全新的 `sayHi` 功能,但我们从来没有 *calling* 这个
>
> 好吧,现在让我们看看 React 又代码 :
>
> ```js
> function Counter() {
>   const [count, setCount] = React.useState(
>     window.localStorage.getItem('saved-count')
>   );
> }
> ```
>
> 每当我们做出 `Counter` 组件,此函数将调用,内部的所有代码都将运行。 我们打个电话 `window.localStorage` 将值传递到 `React.useState`.
>
> 现在,让我们来考虑次要形式:
>
> ```js
> function Counter() {
>   const [count, setCount] = React.useState(() => {
>     return window.localStorage.getItem('saved-count');
>   });
> }
> ```
>
> 在这种情况下,我们 *creating a function*:
>
> ```js
> () => {
>   return window.localStorage.getItem('saved-count');
> }
> ```
>
> 这个 *function* 正在传递到 `React.useState()`.所以这取决于 React 以决定如何处理它。
>
> 在第一个方面, React 将调用此函数来计算初始值。 打开 *subsequent* 然而, React 忽略函数。 初始值已经计算过了,因此没有理由再次调用函数.
>
> ---
>
> 我知道这些事情很复杂, *especially* 如果你已经 超级舒适 JavaScript 幸好这不是你的东西 *need* 现在就明白 我怀疑它会为你点击 随着你获得更多的经验 工作功能在 JavaScript.
