# 解决属性冲突

委托属性中可能包含组件也会显式设置的键。组件 API 必须明确：由调用者覆盖、由组件覆盖，还是合并双方的值。

## 后面的值生效

JSX 属性展开遵循普通对象展开规则：同一个键出现多次时，后面的值会替换前面的值。

复选框不应仅仅因为调用者传入了 `type`，就变成另一种输入框：

```jsx
function Checkbox({
  id,
  label,
  ...inputProps
}) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div>
      <input
        {...inputProps}
        id={appliedId}
        type="checkbox"
      />
      <label htmlFor={appliedId}>
        {label}
      </label>
    </div>
  );
}
```

这里会先展开 `inputProps`，显式的 `id` 与 `type` 位于后面，因此它们会被锁定：

```js
const inputProps = {
  type: 'button',
  disabled: true,
};

const finalProps = {
  ...inputProps,
  id: appliedId,
  type: 'checkbox',
};

// finalProps.type is 'checkbox'
```

只应锁定真正的不变量。禁止 `Checkbox` 改变输入框类型，可以保护它的含义、行为与无障碍语义；锁定普通的 `disabled` 或 `name` 则会无谓地削弱原生 API。

## 允许调用者覆盖默认值

有时组件提供的是默认值，而不是不变量。此时应在默认值之后展开调用者属性：

```jsx
function ArrowIcon({
  size = 24,
  ...svgProps
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      {...svgProps}
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
```

该图标默认使用当前文字颜色，并被视为装饰性内容。当图标承担其他作用时，调用者可以覆盖 `stroke`、尺寸或无障碍属性：

```jsx
<ArrowIcon
  stroke="rebeccapurple"
  aria-hidden={undefined}
  role="img"
  aria-label="Continue"
/>
```

这种灵活性是有意设计的，因为这些值只是默认设置，并不决定图标本身的身份。

## 合并样式类与行内样式

对 `className` 和 `style` 而言，直接替换通常不是理想行为。低层组件往往既需要自身的结构样式，也需要保留调用者的调整：

```jsx
function Surface({
  className = '',
  style,
  ...divProps
}) {
  const appliedClassName = [
    'surface',
    className,
  ].filter(Boolean).join(' ');

  const builtInStyle = {
    padding: 16,
    borderRadius: 8,
  };

  return (
    <div
      {...divProps}
      className={appliedClassName}
      style={{
        ...builtInStyle,
        ...style,
      }}
    />
  );
}
```

两个样式类都会被保留。在行内样式对象中，调用者的值位于后面，因此可以覆盖 `padding` 或 `borderRadius`。只有某个属性确实是不变量时，才应反转这两次展开的顺序。

`className` 字符串中类名的先后顺序**不会**决定哪条 CSS 声明生效。CSS 层叠会考虑来源、重要性、层叠层、选择器优先级、作用域接近度和源码顺序。合并类名只负责把样式纳入计算，优先级仍应在 CSS 中单独设计。

## 组合事件处理函数

直接替换事件处理函数可能悄悄移除组件的内部行为。应同时调用双方，并明确执行顺序：

```jsx
function ToggleButton({
  onClick,
  ...buttonProps
}) {
  const [pressed, setPressed] = React.useState(false);

  function handleClick(event) {
    onClick?.(event);

    if (!event.defaultPrevented) {
      setPressed((current) => !current);
    }
  }

  return (
    <button
      {...buttonProps}
      type="button"
      aria-pressed={pressed}
      onClick={handleClick}
    />
  );
}
```

调用者的逻辑先执行，并且可以调用 `event.preventDefault()` 来取消组件默认的切换行为。其他契约也可以选择先执行内部逻辑，或完全不允许取消。关键在于主动选择并记录行为，而不是让展开顺序偶然决定结果。

## 实用的决策规则

面对每一种潜在冲突，可以先判断该值属于哪一类：

1. **不变量：**先展开，再设置组件拥有的值。
2. **默认值：**先设置默认值，再展开调用者属性。
3. **可组合值：**从委托对象中移除，并手动组合。
4. **组件专用属性：**由组件消费或转换，绝不转发到 DOM。

这样一来，属性顺序就会成为组件公共契约中经过明确设计的一部分。
