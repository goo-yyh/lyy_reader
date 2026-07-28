# `onClick` 的警示故事

React 开发中有一个很常见的错误：把表单提交逻辑只绑定在按钮点击上。

假设正在构建搜索表单，`runSearch` 是用户点击或轻点“Search!”按钮后要调用的函数。网络请求会在后续模块介绍，这里先把它视作占位函数。

很多人会本能地给提交按钮添加 `onClick`：

```jsx
<button onClick={() => runSearch(searchTerm)}>
  Search!
</button>
```

这种方式存在多个问题。例如，用户在输入框中键入后按 Enter，搜索是否会执行？

也许可以再添加一个 `onKeyDown`：

```jsx
<input
  type="text"
  value={searchTerm}
  onChange={event => {
    setSearchTerm(event.target.value);
  }}
  onKeyDown={event => {
    if (event.key === 'Enter') {
      runSearch(searchTerm);
    }
  }}
/>
```

但这样是在重新实现浏览器本来就已经支持的表单行为。

## 使用 `<form>`

正确做法是把控件放进 `<form>`，不再分别监听鼠标和键盘，而是监听**表单提交事件**。

代码会简单很多：

```jsx
import React from 'react';

function SearchForm({ runSearch }) {
  const [searchTerm, setSearchTerm] = React.useState('');

  return (
    <form
      className="search-form"
      onSubmit={event => {
        event.preventDefault();
        runSearch(searchTerm);
      }}
    >
      <input
        type="text"
        value={searchTerm}
        onChange={event => {
          setSearchTerm(event.target.value);
        }}
      />
      <button type="submit">
        Search!
      </button>
    </form>
  );
}

export default SearchForm;
```

用户激活提交按钮，以及在符合隐式提交规则的单行输入框中按 Enter，都会到达表单的 `onSubmit`。显式写出 `type="submit"` 也能避免周围标记重构后按钮职责变得含糊。

与其重新实现标准 Web 平台行为，不如利用平台已经提供的语义和交互。

使用表单提交事件后，还能直接使用浏览器的**客户端校验**：

```jsx
<input
  type="password"
  required={true}
  minLength={8}
/>
```

可以在 [MDN](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation) 了解 `required`、`minLength`、`pattern` 等校验属性。

## 表单的默认行为

使用 `onSubmit` 时，还需要阻止浏览器的默认提交行为：

```jsx
<form
  className="search-form"
  onSubmit={event => {
    event.preventDefault();
    runSearch(searchTerm);
  }}
>
```

要理解原因，需要回到客户端请求尚未普及的年代。在 `fetch`、`XMLHttpRequest` 和 JSON 出现之前，浏览器无法只向服务器请求一小段数据。提交表单通常会导航到新 URL，由服务器根据表单数据渲染并返回一整份新 HTML。

**表单至今仍保留这种默认行为。** 提交时，浏览器会导航到 `action` 指定的 URL：

```html
<!--
  Submitting this form will redirect the user to the
  /search page, sending along the data collected from
  the form fields.
-->
<form
  method="POST"
  action="/search"
>
```

如果省略 `action`，浏览器会使用当前 URL，效果通常是重新加载当前页面。

现代 React 应用往往不希望整页刷新，而是只获取所需数据，并用它重新渲染相关组件。这样响应更快，交互也更连贯。

`event.preventDefault()` 会阻止浏览器执行默认导航，让应用可以自行处理搜索请求与界面更新。
