# 冲突

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/03.02-conflicts

在“toggle”练习中, [the previous lesson](https://courses.joshwcomeau.com/joy-of-react/04-component-design/03.01-delegating-props-exercises#a-toggle-component),我们看到,如果存在冲突,授权所有道具如何会导致一些问题。

让我们看看一个小例子:

```jsx
function Checkbox({ label, ...delegated}) {
  const id = React.useId();

  return (
    <>
      <label htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="checkbox"
        {...delegated}
      />
    </>
  );
}
```

这个 `Checkbox` 组件对 `<input>`: `type` 和 `id`.

现在,假设 *consumer* 此组件使用如下:

```jsx
<Checkbox
  label="Do you agree to the terms?"
  type="button"
  onClick={handleAgreeToTerms}
/>
```

那个 `type` 和 `onClick` 道具没有在 `Checkbox` 并把它们收集到 `delegated` 对象,并粘贴在 `<input>`:

```jsx
// Here's the React element that will be created:
<input
  id={id}
  type="checkbox"
  type="button"
  onClick={handleAgreeToTerms}
/>
```

我们指定了两个不同的值 `type`当有这样的冲突, *later values overwrite earlier ones*因此,这个输入将是一个 *button* 而不是一个复选框。

**Essentially, the consumer has “hacked” our Checkbox component to not render a checkbox!**

让我们改写我们 `Checkbox` 传播所提供道具的组件 *first*:

```jsx
function Checkbox({ label, ...delegated}) {
  const id = React.useId();

  return (
    <>
      <label htmlFor={id}>
        {label}
      </label>
      <input
        {...delegated}
        id={id}
        type="checkbox"
      />
    </>
  );
}
```

有了这个变化,同样的 `<Checkbox>` 元素产生不同的结果:

```jsx
<input
  // Delegated props:
  type="button"
  onClick={handleAgreeToTerms}
  // Built-in attributes:
  id={id}
  type="checkbox"
/>

// After removing the duplicate `type`, we're left with:
<input
  onClick={handleAgreeToTerms}
  id={id}
  type="checkbox"
/>
```

因为我们翻转了订单,用户提供 `type="button"` 现在将被内置的覆盖 `type="checkbox"`.

## API 设计的强大工具

当我们生产 React 我们决定要给消费者多少权力 我们可以选择哪些属性被允许覆盖,哪些属性是强制的/锁定的.

在上述例子中,我强烈地感到 `Checkbox` 组件应始终使 `<input type="checkbox">`,所以我,我从不 *don't* 想要让消费者覆盖 `type` 属性。

但情况并不总是这样! 有时候,我 *do* 想要让用户覆盖内置属性 。

例如,假设我有一个组件 生成一个 SVG 图标 :

```jsx
function ArrowIcon({ size, ...delegated }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
    >
      <path
        d="M 20 0 L 24 12 L 0 12 L 24 12 L 20 24"
        stroke="black"
        strokeLinecap="round"
        {...delegated}
      />
    </svg>
  );
}
```

默认情况下,这个组件会使一个带有圆形线条的黑箭头,但我可以提供我自己的覆盖:

```jsx
<ArrowIcon stroke="red" strokeLinecap="square" />
```

说到哪里没有正确/错误的答案 `{...delegated}` 应该走了。 相反,这是一个选择,我们可以作为一个工具, 来决定我要给消耗这个组件的开发者多少权力/灵活性。

## 手工管理冲突

有时,下放的道具对工具过于钝化,我们需要做一些手工工作来解决冲突.

例如,当涉及到 CSS 我们经常想申请 *both* 用户提供类和内置类。

在那个 [Toggle exercise](https://courses.joshwcomeau.com/joy-of-react/04-component-design/03.01-delegating-props-exercises#a-toggle-component)我们手动将两个班合并在一起 这样我们就可以应用 `toggle` 类(提供了所有标准切换样式)以及 `green-toggle` 类(对toggle的颜色有覆盖的用户指定类)。

我按照这个精确的模板构建了许多组件. 这里有一个最小可行的例子, 与所有其他的东西剥离:

```jsx
function Template({ className = '' }) {
  const appliedClass = `built-in-class ${className}`;

  return (
    <div
      className={appliedClass}
    />
  );
}
```

从某种意义上说,我们实际上已经看到了这种模式的一个例子, 当我们谈论 [Rules of Hooks](https://courses.joshwcomeau.com/joy-of-react/03-hooks/02-rules-of-hooks):

```jsx
function TextInput({ id, label, type }) {
  let generatedId = React.useId();
  let appliedId = id || generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        id={appliedId}
        type={type}
      />
    </div>
  );
}
```

如果用户提供 `id` prop,它将被用于输入 `id`,标签的 `htmlFor`如果他们不这样做,我们将使用我们从 `React.useId` 钩子.

我们 *could* 依赖休息/扩展应用正确的 `id` 编辑 `<input>`但我们 *also* 需要在 `<label>`,通过 `htmlFor` 属性。 因此,我们需要手工管理这场冲突。

这里还有一个例子,我们可以提供自定义的内线样式给一个已经有一些组件:

```jsx
function ExampleComponent({
  // User-specified styles.
  // Defaults to an empty object so that we always receive an
  // object, never “undefined”:
  style = {},
  children,
  ...delegated
}) {
  const builtInStyle = {
    padding: 16,
    background: 'red',
  };

  return (
    <div
      {...delegated}
      style={{
        // Merge both sets of styles, prioritizing the
        // built-in styles:
        ...style,
        ...builtInStyle,
      }}
    >
      {children}
    </div>
  );
}
```

值得回顾的是,在涉及相互冲突的属性时,我们有几个选择。

1. 如果我们想让消费者 覆盖一个特定的硬码属性, 我们可以放置
  
  [... 委托]
  
  语法之后。
2. 但是,如果我们想优先 硬码属性,
  
  [... 委托]
  
  语法应先.
3. 如果我们想合并两个值, 我们需要自己管理它, 不使用
  
  [... 委托]
  
  .

所有这些三种选择在不同情况下都是有效的。 所有事情都归结于我们想要给消费者多少控制力。
