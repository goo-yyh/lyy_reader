# 动态标签

多态 `as` prop 可以改变样式组件最终渲染的元素或组件，同时保留原有样式。

```jsx
const Action = styled.button`
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.625rem 1rem;
  border-radius: 0.375rem;
  background: royalblue;
  color: white;
`;

function Example() {
  return (
    <>
      <Action type="button">
        Save changes
      </Action>

      <Action as="a" href="/documentation">
        Read documentation
      </Action>
    </>
  );
}
```

第一个 `Action` 渲染为 `<button>`，第二个渲染为 `<a>`；两者都会得到同一个生成类。

## 渲染路由链接

`as` 也可以接收 React 组件：

```jsx
import { Link } from 'react-router-dom';

function NavigationAction() {
  return (
    <Action as={Link} to="/settings">
      Open settings
    </Action>
  );
}
```

`to` 属于 React Router 的 `Link`，`href` 属于原生 `<a>` 元素。可复用多态组件必须把当前目标所需的 prop 正确转发下去。

## 保留语义

多态只是样式便利机制，并不意味着链接和按钮可以随意互换：

- 提交、打开或切换等操作使用按钮；
- 导航到另一个 URL 使用链接；
- 不要给 `<a>` 元素添加 `disabled` 后就假设它拥有按钮行为；
- 不要移除原生键盘行为，再用可点击 `<div>` 重新模拟；
- 确认所选目标支持所有被转发的 prop。

如果不同目标需要明显不同的行为，应分别创建 `Button` 和 `Link` 组件，让它们共享样式片段，而不是把差异藏进一个复杂的统一 API。

更多细节参见 styled-components 文档中的 [`as` 多态 prop](https://styled-components.com/docs/api#as-polymorphic-prop)。
