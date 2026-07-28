# 州警回电

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.08.B-state-setter-callback

在上一课中,我们学到了一种新的设定方法 React 状态。 这是一个重要的概念,我们将在前面的课和模块中使用, 所以我想更深入地加以阐述。

目前为止,我们一直在更新状态,称状态发展功能具有新的价值:

```js
const [count, setCount] = React.useState(0);

// sets `count` to `100`
setCount(100);
```

有一个 *alternative syntax* 用于状态更新。 如果我们愿意,我们可以通过一个 *callback*,以及 React 将为我们援引这一职能:

```jsx
const [count, setCount] = React.useState(0);

// sets `count` to `100`:
setCount(() => {
  return 100;
});
```

无论我们从这个函数中返回什么,都成为国家的新价值,好像我们直接传递了这个价值.

这是有用的,因为 **React provides the current value:**

```jsx
const [count, setCount] = React.useState(0);

setCount((currentCount) => {
  return currentCount + 1;
});
```

在大多数情况下,这是不必要的,因为我们已经可以进入 `count` 变量。 但是,当与效果合作时,我们有可能失去进入 *freshest version* 状态变量。

在先前的课中,我们看到了一个例子,说明这个替代语法可以如何有用:

```jsx
const [isPlaying, setIsPlaying] = React.useState(false);

React.useEffect(() => {
  function handleKeyDown(event) {
    if (event.code === 'Space') {
      // Grab the *current value* of `isPlaying` from React:
      setIsPlaying((currentIsPlaying) => {
        return !currentIsPlaying;
      });
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };

  // No dependency on `isPlaying`!
}, []);
```

这个效果只在第一个渲染后运行,因为我们指定了一个空的依赖数组. 这意味着,在这个效果中, `isPlaying` 永远等于 `false`.

每张图都是及时的 我们正在创造一个常数, `isPlaying`,并初始化为 `false`。潜在的状态变量可能会发生变化,但这一变化将只反映在 *future* 示意图. 而由于我们的效果没有任何依赖性,当发生这种情况时,效果不会重新运行.

所以,而不是试图读 `isPlaying` 我们在第一次渲染时创造的恒定, React 调用函数,以及 React 为我们引用该函数,通过状态变量的当前值。

**I recognize that this is confusing as heck 😅.** 这是最狡猾的概念之一 React百分百没问题,如果你觉得不合理的话 我保证会开始点击 当你得到更多的练习 React.

### 何时使用回调语法

大多数时候,我们不需要使用回调语法. 我认为,这一语法的主要用法是避免我们在上一课中看到的“陈旧价值”问题。

定点值不是 *strictly* (单位:千美元) `useEffect` 我们也可以在使用 `useMemo` 和 `useCallback`,在本模块的后面讨论,在进行同步工作(例如获取数据)时,在下一个模块中讨论。

偶尔也可以更方便地使用回调语法. 例如,如果我们将状态制定器的函数作为道具传递给一个子元件,我们可以使用回调语法来修改当前值,而不必也通过道具传递该值.

> 为什么不呢 *always* 使用回调语法?
>
> 你可能想知道: 有没有理由 *not* 要使用回调语法吗? 为什么不用在 *every* 情况?
>
> 例如:
>
> ```jsx
> function Counter() {
>   const [count, setCount] = React.useState(0);
>
>   return (
>     <button
>       onClick={() => {
>         setCount((currentCount) => currentCount + 1);
>       }}
>     >
>       {count}
>     </button>
>   );
> }
> ```
>
> 这是典型的“反”应用。 没有效果,没有同步代码.  state州无道长史. 但备选的"召回"语法仍然有效.
>
> **Even though it works, I don't suggest doing this.** 至少,不是现在。
>
> 为了 *truly* 变得自在 React,我们需要建立一个直觉 如何效果和制造连接, 和召回语法 可以是一点点的拐杖。 如果我们总是使用回调语法,那要花更长的时间来建立这种直觉!
>
> 不幸的是,回调语法不是银弹. 即使你一直使用它, 你仍然会偶尔遇到 扭曲的价值观引起问题的情况。 所以,重要的是要建立这种直觉, 这样你就可以处理这些情况 当他们出现!
>
> **Here's what I suggest:** 默认情况下使用默认的不召回形式。 遇到bug时,可以尝试回调语法,看是否有帮助. 如果是这样 *does*花点时间看看能不能理解 *why*练习越多,它就越快变得有意义。
