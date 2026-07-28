# 事件获取

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/07.01-fetching-on-event

如果你曾为自己打造过开发商投资组合,那么你是否已经实施了 *contact form.* 这些表格遍布互联网。

让我们看看如何执行一个:

视频摘要

- 此视频显示联系表执行. 它包括两个有控制的电子邮件和信件输入,但在提交表格方面还没有被窃听。
- 策略是将一个职能传递给
  
  提交
  
  属性在表单上,它将停止默认行为
  
  事件。 防范
  
  我们将使用
  
  获取
  
  来管理提交书
- 为了提交请求,我们会打电话
  
  获取
  
  并使用所提供的终点。 因为
  
  获取
  
  {\fn黑体\fs22\bord1\shad0\3aHBE\4aH00\fscx67\fscy66\2cHFFFFFF\3cH808080}以承诺为主 {\fn黑体\fs22\bord1\shad0\3aHBE\4aH00\fscx67\fscy66\2cHFFFFFF\3cH808080}我们会让它成为一种主动功能
  
  等待时
  
  回应
- 我们想提供两种选择:
  
  - 改变
    
    方法
    
    改为:
    
    职位
    
    因为这是终点所期望的
  - 提供数据、电子邮件和信件
- 我们需要用
  
  JSON.stringify ().
  
  ,因为不可能通过网络发送对象. 如果我们不这样做,浏览器会尝试 串它给我们,它会发送字符串
  
  "[物体]"
  
  .
- 我们会从JSON的回复中得出
  
  等待回复。 json ()
  
  ,这是需要的,因为并非所有的响应都立即包括整体(例如如果是流式响应).
- 我们认为,答复是成功的,反映了我们提交核查的数据。
- 这是处理基于事件的网络请求的基本策略,但在UX方面仍有许多工作要做! 我们下面谈

> 视频跳过 。

在这个视频中,我们看到如何使用 `fetch`。我们看到如何发送 POST 请求,如何字符串化身体,以及如何验证我们从服务器收到正确答复。

但实际上,这项执行工作尚未完成。 我们需要 *update the UI* 这样用户就能随时知道发生了什么!

以上影片的沙盒如下:

## 装入、 成功和错误状态

在提交网络请求时,我们希望更新UI以显示三种不同的状态:

- 正在装入
- 成绩
- 错误

在下面的视频中,我将展示我如何实施这些状态,并相应地更新UI,但我鼓励你 **give it a shot yourself,** 使用上面的游乐场。 随便你怎样设计 以你认为最合理的方式更新UI

我是这样处理的:

视频摘要

- 我创造了一个
  
  状态
  
  4个可能值的状态变量 :
  
  - 闲置
  - 装入
  - 成绩
  - 错误
- 递交表格后,我立即将状态更改为
  
  装入
- 我们如何确定请求是否成功? 虽然可以使用状态代码,但这可能不可靠,因此我们将检查JSON输出. 若为
  
  Json.ok.
  
  是真的,我们会改变状态
  
  成绩
  
  。否则,这将是
  
  错误
  
  .
- 当状态是
  
  装入
  
  我会用两种方式改变UI:
  
  1. 所有输入和按钮将被禁用 。 这是一个视觉提示 事情正在发生, 同时停止意外的多提交。
  2. 我会把按钮文字从"投降"改为"投降...". 旋转器也行
- 当状态是
  
  成绩
  
  我们有几个选择 我们可以用一个成功的信息来取代表格,或者在表格下方显示一个小音符. 如果我们选择继续显示表格,我们想重置消息.
- 对于
  
  错误
  
  状态,我们会在表格下方显示一个通用错误信息。
  
  - 可能会有错误 但我更愿意依靠 HTML 审定。 我们得到很多免费的!
  - 服务器侧验证仍然很重要,因为狡猾的用户可以禁用客户端验证,但如果有人明确禁用方便用户的验证,我认为没有理由从服务器提供高质量的验证.

> 视频跳过 。

在以上视频中,我们触及 HTML 审定。 你可以学到更多 MDN: [“Constraint Validation”](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/Constraint_validation).

我们还触及了HTTP状态代码. 你可以多学点 [“HTTP Status Codes” primer lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/18-http-status-codes).

这是最后的沙盒 从视频:

```html
import React from 'react';

// Remove the “?simulatedError=true” to
// stop receiving errors:
const ENDPOINT =
  'https://jor-test-api.vercel.app/api/contact?simulatedError=true';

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

    const response = await fetch(ENDPOINT, {
      method: 'POST',
      body: JSON.stringify({
        email,
        message,
      }),
    });
    const json = await response.json();

    if (json.ok) {
      setStatus('success');
      setMessage('');
    } else {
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

> 发现出乎意料的错误
>
> 在以上例子中,我们通过检查JSON响应值来处理预期错误,但我们没有处理. *unexpected* 错误。 例如,如果服务器已经下架,整个事情都会抛出一个例外.
>
> 为了防止这个案子,我们也应该把请求包裹在 `try` / `catch`:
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
>       body: JSON.stringify({
>         email,
>         message,
>       }),
>     });
>     const json = await response.json();
>
>     if (json.ok) {
>       setStatus('success');
>       setMessage('');
>     } else {
>       setStatus('error');
>     }
>   } catch (err) {
>     setStatus('error');
>   }
> }
> ```
