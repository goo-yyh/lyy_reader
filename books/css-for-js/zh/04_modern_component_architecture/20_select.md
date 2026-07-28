# Select 选择控件

只要条件允许，具有自定义外观的选择控件就应保留原生 `<select>` 的行为。原生控件已经提供键盘交互、移动端选择器、表单参与能力和无障碍语义，而从头正确重建这些能力的成本很高。

![带自定义箭头的选择控件](../../images/04_modern_component_architecture_18_02_screenshot_of_a_stylized_select_tag.png)

## 保留原生控件

一种实用做法是用 `appearance: none` 移除平台自带的视觉外观，再添加一个装饰性箭头：

```jsx
import { useId } from 'react';
import styled from 'styled-components';

function Select({
  id,
  label,
  children,
  ...delegated
}) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <Field>
      <Label htmlFor={selectId}>{label}</Label>
      <Control>
        <NativeSelect id={selectId} {...delegated}>
          {children}
        </NativeSelect>
        <Chevron viewBox="0 0 20 20" aria-hidden="true">
          <path d="m5 7.5 5 5 5-5" />
        </Chevron>
      </Control>
    </Field>
  );
}

const Field = styled.div`
  display: grid;
  gap: 0.375rem;
  width: min(100%, 20rem);
`;

const Label = styled.label`
  font-weight: 600;
`;

const Control = styled.div`
  position: relative;
  color: hsl(220deg 20% 20%);
`;

const Chevron = styled.svg`
  position: absolute;
  top: 50%;
  inset-inline-end: 0.75rem;
  width: 1.25rem;
  height: 1.25rem;
  pointer-events: none;
  transform: translateY(-50%);

  path {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
`;

const NativeSelect = styled.select`
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-height: 2.75rem;
  padding-block: 0.625rem;
  padding-inline: 0.75rem 2.75rem;
  border: 1px solid hsl(220deg 15% 65%);
  border-radius: 0.5rem;
  appearance: none;
  background: white;
  color: inherit;
  font: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid hsl(245deg 80% 70%);
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  &:disabled + ${Chevron} {
    opacity: 0.6;
  }
`;
```

使用时，标签和选项仍然采用普通 HTML：

```jsx
<Select label="Sort by" name="sort" defaultValue="popular">
  <option value="popular">Most popular</option>
  <option value="newest">Newest</option>
  <option value="price-low">Price: low to high</option>
</Select>
```

原生 [`<select>` 元素](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select)仍是实际交互表面。SVG 只负责装饰，因此用 `aria-hidden="true"` 把它排除在无障碍树之外，并用 `pointer-events: none` 防止它拦截点击。

## 相邻兄弟选择器

规则 `&:disabled + ${Chevron}` 使用了[相邻兄弟组合器](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Next-sibling_combinator)，它会选中紧跟在禁用 `NativeSelect` 后面的 `Chevron`。

元素顺序是这条选择器约定的一部分：

```html
<select disabled></select>
<svg></svg>
```

`+` 只匹配紧邻的下一个兄弟元素，而且只能向后选择。通用兄弟组合器 `~` 可以匹配后面任意一个兄弟元素，但同样不能选择前面的元素。

## 为什么不替换整个控件

如果用普通 `div` 从头重建选择控件，就必须重新实现打开和关闭、键盘导航、输入字符快速定位、焦点管理、移动端行为、表单值、禁用状态以及无障碍关系。某些产品确实有原生控件无法满足的需求，但这时面对的是一个完整的交互组件项目，而不是样式捷径。

另一种方案是让原生选择框透明，并覆盖在自定义视觉层之上。这样可以保留原生交互，却需要在两层之间同步显示值和状态。只要设计允许，直接为原生控件设置样式会更简单。

## 练习

为组件补充必填、禁用、无效和帮助文字状态，并检查以下各项：

1. 点击箭头也能打开原生选择器。
2. 控件可以用键盘操作，并始终保留清晰可见的焦点指示。
3. 辅助技术会把标签与选中值一起读出。
4. 提交表单时会包含该控件的值。
5. 很长的选项文字不会与装饰箭头重叠。
