# 属性委托

包装组件通常会自行消费少量属性，再把其余属性传给另一个组件或原生元素。**属性委托**能让公共 API 保持灵活，而不必手动列出每一个可能需要转发的属性。

## 收集并转发属性

假设有一个组件负责判断是否应显示横幅：

```jsx
function VerifiedUserBanner({
  user,
  ...bannerProps
}) {
  if (
    !user ||
    user.registrationStatus !== 'verified'
  ) {
    return null;
  }

  return <Banner {...bannerProps} />;
}
```

组件拥有 `user`：它读取这个属性来决定是否渲染。其余属性都会被收集到 `bannerProps` 对象中，再委托给 `Banner`。

例如，下面的调用：

```jsx
<VerifiedUserBanner
  user={currentUser}
  tone="success"
>
  Your account is ready.
</VerifiedUserBanner>
```

会生成一个等价于下列内容的 `bannerProps` 对象：

```js
{
  tone: 'success',
  children: 'Your account is ready.',
}
```

把对象展开到 JSX 中，会将每个键分别设置为一个属性：

```jsx
<Banner {...bannerProps} />

// Conceptually equivalent:
<Banner
  tone={bannerProps.tone}
  children={bannerProps.children}
/>
```

剩余属性必须放在解构模式的最后，因为它要收集所有尚未取出的内容：

```js
const {
  user,
  ...bannerProps
} = props;
```

## 构建能力更完整的原生控件

属性委托尤其适合增强原生 HTML 元素的组件。文本输入框可以增加可见标签并生成稳定 ID，同时保留原生输入框的完整 API：

```jsx
function TextInput({
  id,
  label,
  ...inputProps
}) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        {...inputProps}
        id={appliedId}
      />
    </div>
  );
}
```

`TextInput` 会消费 `label`，因为它属于包装层。它也会消费 `id`，确保标签的 `htmlFor` 与输入框的 `id` 始终使用同一个值。`required`、`name`、`autoComplete`、`aria-describedby`、事件处理函数以及 `data-*` 属性等内容则会继续传给输入框。

空值合并运算符（`??`）只会在 `id` 为 `null` 或 `undefined` 时使用生成的 ID，不会悄悄替换调用者明确传入的其他值。

现在可以像使用原生输入框一样使用这个组件：

```jsx
function LoginForm() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  function handleSubmit(event) {
    event.preventDefault();
    authenticate({ email, password });
  }

  return (
    <form onSubmit={handleSubmit}>
      <TextInput
        label="Email"
        name="email"
        type="email"
        value={email}
        required
        autoComplete="email"
        data-testid="login-email"
        onChange={(event) => {
          setEmail(event.target.value);
        }}
      />
      <TextInput
        label="Password"
        name="password"
        type="password"
        value={password}
        required
        minLength={12}
        autoComplete="current-password"
        onChange={(event) => {
          setPassword(event.target.value);
        }}
      />
      <button type="submit">
        Sign in
      </button>
    </form>
  );
}
```

原生表单校验、浏览器自动填充、测试选择器以及未来新增的输入框属性，都不需要修改 `TextInput` 就能工作。

## 明确委托边界

只有在目标元素明确时，委托所有未指定属性才真正有用。可靠的包装组件会把 API 分成三类：

1. **包装层属性**由组件自行消费，绝不进入 DOM，例如 `label`、`tone` 或 `layout`。
2. **协同属性**需要显式处理，因为多个元素依赖同一个值，例如标签与输入框共用的 ID。
3. **原生属性**委托给底层元素。

不要意外地把组件专用属性展开到 DOM 节点上。React 可能会警告未知属性，组件实现细节也可能泄漏到最终 HTML。应先解构这些属性，将它们转换为所控制的结构或样式，再只委托剩余的原生属性契约。

当委托属性与显式属性冲突时，展开顺序还会决定哪个值生效。下一课将详细讨论这项 API 设计决策。

## 为委托包装组件添加类型

在 TypeScript 中，可以使用 React 的元素属性辅助类型继承原生输入框契约：

```tsx
type TextInputProps = {
  label: React.ReactNode;
} & React.ComponentPropsWithoutRef<'input'>;

function TextInput({
  id,
  label,
  ...inputProps
}: TextInputProps) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        {...inputProps}
        id={appliedId}
      />
    </div>
  );
}
```

这个版本有意从继承的属性中排除了 ref。后续课程会扩展这一模式，让调用者也能访问底层输入框。
