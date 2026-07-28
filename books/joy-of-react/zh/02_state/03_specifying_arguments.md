# 为事件处理函数指定参数

如果事件处理函数还需要参数，应该怎样传递？

假设函数名是 `setTheme`，用于把用户主题切换为亮色或暗色。正常调用时需要提供目标主题：

```js
// Switch to light mode:
setTheme('light');

// Switch to dark mode:
setTheme('dark');
```

但事件 prop 需要的是函数引用。直接传 `setTheme` 无法同时指定 `'dark'`：

```jsx
// 🚫 Invalid: calls the function without 'dark'
<button onClick={setTheme}>
  Toggle theme
</button>
```

如果为了传参而写成函数调用，它又会在渲染时立即执行：

```jsx
// 🚫 Invalid: calls the function right away
<button onClick={setTheme('dark')}>
  Toggle theme
</button>
```

解决办法是使用**包装函数**：

```jsx
// ✅ Valid:
<button onClick={() => setTheme('dark')}>
  Toggle theme
</button>
```

这里创建了一个新的匿名箭头函数 `() => setTheme('dark')`，并把这个函数交给 React。用户点击按钮时，React 调用包装函数，包装函数再执行内部的 `setTheme('dark')`。

如果还不熟悉箭头函数，可以参考[“箭头函数”](../12_javascript_primer/05_arrow_functions.md)入门章节。这个模式在 React 中非常常见，经过几次练习就会形成直觉。

> 匿名函数会影响性能吗？
>
> 有一种常见说法认为，在 JSX 中创建匿名函数会显著损害性能。对绝大多数应用而言，这种担忧没有必要。
>
> - 创建匿名函数与命名函数之间没有可测量的普遍性能差异；箭头函数与传统函数也是如此。
> - 创建新函数的成本非常低，即使低端设备也能在极短时间内创建大量函数。
> - React 的事件委托系统已经提供了多项事件处理优化。
>
> 函数引用在少数记忆化场景中确实可能影响组件优化，但 React 为此提供了 `useCallback`。后面的 Hook 模块会介绍它。

> 可以使用 `.bind` 吗？
>
> 另一种方案是调用函数的 `bind` 方法：
>
> ```jsx
> // ✅ Valid:
> <button onClick={setTheme.bind(null, 'dark')}>
>   Toggle theme
> </button>
> ```
>
> 这种写法可以正常工作，但在现代 React 代码中不如匿名包装函数常见，也没有明显优势。一般优先使用 `() => setTheme('dark')`。
