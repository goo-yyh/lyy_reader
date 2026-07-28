# 多态组件

多态组件可以在保留同一套视觉或行为 API 的同时，渲染不同类型的元素。只有当所选元素仍然表达正确含义时，这种能力才有价值。

## 语义优先于外观

假设交易仪表盘中包含多个控件：

![右上角带有交易操作的仪表盘模型](../../images/05_component_design_11_01_mockup_of_a_dashboard_showing_a_list_of_transactions_with_some_actions_in_the_to.png)

![“Add Transaction”“View Report”和“Export All Data”控件的局部视图](../../images/05_component_design_11_02_zoom_in_of_the_previous_image_showing_3_actions_add_transaction_view_report_and.png)

它们可以共享视觉样式，但不必共享同一种 HTML 元素：

- 如果激活控件会导航到某个 URL 或资源，应使用链接。
- 如果激活控件会在当前界面执行操作，应使用按钮。

例如，如果“View report”会打开 `/reports/current`，它就是链接。如果“Export all data”通过 JavaScript 启动后台导出，它就是按钮；如果服务器已经提供可下载 URL，它也可以是链接。

原生语义自带键盘行为、焦点行为、浏览器能力以及辅助技术角色。[WAI-ARIA 按钮模式](https://www.w3.org/WAI/ARIA/apg/patterns/button/)与[链接模式](https://www.w3.org/WAI/ARIA/apg/patterns/link/)描述了二者应有的区别。仅仅把 `<div>` 设置成可点击外观，并不能重建这些契约。

## 语义正确的 `LinkButton`

`LinkButton` 可以共享同一种视觉样式，再根据 `href` 选择元素：

```jsx
import styles from './LinkButton.module.css';

function LinkButton({
  ref,
  href,
  children,
  className = '',
  type = 'button',
  ...elementProps
}) {
  const appliedClassName = [
    styles.linkButton,
    className,
  ].filter(Boolean).join(' ');

  if (href != null) {
    return (
      <a
        {...elementProps}
        ref={ref}
        href={href}
        className={appliedClassName}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      {...elementProps}
      ref={ref}
      type={type}
      className={appliedClassName}
    >
      {children}
    </button>
  );
}

export default LinkButton;
```

这里有意使用了空值判断。空字符串仍然是明确传入的链接目标，因此 `href=""` 会渲染链接。只有 `null` 与 `undefined` 会选择按钮分支。

分支会重复少量标记，但每个分支都有清晰的原生契约：

- 链接会收到 `href`，以及 `target`、`rel` 和 `download` 等链接专用属性。
- 按钮会获得安全的默认值 `type="button"`，并支持 `disabled` 等按钮专用属性。
- 在 React 19 中，`ref` 会到达所选变体实际渲染的原生元素。

JavaScript 无法阻止调用者向某个分支传入不合适的属性，因此文档与测试仍然重要。TypeScript 则可以让两种变体互斥。

## 为两种元素设置样式

同一个样式类可以统一它们的外观，同时保留清晰可见的焦点：

```css
.linkButton {
  appearance: none;
  margin: 0;
  border: 0;
  padding: 0;
  background: transparent;
  color: royalblue;
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
}

.linkButton:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
}
```

CSS 让两种元素看起来相关，HTML 则保留它们不同的含义。

## 动态标签技巧

也可以通过显式的 `as` 属性控制多态：

```jsx
function Box({
  as: Tag = 'div',
  ...elementProps
}) {
  return <Tag {...elementProps} />;
}
```

`Tag` 以大写字母开头，是因为小写 JSX 名称会被解释成字面量 HTML 标签名。运行时，`Tag` 可以保存 `'section'`、`'article'`、路由链接组件或其他 React 组件。

当不同变体真正共享同一套属性契约时，这种简洁技巧很合适。如果不同元素需要不同的默认值、校验、无障碍行为或类型，显式分支通常更清晰。多态是一种设计能力，单一动态 JSX 标签只是其中一种实现技巧。

## 在 TypeScript 中描述变体

可以使用可辨识联合，让每种变体关联正确的原生属性与 ref 类型：

```tsx
type AnchorVariant =
  React.ComponentPropsWithRef<'a'> & {
    href: string;
  };

type ButtonVariant =
  React.ComponentPropsWithRef<'button'> & {
    href?: never;
  };

type LinkButtonProps =
  | AnchorVariant
  | ButtonVariant;
```

在这个契约中，`href` 会选择链接，而按钮用法会省略 `href`。编辑器可以据此提示相关属性，ref 也会根据所选变体解析为 `HTMLAnchorElement` 或 `HTMLButtonElement`。

不要让所有组件都支持多态。每增加一种元素类型，都会扩大语义、样式、测试与类型的维护范围。只有当多个有效的语义变体确实需要共享同一组件 API 时，才使用这一模式。
