# Props Vs. 状态

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/05-props-vs-state

学习时 React,对于"道具"和"状态"的概念来说,是正常的,是有点混合的. 他们到底有什么区别? 何时使用道具,何时使用状态?

在这一教训中,我们的目标是澄清这一共同的混乱根源。

## 道具

“Props”简称为“财产”。 在微观层面,它们就像我们赋予的属性 HTML 元素,比如 `class` 或 `href`:

```html
<a
  class="nav-link"
  href="/category/stuff"
>
```

例如, `Button` 以下组件采用“变异”道具。 这种道具将在内部用来控制造型,比如: `class` 属性在 HTML.

道具允许我们自定义一个给定组件的行为,这样,完全相同的组件可以在不同的情景中做不同的事情.

**Props are the inputs to our components**,就像参数传递到函数。

## 状态

在上述例子中,我们的应用是完全静止的。 每次我们运行这个代码, 我们得到同样的结果。 在宇宙的热死之前,这是真实的

但如果我们想随时间而改变呢? '州即入.

让我们来调整一下我们的例子:

```html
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
          value={hasAgreed}
          onChange={() => setHasAgreed(!hasAgreed)}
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

我们有了新的状态 `hasAgreed`,我们需要利用这些数据来为“确认”按钮提供动力。 这揭示了道具的一个重要真相: **they're the tunnels that allow data to flow through our application.**

让我们来研究一下这个想法。

视频摘要

- React 状态用于跟踪随时间变化的数据。 在这种情况下,
  
  已经商定
  
  当用户切换复选框时,可以在真/假之间翻转。
- 默认情况下,状态只提供给
  
  当前
  
  组件。 我们
  
  按钮.js
  
  组件不包含
  
  已经商定
  
  状态变量。 国家不是全球性的。
- 道具允许我们将数据从一个组件输入另一个组件. 你可以把它看作是一个州际高速公路系统 我们的数据, 或者像一个隧道网络 数据可以流经。
- 我们可以通过道具传递静态值(字符串,数字,布尔值),
  
  或
  
  我们可以通过动态状态变量。 无所谓 React.

> 视频跳过 。

> 即将提出正确的道具名称
>
> 而不是编一个 `isEnabled` 道具,我本可以选择命名我的道具 `disabled`,像这样:
>
> ```js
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
> 事实上,这是我在现实世界中可能这样做的方式, 但我选择 `isEnabled` 在这个例子中,为了避免两件事的模糊性——我们的习惯道具和 HTML 属性 - 都命名 `disabled`.

> 不要禁用按钮
>
> 在此示例中,我使用 `disabled` 属性。 我从此了解到, *don’t* 想要禁用按钮, 因为它们不向用户提供任何反馈 。 为何无法点击按钮,
>
> 相反,按钮应该总是可以点击的,如果在表单准备提交之前点击,我们可以提供解释,让用户知道需要修正什么。 土著 HTML 验证已经这样工作了,我们可以使用同样的模式来处理更复杂的使用案例.
