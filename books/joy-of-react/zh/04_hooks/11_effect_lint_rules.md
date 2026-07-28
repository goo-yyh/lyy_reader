# Effect 的 lint 规则

看下面的组件：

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

`react-hooks/exhaustive-deps` 会警告依赖数组遗漏了 `count`。这个警告不是格式偏好，而是在指出同步逻辑与组件数据可能失去联系。

## 不要先关闭警告

下面的注释可以让 ESLint 沉默，却没有改变 Effect 的行为：

```jsx
React.useEffect(() => {
  console.log(count);
  // eslint-disable-next-line
}, []);
```

空依赖数组让 React 保留首次渲染创建的 Effect。这个函数通过闭包捕获了首次渲染中的 `count`，其值为 `0`。后续渲染会创建新的 `count` 绑定，但原来的 Effect 不会自动改为读取新闭包。

因此，界面可能已经显示 `3`，旧 Effect 看到的仍是 `0`：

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

这就是陈旧闭包：不是状态本身退回旧值，而是长期存在的回调仍引用创建它的那次渲染快照。

## 让依赖描述真实数据流

把 `count` 加入依赖数组：

```jsx
React.useEffect(() => {
  console.log(count);
}, [count]);
```

首次提交后，Effect 会记录初始值。之后，只有当一次已提交渲染中的 `count` 与上次相比发生变化时，React 才重新运行它。调用 `setCount` 但传入相同值、或一次批处理中最终值没有变化，并不等同于依赖变化。

`exhaustive-deps` 会检查 Effect 中读取的响应式值，包括 props、state，以及在组件内声明的变量和函数。通常应通过以下方式修复警告：

1. 补齐缺少的依赖。
2. 如果加入依赖导致不必要的循环，重新检查 Effect 是否本来就不需要，或把对象、函数的创建移到合适位置。
3. 如果代码响应的是具体用户动作，把它移入事件处理函数。
4. 如果只需要根据旧状态计算新状态，使用状态 updater，避免为了读取旧快照而增加依赖。

不要把“我只想运行一次”当成删除依赖的理由。空数组表达的是同步逻辑不读取任何会随渲染变化的响应式值，而不是强制忽略这些值。

每次 `setCount` 产生新渲染时，都会出现新的 `count` 绑定。把这些绑定想成连续快照，有助于理解为什么长期订阅中的回调会保留旧值。

> 需要最新值，却不想重建订阅怎么办？
>
> 有时 Effect 需要建立一个长期订阅，而订阅回调只想根据当前状态更新下一状态。此时可以使用 setter 的函数形式；另一些只读取最新值而不响应其变化的场景，则需要其他专门模式。
>
> [陈旧值章节](../04_hooks/16_stale_values.md)会结合键盘订阅展示具体方案。
