# Prop 与 State

学习 React 时，把 “prop” 和 “state” 两个概念混在一起很常见。它们究竟有什么区别？什么时候该使用 prop，什么时候又该使用 state？

本课将厘清这个常见的疑惑。

## Prop

“Props” 是 “properties” 的缩写。从最基本的层面看，它们有些像 HTML 元素上的 `class`、`href` 等属性：

```html
<a
  class="nav-link"
  href="/category/stuff"
>
```

例如，下面的 `Button` 组件接收一个 `variant` prop，并在内部用它控制样式，其作用类似于 HTML 中的 `class` 属性。

Prop 让我们能够定制组件的行为，使同一个组件在不同场景中完成不同任务。

**Prop 是组件的输入**，就像调用函数时传入的参数。

## State

上面的应用完全是静态的。无论运行多少次，结果始终相同，直到宇宙热寂也不会改变。

如果希望内容随时间发生变化，就需要使用 state。

下面稍微调整一下示例：

```jsx
import React from 'react';

import Button from './Button';

function App() {
  const [hasAgreed, setHasAgreed] = React.useState(false);

  return (
    <div className="box">
      <p>
        Are you sure you want to continue?
      </p>
      <label htmlFor="confirm-checkbox">
        <span className="required">*</span>
        <input
          id="confirm-checkbox"
          type="checkbox"
          checked={hasAgreed}
          onChange={(event) => {
            setHasAgreed(event.currentTarget.checked);
          }}
        />
        <span>
          I agree with <a href="/terms">the terms</a>.
        </span>
      </label>
      <div className="actions">
        <Button
          variant="secondary"
          isEnabled={true}
        >
          Cancel
        </Button>
        <Button
          variant="primary"
          isEnabled={hasAgreed}
        >
          Confirm
        </Button>
      </div>
    </div>
  );
}

export default App;
```

这里新增了 `hasAgreed` 状态，并用它控制 “Confirm” 按钮。这揭示了 prop 的一个重要作用：**prop 是让数据在应用中流动的通道。**

具体来说：

- React state 用于跟踪随时间变化的数据。在这个例子中，用户切换复选框时，`hasAgreed` 可以在 `true` 和 `false` 之间切换。
- 默认情况下，state 只对声明它的**当前组件**可用。`Button.js` 组件无法直接访问 `hasAgreed` 状态变量；state 并不是全局数据。
- Prop 可以把数据从一个组件传递到另一个组件。可以把它想象成数据的高速公路系统，或是一组供数据流动的隧道。
- 既可以通过 prop 传递字符串、数字、布尔值等静态数据，也可以传递动态的 state 变量。对 React 而言，两者没有区别。

> 如何选择合适的 prop 名称
>
> 除了自定义 `isEnabled` prop，也可以把它命名为 `disabled`：
>
> ```jsx
> function Button({ variant, disabled, children }) {
>   return (
>     <button
>       className={`${styles.wrapper} ${styles[variant]}`}
>       disabled={disabled}
>     >
>       {children}
>     </button>
>   );
> }
> ```
>
> 在真实项目中，作者很可能会使用这种写法。本例之所以选择 `isEnabled`，是为了避免自定义 prop 与 HTML 属性都叫作 `disabled`，给初学者造成歧义。

> 不要禁用按钮
>
> 这个示例使用 `disabled` 属性禁用了按钮。不过，作者后来了解到，通常**不应**禁用按钮，因为禁用状态不会向用户解释问题。用户未必清楚为什么按钮无法点击，这可能造成非常令人沮丧的体验。
>
> 更合适的做法是让按钮始终可以点击。如果用户在表单尚未满足提交条件时点击按钮，就显示说明，告诉他们需要修正什么。原生 HTML 验证已经采用这种模式，更复杂的场景也可以沿用相同思路。
