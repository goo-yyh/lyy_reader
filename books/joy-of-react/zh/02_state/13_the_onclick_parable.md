# 闪闪发光

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/04.02-on-click-parable

我见过很多错误 React 开发者制作。 这个教训是一个警告性的故事。

假设我们造了一个搜索表:

在这个例子中, `runSearch` 是当用户点击/调用“Search!”按钮时,我们要调用的功能。 在模块3中,我们将学习如何提出网络请求,但目前,它是一个支点?

**Here's the question:** 我该如何使用这个功能?

许多开发者通过添加一个 `onClick` 处理器到提交按钮 :

```jsx
<button onClick={() => runSearch(searchTerm)}>
  Search!
</button>
```

**There are a number of problems with this approach.** 例如,如果用户在文本输入中输入后按下"Enter"来尝试搜索呢?

这个... 我想我们可以用 `onKeyDown` 事件听众?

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

我们要走一条坏路 我们正在重新执行浏览器已经知道怎么做的东西!

## 使用窗体

为了解决这个问题,我们应同许多其他人一道,将形式控制包成 `<form>` 标记。

然后,不听点击和键, 我们可以听 *form submit event*.

看,代码有多简单:

```html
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
      <button>
        Search!
      </button>
    </form>
  );
}

export default SearchForm;
```

格式提交事件会在用户点击按钮时自动调用,或者在输入或按钮聚焦时按下"Enter". 当事件发生时,我们将进行搜索。

而不是试图重新创建 一堆标准网络平台的东西,我们应该 *use the platform* 让它解决我们的问题!

通过使用表格提交事件,我们可以使用 *client-side validation*:

```jsx
<input
  type="password"
  required={true}
  minLength={8}
/>
```

更多地了解验证属性,例如 `required`, `minLength`,以及 `pattern` [on MDN](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation).

## 默认形式行为

好吧,这样吧 *is* 一个小怪胎与使用 `onSubmit`。我们需要防止默认提交行为:

```jsx
<form
  className="search-form"
  onSubmit={event => {
    event.preventDefault();
    runSearch(searchTerm);
  }}
>
```

为了理解为什么有必要这样做,我们需要穿越时间,回到一个没有客户方要求的时代。 在此之前 `fetch`,在 `XMLHttpRequest`,在JSON之前。 。 。

如果您想要向服务器提出请求, 就像在获取搜索结果时, 您不能只请求数据 。 你需要一个全新的 HTML 文档。 基本上,用户将被重定向到一个新的URL,然后服务器将一个模板制成 HTML 文档,使用随请求发送的数据。

**Forms still operate this way by default.** 当您提交表单时,浏览器将尝试将用户发送到指定的 URL `action` 属性 :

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

如果我们省略 `action` 属性,浏览器将使用 *current* URL,有效重新装入页面.

在现代社会中 React 应用,这通常不是我们希望的。 我们不想重新装入整个页面, 我们想要获取一些数据, 并重新将一些组件 与这些数据。 这产生了更快,更平滑的用户体验.

这就是为什么我们需要包括 `event.preventDefault()`。它阻止浏览器执行整页重装。
