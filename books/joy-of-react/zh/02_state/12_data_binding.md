# 数据绑定

构建 Web 应用时，经常需要让某个状态值与表单控件保持同步。例如，“用户名”输入框应绑定到 `username` 状态变量。

这种关系通常称为**数据绑定**。多数前端框架都提供了把状态与表单控件连接起来的方式。

React 中的数据绑定通常由 `value` 与 `onChange` 共同完成：

- `value` 在 React 与普通 HTML 中的作用不同。

  - HTML 中的 `value` 设定初始值，之后用户仍可以编辑。
  - React 中持续传入 `value` 会把输入框锁定为指定值；如果没有更新逻辑，它表现为只读。
- 把 `value` 设为 `searchTerm`，可以保证输入框始终显示当前搜索词。
- 如果另一个按钮把 `searchTerm` 改成随机数，输入框也会随状态变化显示新值。
- 此时只完成了单向绑定：state 可以更新输入框，输入框却无法持久修改 state。
- 加入 `onChange` 后，用户输入时 DOM 会短暂得到新值；如果 state 没有同步更新，React 会立刻用传入的 `value` 恢复它。
- 在 `onChange` 中用输入框当前值调用 `setSearchTerm`，就能保存编辑。重新渲染后，输入框继续显示 state 中的新值。
- 只写 `onChange` 而不写 `value` 也会看似有效，但这仍是相反方向的单向绑定：

  - 输入框能更新 state，state 却不能反向控制输入框。随机数按钮修改 state 后，输入框不会显示新值。
  - 如果 state 初始值是 `"cats"`，没有 `value={searchTerm}` 时，输入框也不会显示它。

最终的双向同步示例如下：

```jsx
import React from 'react';

function SearchForm() {
  const [searchTerm, setSearchTerm] = React.useState('cats!');

  return (
    <>
      <form>
        <label htmlFor="search-input">
          Search:
        </label>
        <input
          type="text"
          id="search-input"
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
        />
      </form>

      <p>
        Search term: {searchTerm}
      </p>

      <button
        onClick={() => setSearchTerm(Math.random())}
      >
        Click me
      </button>
    </>
  );
}

export default SearchForm;
```

> 合成事件
>
> React 使用一套“合成事件”（SyntheticEvent）系统。事件处理函数收到的是 React 创建的包装对象，而不是原生 JavaScript 事件对象本身。
>
> 这样做有几个原因：
>
> - 统一不同浏览器之间原生事件的细微差异。
> - 提供一些改善开发体验的附加能力。
> - 旧版 React 还通过事件池改善性能；这套机制已在 React 17 移除。因此，资料中提到的“event pooling”或 `event.persist()` 已不再需要关注。
>
> 必须访问原生事件对象时，可以读取 `nativeEvent`：
>
> ```jsx
> <input
>   onChange={(event) => {
>     const realEvent = event.nativeEvent;
>
>     console.log(realEvent); // DOM InputEvent object
>   }}
> />
> ```
>
> 更多细节可参考 React 官方的[事件对象文档](https://react.dev/reference/react-dom/components/common#react-event-object)。

## 受控输入与非受控输入

给表单控件设置 `value`，就表示它是**受控输入**：React state 负责管理输入值。

不设置 `value` 时，它是**非受控输入**：浏览器 DOM 自己管理当前值，React 不负责同步。

这里有一条重要规则：**一个输入控件在整个生命周期中应始终保持受控或始终保持非受控。** React 不希望同一元素在两者之间切换。

下面是一个常见陷阱：

```jsx
import React from 'react';

function SignupForm() {
  // No default value:
  const [username, setUsername] = React.useState();

  return (
    <form>
      <label htmlFor="username">
        Select a username:
      </label>
      <input
        type="text"
        id="username"
        value={username}
        onChange={event => {
          setUsername(event.target.value);
        }}
      />
    </form>
  );
}

export default SignupForm;
```

在输入框中键入内容后，浏览器控制台会出现以这句话开头的警告：

**Warning:** A component is changing an uncontrolled input to be controlled.

看起来我们从首次渲染就写了 `value={username}`，为什么仍被视为非受控？

问题在于，`useState()` 没有初始值，因此最初的 `username` 是 `undefined`。简化后相当于：

```jsx
const username = undefined;

<input
  type="text"
  id="username"
  value={username}
  onChange={event => {
    setUsername(event.target.value);
  }}
/>
```

`value={undefined}` 等同于没有设置 `value`，所以 React 起初把它当作非受控输入。

用户开始键入后，`onChange` 把 `username` 从 `undefined` 更新为字符串。元素随即切换成受控输入，于是 React 发出警告。

解决办法是始终传入已定义的值，例如把 `username` 初始化为空字符串：

```jsx
// 🚫 Incorrect. `username` will flip from `undefined` to a string:
const [username, setUsername] = React.useState();

// ✅ Correct. `username` will always be a string:
const [username, setUsername] = React.useState('');
```

这样从首次渲染起，输入框就始终由 React state 控制。空字符串虽然属于 [falsy 值](../12_javascript_primer/12_truthy_and_falsy.md)，却仍然是已定义字符串，足以保持受控状态。

> React 19 Actions
>
> React 19 引入了另一种处理表单的方式：Actions。基本形式如下：
>
> ```jsx
> function ContactForm() {
>   const [error, submitAction, isPending] = React.useActionState(
>     async (previousState, formData) => {
>       const name = formData.get("name");
>       const msg = formData.get("message");
>
>       const error = await sendMessageToServer(name, msg);
>
>       if (error) {
>         return error;
>       }
>
>       return null;
>     },
>     null,
>   );
>
>   return (
>     <form action={submitAction}>
>       <input type="text" name="name" />
>       <textarea name="message" />
>       <button type="submit" disabled={isPending}>Update</button>
>       {error && <p>{error}</p>}
>     </form>
>   );
> }
> ```
>
> 这个例子使用非受控字段。提交时，浏览器会把具有 `name` 的成功控件收集为 `FormData` 并交给 Action；React 则通过 `useActionState` 跟踪 pending 状态，并保存 Action 返回的错误值。
>
> 如果界面只在提交时需要字段值，这种方式可以省去每个字段对应的 state 和 change handler。`useFormStatus`、`useOptimistic` 等相关 API 还能分别处理后代提交控件与乐观反馈。
>
> **但 Actions 不能替代所有受控输入。** 例如，前面的搜索表单需要在提交前实时显示用户输入：
>
> ![搜索表单下方实时显示搜索词“cats”](../../images/02_state_12_01_screenshot_of_the_first_exercise_showing_the_search_term_cats.png)
>
> Action 会在提交时取得完整表单数据。如果界面需要在提交前响应某个字段，就把该值保存到 state 并使用受控输入。受控和非受控字段可以并存，应根据应用何时需要字段值逐一选择。
