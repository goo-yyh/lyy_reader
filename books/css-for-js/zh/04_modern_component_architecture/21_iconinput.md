# IconInput 图标输入框

图标可以帮助用户快速识别输入框用途，但不能替代标签。可靠的 `IconInput` 应把原生输入框、无障碍名称、装饰图标、响应式尺寸和清晰的焦点样式组合在一起。

![带放大镜图标的搜索输入框](../../images/04_modern_component_architecture_18_03_screenshot_of_an_input_with_a_search_icon_and_the_placeholder_text_search.png)

## 完整组件

下面示例中的标签在视觉上隐藏，但仍与输入框保持关联。如果设计中有可见标签，应正常渲染它，并保留相同的 `htmlFor` 关系。

```jsx
import { useId } from 'react';
import styled from 'styled-components';

function IconInput({
  id,
  label,
  icon,
  size = 'large',
  width = '20rem',
  ...delegated
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const fieldWidth =
    typeof width === 'number' ? `${width}px` : width;

  return (
    <Field style={{ '--field-width': fieldWidth }}>
      <VisuallyHiddenLabel htmlFor={inputId}>
        {label}
      </VisuallyHiddenLabel>
      <Control data-size={size}>
        <IconSlot aria-hidden="true">
          {icon}
        </IconSlot>
        <TextInput id={inputId} {...delegated} />
      </Control>
    </Field>
  );
}

const Field = styled.div`
  width: min(100%, var(--field-width));
`;

const VisuallyHiddenLabel = styled.label`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`;

const Control = styled.div`
  --control-height: 2.75rem;
  --control-font-size: 1.125rem;
  --icon-size: 1.5rem;

  position: relative;
  color: hsl(220deg 20% 20%);

  &[data-size='small'] {
    --control-height: 2.25rem;
    --control-font-size: 1rem;
    --icon-size: 1rem;
  }
`;

const IconSlot = styled.span`
  position: absolute;
  top: 50%;
  inset-inline-start: 0.75rem;
  display: grid;
  width: var(--icon-size);
  height: var(--icon-size);
  color: hsl(220deg 12% 45%);
  pointer-events: none;
  transform: translateY(-50%);

  & > svg {
    width: 100%;
    height: 100%;
  }
`;

const TextInput = styled.input`
  box-sizing: border-box;
  width: 100%;
  height: var(--control-height);
  padding-inline: calc(var(--icon-size) + 1.125rem) 0.75rem;
  border: 1px solid hsl(220deg 15% 65%);
  border-radius: 0.5rem;
  color: inherit;
  font: inherit;
  font-size: var(--control-font-size);
  font-weight: 600;

  &::placeholder {
    color: hsl(220deg 10% 45%);
    font-weight: 400;
    opacity: 1;
  }

  &:focus-visible {
    outline: 3px solid hsl(245deg 80% 70%);
    outline-offset: 2px;
  }
`;
```

使用时可以传入任意装饰图标：

```jsx
<IconInput
  type="search"
  name="query"
  label="Search products"
  placeholder="Search"
  icon={<SearchIcon />}
/>
```

## 占位文字不是标签

[`::placeholder` 伪元素](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::placeholder)用于设置输入框为空时的提示文字样式。用户一旦输入内容，它就会消失，因此无法像标签一样持续提供控件名称。占位文字应说明预期格式或示例值，而不应承担字段的唯一描述。

设置 `opacity: 1` 可以明确采用指定颜色，不再继承浏览器默认的淡化效果。与此同时，仍要确认最终文字具有足够的对比度。

## 用自定义属性管理变体

两个尺寸变体共享相同结构，只在少数相互关联的尺寸上不同。把这些尺寸定义为自定义属性，可以让布局公式只保留一份：

```css
padding-inline: calc(var(--icon-size) + 1.125rem) 0.75rem;
```

输入框起始侧的内边距由图标宽度和周围间距共同计算，因此文字不会与图标重叠。与文字和控件尺寸相关的度量使用 `rem`，会随根元素字号变化。

如果各变体最终在结构或大多数声明上都产生差异，组合独立的 `SmallInput` 和 `LargeInput` 可能更容易阅读。选择组合应是因为变体确实不同，而不只是因为存在两个名称。

## 练习

在输入框下方添加帮助文字和错误文字，为它们设置 ID，并通过 `aria-describedby` 建立关联；只有校验失败时才设置 `aria-invalid="true"`。然后检查：

1. 占位文字消失后，输入框仍具有无障碍名称。
2. 点击图标区域仍会聚焦输入框，不会被图标拦截。
3. 浏览器缩放到 200% 时，两种尺寸仍然可用。
4. 较长的本地化标签和占位文字不会破坏布局。
5. 无效字段获得焦点时，辅助技术会读出错误信息。
