# 状态 updater 函数

状态 setter 可以接收一个直接值，也可以接收一个 **updater 函数**。两种形式表达不同的数据关系。

## 直接设置新值

新状态已经确定、与旧状态无关时，直接传值：

```js
const [count, setCount] = React.useState(0);

// sets `count` to `100`
setCount(100);
```

## 根据待定状态计算

也可以传入函数。React 处理更新队列时调用它，并把返回值作为新状态：

```jsx
const [count, setCount] = React.useState(0);

// sets `count` to `100`:
setCount(() => {
  return 100;
});
```

真正有用之处在于 updater 会收到队列中的**待定状态**：

```jsx
const [count, setCount] = React.useState(0);

setCount((currentCount) => {
  return currentCount + 1;
});
```

如果同一事件排入多个 updater，React 会按顺序处理。第二个 updater 收到的是第一个 updater 的结果，而不是当前渲染快照中的旧值。因此，这种形式能正确组合批量更新。

## 在长期回调中避免旧快照

前一节的键盘订阅只在挂载时建立。监听器闭包中的 `isPlaying` 来自首次渲染，但 updater 不需要读取这个闭包：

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

Effect 不会因为 `isPlaying` 变化而重建监听器。每次键盘事件发生时，React 会在处理更新队列的那一刻，把前一步的待定状态传给 updater。这样，稳定监听器也能可靠执行切换。

## 选择哪种形式

下一状态由上一状态计算时，使用 updater：

```jsx
setCount((pendingCount) => pendingCount + 1);
```

典型场景包括递增计数、切换布尔值、在现有数组后追加项目，以及从异步回调或长期订阅中更新状态。

下一状态与旧值无关时，直接传值：

```jsx
setStatus('complete');
```

updater 必须是纯函数：只根据参数返回新状态，不要在其中修改对象、发送请求或执行其他副作用。开发环境 Strict Mode 可能调用 updater 两次来检查纯度，因此副作用会暴露出重复执行问题。

updater 只解决“根据待定状态计算下一状态”。它不会自动补齐 Effect 依赖，也不能修复 updater 之外读取的所有陈旧值。应根据真实数据依赖选择形式，而不是等到出现 bug 才尝试替换。
