# 响应事件获取数据

如果做过个人开发者作品集，你很可能实现过联系表单。它通常包含 `email` 和 `message` 两个受控输入框，并在提交时把内容发送给服务器。

先为表单的 `onSubmit` 绑定一个异步事件处理函数，并调用 `event.preventDefault()`，阻止浏览器执行提交表单时默认的页面跳转。

随后在处理函数中调用 `fetch`：使用测试接口，把 `method` 设为 `POST`，再通过 `JSON.stringify({ email, message })` 序列化请求体。不能直接把普通对象交给 `body`，否则它只会变成没有意义的字符串 `"[object Object]"`。收到响应后，使用 `await response.json()` 读取并验证服务器返回的数据。

网络请求能发出去还不够。用户还需要随时知道请求进行到了哪个阶段。

## 加载、成功与错误状态

提交网络请求时，界面至少要能表达三种状态：

- 加载中
- 成功
- 失败

可以先思考一下：每种状态应如何影响输入框、提交按钮和反馈信息？

一种清晰的实现方式如下：

- 创建 `status` state，并允许它取四个值：

  - `idle`
  - `loading`
  - `success`
  - `error`
- 用户提交表单后，立即把状态改为 `loading`。
- `fetch` 在服务器返回 404 或 500 等 HTTP 错误时仍会正常兑现 Promise，因此必须显式检查 `response.ok`。同时还要验证接口约定的响应结构；本例要求 `json.id` 是数字。
- `loading` 状态下，对界面做两项调整：

  1. 禁用输入框和按钮。这既能提示请求正在进行，也能避免重复提交。
  2. 把按钮文字从 “Submit” 改为 “Submitting…”。也可以用加载动画表达相同状态。
- 请求成功后，可以用成功信息替换整个表单，也可以在表单下方显示提示。如果继续保留表单，通常应清空已经发送的消息内容。
- 请求失败时，在表单下方显示错误信息。

表单验证还要同时考虑客户端和服务器：

- HTML 验证可以在发送请求前快速、无障碍地提醒用户修正输入。
- 服务器端验证始终是最终防线。客户端代码可以被修改，请求也可能来自其他程序，而且数据在两次检查之间仍可能失效。因此，服务器必须拒绝无效输入，并返回有用的错误响应。

如果想深入了解 HTML 表单验证，可以阅读 MDN 的 [Constraint Validation](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/Constraint_validation)；HTTP 错误处理则可以参考 [HTTP Status Codes](../12_javascript_primer/21_http_status_codes.md)。

## 完整实现

```jsx
import React from 'react';

// Change “/posts” to “/posts/0” to exercise the error state:
const ENDPOINT =
  'https://jsonplaceholder.typicode.com/posts';

function ContactForm() {
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');

  // idle | loading | success | error
  const [status, setStatus] = React.useState('idle');

  const id = React.useId();
  const emailId = `${id}-email`;
  const messageId = `${id}-message`;

  async function handleSubmit(event) {
    event.preventDefault();

    setStatus('loading');

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          message,
        }),
      });
      const json = await response.json();

      if (!response.ok || typeof json.id !== 'number') {
        setStatus('error');
        return;
      }

      setStatus('success');
      setMessage('');
    } catch (error) {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <label htmlFor={emailId}>Email</label>
        <input
          required={true}
          disabled={status === 'loading'}
          id={emailId}
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
          }}
        />
      </div>
      <div className="row">
        <label htmlFor={messageId}>Message</label>
        <textarea
          required={true}
          disabled={status === 'loading'}
          id={messageId}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
          }}
        />
      </div>
      <div className="button-row">
        <span className="button-spacer" />
        <button disabled={status === 'loading'}>
          {status === 'loading'
            ? 'Submitting…'
            : 'Submit'}
        </button>
      </div>
      {status === 'success' && <p>Message sent!</p>}
      {status === 'error' && (
        <p>Something went wrong!</p>
      )}
    </form>
  );
}

export default ContactForm;
```

这个示例使用 [JSONPlaceholder](https://jsonplaceholder.typicode.com/guide/) 测试接口。它会接受请求，但不会真正投递或持久化消息。生产表单应提交到由应用控制的接口；该接口需要按场景验证身份与请求数据、存储或投递消息，并返回约定清楚的响应结构。

> 捕获意外错误
>
> 完整实现同时处理了服务器返回的失败响应和执行期间抛出的异常。`response.ok` 用于识别 HTTP 失败；`try` / `catch` 则能捕获断网、JSON 无法解析等异常。
>
> 负责提交的处理函数可以单独整理为：
>
> ```jsx
> async function handleSubmit(event) {
>   event.preventDefault();
>
>   setStatus('loading');
>
>   try {
>     const response = await fetch(ENDPOINT, {
>       method: 'POST',
>       headers: {
>         'Content-Type': 'application/json',
>       },
>       body: JSON.stringify({
>         email,
>         message,
>       }),
>     });
>     const json = await response.json();
>
>     if (!response.ok || typeof json.id !== 'number') {
>       setStatus('error');
>       return;
>     }
>
>     setStatus('success');
>     setMessage('');
>   } catch (err) {
>     setStatus('error');
>   }
> }
> ```
