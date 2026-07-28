# 逃生通道

可复用组件最理想的状态，是用简洁 API 覆盖常见产品需求，而不是暴露每一个 CSS 属性。但真实应用总会出现例外，因此组件库也需要经过设计的逃生通道。

判断方式是：新需求代表可复用的产品概念，还是一次性的视觉表现？

## 添加语义变体

假设删除账户的确认界面需要一个破坏性按钮：

![确认界面中的红色破坏性按钮](../../images/04_modern_component_architecture_15_01_a_prompt_using_our_button_component_except_it_s_red.png)

现有规范中只有标准按钮：

![标准 Button 组件的 Figma 规范](../../images/04_modern_component_architecture_15_02_the_figma_specification_for_our_button_component.png)

破坏性操作很可能再次出现，因此它值得拥有一个语义变体：

```jsx
<Button tone="danger">
  Delete account
</Button>
```

`danger` 描述的是意图，而不是某个字面颜色。组件可以决定在不同主题、强制颜色模式或未来改版中如何表达这种意图。

不要提前加入所有想象中的状态。只有当证据表明某个选项代表反复出现的产品概念时，才把它加入公共 API。每个 prop 都会增加组件组合数量、文档、测试和兼容责任。

颜色不能单独承担信息传递。即使红色样式不可用或无法区分，“删除账户”文案、确认说明和警告图标也应让用户理解后果。

## 组合一次性变体

再假设一个临时万圣节页面需要橙色按钮和装饰字体：

![使用滴落装饰字体的橙黑色万圣节按钮](../../images/04_modern_component_architecture_15_03_a_spooky_button_with_orange_and_black_colors_and_a_wet_dripping_font.png)

如果给共享 API 添加 `tone="spooky"`，就会把活动专用例外写进通用组件。更合适的方式是在功能内部组合局部变体：

```jsx
/* components/SpookyButton.js */
import styled from 'styled-components';
import Button from './Button';

const SpookyButton = styled(Button)`
  background-color: orange;
  color: black;
  font-family: 'Spooky Halloween Font';
`;

export default SpookyButton;
```

要让 `styled(Button)` 生效，自定义 `Button` 必须把生成的 `className` 转发给真正接收样式的元素：

```jsx
function Button({
  className,
  type = 'button',
  children,
  ...delegated
}) {
  return (
    <ButtonRoot
      {...delegated}
      className={className}
      type={type}
    >
      {children}
    </ButtonRoot>
  );
}
```

调用方式保持显式：

```jsx
function HalloweenPage() {
  return (
    <SpookyButton>
      Sign up… if you dare!
    </SpookyButton>
  );
}
```

最终按钮会同时得到基础类和组合类：

```html
<button class="base-abc123 spooky-def456">
  Sign up… if you dare!
</button>
```

styled-components 会控制生成样式表的顺序，因此特异性相同的扩展规则可以覆盖基础声明。如果覆盖时反复需要提高特异性，通常说明基础组件缺少更清晰的变体或令牌边界。

## 有意识地设计逃生通道

转发 `className` 提供了通用样式逃生通道；通过 `...delegated` 转发原生 prop，则为 `aria-*`、`name`、`form` 和事件处理器等行为与可访问性属性提供扩展点。

好的可复用组件遵循一个原则：

> 让受支持的路径简单，让例外定制成为可能，但保持显式。

从约束最强到自由度最高，常见选择包括：

1. `tone="danger"` 这样的文档化语义 prop；
2. 插槽（slot）或子元素组合；
3. 只开放部分令牌值的 CSS 自定义属性；
4. 通过 `className` 组合局部变体；
5. 当行为或语义确实不同，创建独立组件。

不要让每个组件都接受 `backgroundColor`、`cornerRadius`、`hoverScale` 等任意视觉 prop。这样只会在 React prop 中重新制造一套没有结构的样式系统，也会让组合难以测试。

逃生通道同样带来责任：

- 保留基础组件的语义；
- 不能让自定义样式抹掉焦点或禁用状态；
- 说明 `className` 最终落在哪个 DOM 元素上；
- 把一次性覆盖放在拥有它的功能附近；
- 当某个覆盖反复出现并形成稳定模式时，把它提升为正式 API。

一致性很重要，但完全没有安全扩展点的组件库，往往会迫使开发者复制组件或绕过组件库。受控的灵活性，比无限制定制或绝对僵化都更容易形成一致系统。
