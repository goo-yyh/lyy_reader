# 使用 Callback 钩

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.04-use-callback

好吧,这样就差不多了 `useMemo`...怎么样 `useCallback`?

**Here's the short version:** 它解决了与下述问题相同的“保留提及”问题: `useMemo`,但是为了 *functions* 而不是数组/对象。

与数组和对象类似,函数通过 *reference*,不通过 *value*:

```js
const functionOne = function(){ return 5; };
const functionTwo = function(){ return 5; };

console.log(functionOne === functionTwo); // false
```

这意味着如果我们在组件中定义一个函数, 它会在每一个渲染物上重新生成, 每次产生一个相同但独特的函数。

举个例子:

这个沙盒描绘了一个典型的柜台应用程序,但有一个特殊的“Mega Boost”按钮。 这个按钮将计数增加大量,以防你匆忙,不想点击标准按钮多次.

那个 `MegaBoost` 组件是一个纯组件,因为 `React.memo` (你会发现它环绕 默认导出内部) `MegaBoost.js`). 这个部件没有收到 `count` 作为道具, **but it re-renders whenever `count` changes!**

这里的问题是,我们正在创造一个全新的功能 在每个渲染。 如果我们做3次,我们会创造3次 `handleMegaBoost` 函数,通过 `React.memo` 部队场。

和我们看到的一样 `boxes` 数组在上一课中, 而不是双倍 *array* 我们有一个双胞胎 *function* 作为道具传承。

用我们学到的东西 `useMemo`我们可以像这样解决问题:

```js
const handleMegaBoost = React.useMemo(() => {
  return function() {
    setCount((currentValue) => currentValue + 1234);
  }
}, []);
```

我们不返回一个阵列,而是返回一个 *function*中,此函数将存储在 `handleMegaBoost` 变量。

这有效... 但有更常规的方法可以做到这一点:

```js
const handleMegaBoost = React.useCallback(() => {
  setCount((currentValue) => currentValue + 1234);
}, []);
```

`useCallback` 目标与 `useMemo`,但它是专门为功能而建造的. 我们直接把它交给一个函数, 它会记住这个函数, 将它连接在一起。

换句话说,这两个表达式具有同样的效果:

```js
// This:
React.useCallback(function helloWorld(){}, []);

// ...Is functionally equivalent to this:
React.useMemo(() => function helloWorld(){}, []);
```

其实, `useCallback` 是合成糖吗? 它的存在纯粹是为了在试图回忆回调功能时,让我们的生活变得更美好一些.

> 州级召回
>
> 在这个例子中,我们正在使用 *alternative syntax* 用于更新状态变量。 如果你想重新研究一下这个语法,看看 [“State-Setter Callback” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.08.B-state-setter-callback).
>
> **Why are we using it here?** 那么,让我们考虑一下 如果我们使用标准语法,会发生什么:
>
> ```jsx
> const handleMegaBoost = React.useCallback(() => {
>   setCount(count + 1234);
>
>   // ⚠️ ESLint warning ⚠️
>   // `count` is missing from the dependency array:
> }, []);
> ```
>
> 我们试图进入 `count`但我们没有把它列为依赖 就像我们看到的效果, 这意味着 `count` 将逐渐沉闷; `count` 此函数内的变量将永远等于 `0`无论真实发生什么 `count` 数值。 这有效打破了这个按钮 。
>
> 我们可以通过添加来解决这个问题 `count` 至依赖数组:
>
> ```jsx
> const handleMegaBoost = React.useCallback(() => {
>   setCount(count + 1234);
> }, [count]);
> ```
>
> 这有效,但也意味着 `handleMegaBoost` 每当 `count` 变化。 这意味着我们 `MegaBoost` 组件将随时重新投递 `count` 正在更新,这正是我们想要避免的。
>
> 替代语法允许我们访问最新鲜的 `count` 状态 *without* 任何时候生成新函数 `count` 变化。 我们可以吃我们的蛋糕。

## 这东西太难了!

学习时 React许多开发者挣扎着要适应 `useMemo` 和 `useCallback`很难!

好消息是,你应该知道 **you can build complex, production-ready apps without using either of these hooks!**

这些钩子是供高级开发者优化其应用的,但 React 已经相当快的出柜, 和人们使用的设备 继续越来越快。

如果你一直在努力学习这些“记忆化”课程中的想法,我鼓励你把它们搁置一边,继续学习。 你可以在几个月后回来, 当你更舒服的时候 React.

换句话说,这些课程不应该是"堵塞". 现在可以走了!
