# 提案代表团

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/03-delegating-props

在那个 `Banner` 实例 [the Spectrum of Components lesson](https://courses.joshwcomeau.com/joy-of-react/04-component-design/01-spectrum-of-components),我们看到如何我们的 `LoggedIn` 上面写着:

```jsx
function LoggedInBanner({
  user,
  // These two props:
  type,
  children,
}) {
  if (
    !user ||
    user.registrationStatus === 'unverified'
  ) {
    return null;
  }

  // ...are forwarded along to Banner:
  return <Banner type={type}>{children}</Banner>;
}
```

如果这个部件有10个传送道具而不是2个呢? 我们要逐个列出吗?

幸运的是, React 不会让我们这样做。 相反,我们可以利用 [rest parameters and spread syntax 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/12-rest-spread).

是这样的:

```jsx
function LoggedInBanner({
  user,
  // Collect all unspecified props:
  ...delegated
}) {
  if (
    !user ||
    user.registrationStatus === 'unverified'
  ) {
    return null;
  }

  // And pass them onto Banner:
  return <Banner {...delegated} />
}
```

我选了名字 `delegated` 因为我觉得这很恰当 但我们可以随便给这个变量起个名字 有些人喜欢 `rest`:

```jsx
function LoggedInBanner({
  user,
  ...rest
}) {
  if (
    !user ||
    user.registrationStatus === 'unverified'
  ) {
    return null;
  }

  return <Banner {...rest} />
}
```

为了保持一致,我会用 `delegated` 整个课程。

如果我们要 `console.log` 联合国 `delegated` 变量,我们会看到一个包含其它所有道具的物体 提供给这个组件。 例如:

```js
console.log(delegated);
/*
  {
    type: 'success',
    children: 'Account registered!',
  }
*/
```

把这些道具应用到我们身上 `Banner` 元素,我们创建一个带有卷曲括号的表达槽,并使用分布式语法将道具沿着展开(`...`):

```jsx
// This code:
<Banner {...delegated} />

// ...is equivalent to this code:
<Banner
  type={delegated.type}
  children={delegated.children}
/>

// ...which is the same thing as this code:
<Banner type={delegated.type}>
  {delegated.children}
</Banner>
```

要进一步解开这个新语法的谜题, 这里就是它是如何被转写到简单的 JavaScript:

```jsx
// This JSX...
<UserProfileCard user={currentUser} {...delegated} />

// ...turns into this JavaScript:
React.createElement(
  UserProfileCard,
  {
    user: currentUser,
    ...delegated
  }
);
```

> 扩展语法获取cha
>
> 这是常见的 React 社区使用“连续逗号”,像这样:
>
> ```js
> const someObject = {
>   id: 1234,
>   createdAt: '2022/07/01',
>   modifiedAt: '2022/07/02',
>   avatar: '/src/avatar.png', // <-- Lil’ comma here!
> }
> ```
>
> 我喜欢使用跟踪逗号,因为这意味着如果我在最终项目之后添加一个新的键/值对,我不必担心忘记一个逗号(此外,它会减少代码评论中的"噪声"!).
>
> 如果你试图使用一个跟踪逗号与我们 `...delegated`然而,我们会得到一个错误:
>
> ```jsx
> function Slider({
>   label,
>   ...delegated, // <-- This comma is a problem
> }) {}
> ```
>
> 意外的在休息元素后面的逗号 。
>
> 当我们使用这样的休息参数,它 *needs* 成为清单上的最后一个项目,因此 JavaScript 语言设计师决定拒绝在此设置逗号。
>
> 这很烦人,但幸运的是,错误信息是相当清楚的,所以我们不应该在这个错误信息上浪费很多时间.

## 超额收费 HTML 标记

视频摘要

其中一些 React 我们建造的组件基本上是内置的"超充电包装" HTML 标记。 比如,让我们考虑一下 `TextInput` 我们在最后一个模块中看到:

```jsx
function TextInput({ id, label, type, value, onChange }) {
  const generatedId = React.useId();
  const appliedId = id || generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        id={appliedId}
        type={type}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
```

从观点来看 *consumer*我们总是想着这个 `<TextInput>` 构成“a” `<input>` 带有一些铃声和哨声的标签”。 铃声和哨声是这个组件将生成一个ID,必要时应用它,这样标签就被连接起来,我们便有很好的可用性+无障碍性.

比如,我们可能用它 登录的形式,同样的方式,我们使用 `<input type="email">` 和 `<input type="password">`:

```jsx
import TextInput from './TextInput';

function LoginForm() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  function handleLogin() {
    alert(`Logged in with ${email}`);
  }

  return (
    <form onSubmit={handleLogin}>
      {/*
        Use the TextInput component the same way we'd use
        an <input type="email">:
      */}
      <TextInput
        label="Email"
        type="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
        }}
      />
      <TextInput
        label="Password"
        type="password"
        value={password}
        onChange={(event) => {
          setPassword(event.target.value);
        }}
      />
      <button>
        Submit
      </button>
    </form>
  );
}
```

**There's a problem, though:** 标准 `<input>` 元素支持广泛的一组属性,如 HTML 验证或数据属性。

```jsx
<TextInput
  // Adding 2 new attributes:
  required={true}
  data-test-id="login-email-field"

  label="Email"
  type="email"
  value={email}
  onChange={(event) => {
    setEmail(event.target.value);
  }}
/>
```

我们可以 *expect* 这些属性对于工作来说,但是它们没有;我们还没有明确地把它们作为道具添加!

记住 React 完全不知道我们之间的语义联系 `TextInput` 构成部分和 `<input>` 要素在内部。 全体 React 我们知道我们已经定义了一个组件, 而该组件返回一块 JSX.

我们 *could* 明确在我们的道具上添加一组有效的属性 `TextInput` 组件 :

```jsx
function TextInput({
  id,
  label,
  type,
  value,
  onChange,
  required,
  minLength,
  maxLength,
  pattern,
}) {
  // Content removed, for brevity
}
```

但是数据属性呢? 有一个 *infinite* 他们的数量! 我们不可能预测所有有效的值。

**Fortunately, we can use prop delegation to solve this problem for us.**

是这样的:

```jsx
import React from 'react';

function TextInput({ id, label, ...delegated }) {
  const generatedId = React.useId();
  const appliedId = id || generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>{label}</label>
      <input id={appliedId} {...delegated} />
    </div>
  );
}

export default TextInput;
```

我们收集所有没有被明确使用的道具 `TextInput` 改为 a `delegated` 对象。 然后,我们把这些道具传播到 `<input>`.

现在,我们增加的任何属性 `<TextInput>` 元素将自动转发到此输入。 我们现在可以正式把这个部件当作超电荷 `<input>`!

这个模式的酷点是 我们可以把道具传播到 *any* 我们想要的元素, 它不仅限于最高级 HTML 元素返回。

> 视频跳过 。

这段视频重温了 `TextInput` 我们在模块3中创建的组件在学习时 [the Rules of Hooks](https://courses.joshwcomeau.com/joy-of-react/03-hooks/02-rules-of-hooks)

这是录像里的沙盒:

```html
import React from 'react';

import TextInput from './TextInput';

function LoginForm() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  function handleLogin() {
    alert(`Logged in with ${email}`);
  }

  return (
    <form onSubmit={handleLogin}>
      <TextInput
        required={true}
        data-test-id="login-email-field"
        label="Email"
        type="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
        }}
      />
      <TextInput
        required={true}
        minLength={12}
        label="Password"
        type="password"
        value={password}
        onChange={(event) => {
          setPassword(event.target.value);
        }}
      />
      <button>
        Submit
      </button>
    </form>
  );
}

export default LoginForm;
```

> 支持代表团和 TypeScript
>
> 内 JavaScript,我们可以使用这个模式 捕捉和转发所有道具到基础 DOM 节点。 但是,这如何工作 TypeScript* 我们是否需要在道具接口中添加所有可能的属性?
>
> 幸好没有! 我们可以使用 `ComponentProps` 帮手 这超出了这个课程的范围, 但你可以从这篇可爱的文章中更多地了解它, [“ComponentProps: React's Most Useful Type Helper”](https://www.totaltypescript.com/react-component-props-type-helper).
