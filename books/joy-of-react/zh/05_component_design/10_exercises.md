# 练习：支持 ref 的按钮

把下面这个带样式的按钮改造成可靠的原生 `<button>` 包装组件：

```jsx
import styles from './Button.module.css';

function Button({
  children,
  ...buttonProps
}) {
  return (
    <button
      {...buttonProps}
      className={styles.btn}
    >
      {children}
    </button>
  );
}

export default Button;
```

## 要求

- 传给 `Button` 的 ref 必须指向底层按钮元素。
- 委托有效的原生按钮属性，包括事件、ARIA 属性和数据属性。
- 在保留内置 CSS 类的同时，接受额外的 `className`。
- 默认使用 `type="button"`，避免组件位于表单内时意外提交。
- 允许调用者明确选择 `type="submit"` 或 `type="reset"`。
- 分别提供 React 19 实现和兼容 React 18 的实现。

## React 19 解答

```jsx
import styles from './Button.module.css';

function Button({
  ref,
  children,
  className = '',
  type = 'button',
  ...buttonProps
}) {
  const appliedClassName = [
    styles.btn,
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      {...buttonProps}
      ref={ref}
      type={type}
      className={appliedClassName}
    >
      {children}
    </button>
  );
}

export default Button;
```

React 19 会把 `ref` 作为属性交给组件。组件先将它从 `buttonProps` 中取出，再直接附加到原生按钮上。

`type` 也会被显式处理。默认值可以保护表单，而调用者明确传入的值仍会在解构时生效。由于组件与调用者都需要贡献样式，CSS 类需要手动合并。

## React 18 兼容解答

```jsx
import React from 'react';

import styles from './Button.module.css';

const Button = React.forwardRef(function Button(
  {
    children,
    className = '',
    type = 'button',
    ...buttonProps
  },
  ref
) {
  const appliedClassName = [
    styles.btn,
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      {...buttonProps}
      ref={ref}
      type={type}
      className={appliedClassName}
    >
      {children}
    </button>
  );
});

export default Button;
```

两个版本只有接收 ref 的机制不同，对调用者暴露的 API 完全一致。

## 验证

在另一个组件中使用该包装组件，并通过 ref 调用原生按钮方法：

```jsx
function SaveActions() {
  const saveButtonRef = React.useRef(null);

  return (
    <div>
      <Button
        ref={saveButtonRef}
        className="primary-action"
        aria-describedby="save-help"
        onClick={() => saveChanges()}
      >
        Save
      </Button>
      <button
        type="button"
        onClick={() => {
          saveButtonRef.current?.focus();
        }}
      >
        Focus the save button
      </button>
    </div>
  );
}
```

渲染后，第二个按钮应将焦点移动到包装后的 `Button`。检查 `saveButtonRef.current` 时应能看到一个 `HTMLButtonElement`，最终按钮还应同时包含两个 CSS 类以及所有委托的无障碍属性。
