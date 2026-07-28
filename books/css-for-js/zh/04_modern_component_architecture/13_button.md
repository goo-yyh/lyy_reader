# 按钮

可复用按钮需要考虑的不只是背景颜色。它应保留原生按钮语义，提供规模小且可预测的变体 API，清楚显示各种交互状态，并确保键盘和高对比度环境都能正常使用。

![Button 组件的 Figma 规范](../../images/04_modern_component_architecture_13_01_the_figma_specification_for_our_button_component.png)

## 组合

styled-components 可以基于现有样式组件继续扩展：

```jsx
const BaseButton = styled.button`
  border: 0;
  border-radius: 0.375rem;
  font: inherit;
`;

const PrimaryButton = styled(BaseButton)`
  background: royalblue;
  color: white;
`;
```

渲染 `<PrimaryButton>` 时，两个生成类都会应用到元素上：

```html
<button class="base-abc123 primary-def456">
  Save
</button>
```

```css
.base-abc123 {
  border: 0;
  border-radius: 0.375rem;
  font: inherit;
}

.primary-def456 {
  background: royalblue;
  color: white;
}
```

当多个变体共享稳定基础时，组合非常有用。但应避免过长的继承链；一旦不同变体开始层层覆盖，使用一个组件配合显式变体选择器通常更容易理解。

## 完整组件

```jsx
import styled from 'styled-components';

function Button({
  variant = 'primary',
  size = 'medium',
  type = 'button',
  children,
  ...delegated
}) {
  return (
    <ButtonRoot
      {...delegated}
      type={type}
      data-variant={variant}
      data-size={size}
    >
      {children}
    </ButtonRoot>
  );
}

const ButtonRoot = styled.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0.625rem 1rem;
  border: 2px solid transparent;
  border-radius: 0.375rem;
  font-family: 'Roboto', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;

  &[data-variant='primary'] {
    background: hsl(245deg 70% 55%);
    color: white;
  }

  &[data-variant='secondary'] {
    border-color: currentColor;
    background: transparent;
    color: hsl(245deg 60% 40%);
  }

  &[data-size='small'] {
    min-height: 2.25rem;
    padding: 0.375rem 0.75rem;
    font-size: 0.875rem;
  }

  &:hover:not(:disabled) {
    filter: brightness(0.9);
  }

  &:focus-visible {
    outline: 3px solid hsl(45deg 100% 50%);
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @media (forced-colors: active) {
    border-color: ButtonText;
  }
`;

export default Button;
```

需要注意：

- 默认 `type="button"` 可以避免按钮意外提交表单；调用方需要提交时再显式传入 `type="submit"`；
- `...delegated` 会保留 `onClick`、`name`、`aria-*` 和 `disabled` 等原生 prop；
- `data-*` 属性让有限数量的变体继续使用静态 CSS；
- `:focus-visible` 提供清晰的键盘焦点指示；
- `disabled` 选择器使用真实原生状态，而不是只用于样式的 prop；
- 强制颜色模式下，即使自定义背景被替换，按钮仍有可见边框。

## 练习

添加图标选项，同时保留可访问名称：

1. 接受 `leadingIcon` 和 `trailingIcon` React 节点。
2. 对辅助技术隐藏纯装饰图标。
3. 图标与标签之间至少保留 `0.5rem` 间距。
4. 验证 `loading` 和 `disabled` 状态，但不要移除按钮的文字标签。
5. 使用键盘焦点和强制颜色模式测试 `primary`、`secondary` 两种变体。
