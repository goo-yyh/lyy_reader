# 效果林特规则

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.03-effect-lint-rules

视频摘要

假设我们有以下代码:

```jsx
function App() {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    console.log(count);
  }, []);

  return (
    <>
      <p>The count is: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
}
```

如果我们尝试运行这个代码, 我们会得到一个提示 从 React告诉我们我们违反了ESLint规则: `react-hooks/exhaustive-deps`.

这是最常见的规则之一, 互联网上有很多人试图理解如何修复它。 不幸的是,最常见的解决办法之一是: *disable* 警告,而不加以修正,

```jsx
React.useEffect(() => {
  console.log(count);
  // eslint-disable-next-line
}, []);
```

这种神奇的咒语会让警告沉默,但并不能解决问题!

这个规则不是任意的,它在这里有很好的理由:如果我们不包括 `count` 依赖阵列中的状态变量,我们会在 *extremely* 情况很混乱

每次我们重新投降,通过打电话 `setCount`,我们拍一张新的快照,并创建一个新的 `count` 变量。 这就是说,有不同的"版本" `count` 变量,每个快照一个。

不包含 `count` 在依赖阵列中,这意味着我们的效果是“及时冻结的”; `console.log(count)` 效果中的代码只能访问 *first* `count` 变量,该变量等于 `0`.

当国家改变时,

```jsx
function App() {
  // This `count` is equal to 3:
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
  // This `count` is equal to 0:
    console.log(count);
  }, []);

  return (
    <>
      {/* this `count` is equal to 3: */}
      <p>The count is: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
}
```

我们的效果已经与其余的代码脱节,这意味着我们同时看到多个版本的状态. 这伤害了我的大脑。

为了修复它,我们需要添加 `count` 至依赖数组:

```jsx
React.useEffect(() => {
  console.log(count);
}, [count]);
```

这意味着,只要我们呼叫,效果就会重新运行 `setCount`,随着状态的变化保持同步。

> 视频跳过 。

以下是影片中的沙盒+内存可视化:

设置计数状态

计算机内存

状态

计数: 0

抓图 # 1

> 工作吗?
>
> 在罕见的情况下,我们需要 获取最新鲜的“版本” 状态变量 在一个效应,但我们 *don't* 当变量发生变化时, 想要重新运行效果 。
>
> 以后我们再讨论这个模块时,我们再看看如何解决这种情况 [stale values](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.08-stale-values).
