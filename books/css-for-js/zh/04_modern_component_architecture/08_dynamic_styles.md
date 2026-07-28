# 动态样式

应用状态经常会改变组件外观。在 styled-components 中，通常有三种方式把动态值传入 CSS：

1. React 的 `style` prop；
2. styled-components 插值函数；
3. CSS 自定义属性。

应选择能清晰表达需求的最小工具。

## 内联样式

React 的 `style` prop 接收一个 JavaScript 对象：

```jsx
function Button({ color, onClick, children }) {
  return (
    <Wrapper
      onClick={onClick}
      style={{ color }}
    >
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  padding: 16px 24px;
`;
```

内联样式适合每个元素独立计算的值，例如坐标、尺寸或用户选择的单个颜色。但它有几个重要限制：

- 只能表达声明，不能表达选择器或 `@media` 规则；
- 无法定义 `:hover`、`:focus-visible` 或伪元素；
- 大型 style 对象会把相关规则拆散到 JSX 与样式定义两处；
- 内联声明在级联中的优先级很高，覆盖起来可能比较麻烦。

### camelCase 属性名

JavaScript 样式对象使用 camelCase 属性名：

```jsx
<a
  style={{
    borderRadius: '8px',
    textDecoration: 'none',
    WebkitFontSmoothing: 'antialiased',
  }}
>
  Hello
</a>
```

这属于 DOM 样式 API 的约定，并非 React 独有：

```js
const anchor = document.querySelector('a');

console.log(anchor.style.borderRadius);
anchor.style.borderRadius = '16px';
```

## 插值函数

styled-components 可以根据组件 prop 计算规则的一部分：

```jsx
function Button({ color, onClick, children }) {
  return (
    <Wrapper
      onClick={onClick}
      $color={color}
    >
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  color: ${props => props.$color};
  padding: 16px 24px;
`;
```

`$color` 是一个 **transient prop**。styled-components 会用它计算样式，但不会把它转发给底层 `<button>`，从而避免产生无效的 DOM 属性。

插值函数不仅能返回单个值，也能选择整段规则：

```jsx
import styled, { css } from 'styled-components';

const Button = styled.button`
  ${props => props.$compact && css`
    padding: 4px 8px;
    font-size: 0.875rem;
  `}
`;
```

当变体数量很少且具有明确语义，或不同状态确实需要不同规则结构时，可以使用插值。不要在大型列表中把无限多的值直接送入插值，因为每个不同结果都可能生成一条独立规则。

## CSS 自定义属性

CSS 自定义属性可以在 JavaScript 值与静态 CSS 之间建立清晰桥梁：

```jsx
function Button({ color, onClick, children }) {
  return (
    <Wrapper
      onClick={onClick}
      style={{ '--button-color': color }}
    >
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  color: var(--button-color);
  padding: 16px 24px;

  &:hover {
    color: color-mix(
      in oklab,
      var(--button-color),
      black 20%
    );
  }
`;
```

自定义属性名以两个连字符开头。由于 `--button-color` 不是合法的裸 JavaScript 标识符，在对象中必须用引号包住它。

自定义属性可以继承、参与级联，也能在选择器和媒体查询块内部读取。它可以为媒体查询中的声明提供值，却不能替代查询条件本身；例如 `@media (min-width: var(--breakpoint))` 无效。

当 JavaScript 提供的值取值很多或频繁变化，而外围 CSS 结构保持静态时，应优先考虑自定义属性。

## 媒体查询

媒体查询可以直接写在样式组件中：

```jsx
const Wrapper = styled.button`
  color: black;

  @media (min-width: 1200px) {
    color: red;
  }
`;
```

`@media` 块中的声明会作用于生成的 `Wrapper` 类。如果响应式规则针对后代元素，再在其中添加嵌套子选择器。

## 实用选择规则

- 固定变体使用静态 CSS 或 data 属性选择器。
- prop 需要选择结构明显不同的规则块时，使用插值。
- JavaScript 只需向静态 CSS 提供一个值时，使用自定义属性。
- 某个元素的一次性取值不需要选择器、响应式规则或复用时，使用 `style` prop。

无论选择哪种方式，视觉状态都应与行为状态来自同一个事实来源。例如，禁用按钮应使用真正的 `disabled` 属性并通过 `&:disabled` 设置样式，而不是另外维护一个只用于样式的 prop。
