# 让 ref 穿过包装组件

属性委托保留了原生元素的声明式 API。ref 则保留了一小部分确实有用的命令式 API，例如聚焦输入框、选择文本、测量元素，或集成基于 DOM 的第三方库。

ref 是一种扩展出口。数据与渲染应使用属性和状态；只有当代码必须与底层节点交互时，才使用 ref。

## React 19：`ref` 是普通属性

在 React 19 中，函数组件可以把 `ref` 当作属性接收，再传给原生元素：

```jsx
function TextInput({
  ref,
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
        ref={ref}
        id={appliedId}
      />
    </div>
  );
}
```

调用者的 ref 现在会指向实际的输入框：

```jsx
function SearchBox() {
  const inputRef = React.useRef(null);

  function focusSearch() {
    inputRef.current?.focus();
  }

  return (
    <section>
      <TextInput
        ref={inputRef}
        label="Search"
        type="search"
      />
      <button
        type="button"
        onClick={focusSearch}
      >
        Focus search
      </button>
    </section>
  );
}
```

输入框挂载后，`inputRef.current` 会保存其 DOM 节点；该节点卸载时，React 会将它重新设为 `null`。

应把 ref 转发给最能代表组件公共行为的元素。对于 `TextInput`，调用者期望聚焦或选择的是输入框，而不是外层 `<div>`。因此，日后改变 ref 的目标也属于破坏性 API 变更。

## React 18 及更早版本：`forwardRef`

React 19 之前，普通函数组件不会收到 `ref`。包装组件必须通过 [`forwardRef`](https://react.dev/reference/react/forwardRef) 显式启用转发：

```jsx
const TextInput = React.forwardRef(function TextInput(
  {
    id,
    label,
    ...inputProps
  },
  ref
) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        {...inputProps}
        ref={ref}
        id={appliedId}
      />
    </div>
  );
});
```

调用者的语法保持不变，仍然是 `<TextInput ref={inputRef} />`。变化的只有组件实现。React 19 仍然支持 `forwardRef` 以保持兼容，但新的 React 19 代码可以直接把 `ref` 作为属性传递。

## ref 类型

在 React 19 的 TypeScript 包装组件中，可以继承包含 ref 在内的原生元素契约：

```tsx
type TextInputProps = {
  label: React.ReactNode;
} & React.ComponentPropsWithRef<'input'>;

function TextInput({
  ref,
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
        ref={ref}
        id={appliedId}
      />
    </div>
  );
}
```

只有当 DOM 节点是稳定且有用的契约时，才应将它暴露出去。复杂组件也可以改为暴露范围更小的命令式句柄，但只要能实现需求，声明式属性就应始终作为首选。
