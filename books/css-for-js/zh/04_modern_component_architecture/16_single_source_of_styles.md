# 样式的单一来源

如果其他组件可以随意深入并覆盖某个组件的内部样式，这个可复用组件很快就会变得难以理解。上下文样式提供了一种更清晰的做法：组件自己声明在已知结构中应如何变化，同时继续掌管自己的全部样式。

假设 `TextLink` 默认显示为蓝色且没有下划线；当它位于引用内容中时，则应继承引用文字的颜色并显示下划线。

## 组件选择器

styled-components 允许在一个样式组件的选择器中引用另一个样式组件。被引用的父组件需要先声明：

```jsx
const QuoteContent = styled.blockquote`
  margin: 0;
  padding-inline-start: 1rem;
  border-inline-start: 3px solid currentColor;
`;

const TextLink = styled.a`
  color: blue;
  text-decoration-line: none;

  ${QuoteContent} & {
    color: inherit;
    text-decoration-line: underline;
    text-underline-offset: 0.15em;
  }
`;

function Example() {
  return (
    <>
      <TextLink href="/shipping">Read the shipping policy</TextLink>

      <QuoteContent>
        Design is not just what it looks like.{' '}
        <TextLink href="/design-notes">Read the notes</TextLink>
      </QuoteContent>
    </>
  );
}
```

生成的选择器表达的是“作为 `QuoteContent` 后代的 `TextLink`”。其中 `&` 代表 styled-components 为 `TextLink` 生成的选择器。

选择器的方向很重要。如果把 `${TextLink} { ... }` 写进 `QuoteContent`，父组件就开始负责子组件的内部细节。把上下文规则放在 `TextLink` 内，默认样式和上下文样式便能集中在同一处阅读。

styled-components 文档把这种模式称为[引用其他组件](https://styled-components.com/docs/advanced#referring-to-other-components)。被引用的值必须是样式组件，因为 styled-components 需要取得它生成的类名。

## 为什么不传 prop

当差异代表调用方需要明确做出的选择时，prop 很合适：

```jsx
<TextLink emphasis="quiet" href="/details">
  View details
</TextLink>
```

如果规则应始终随结构生效，prop 就不那么合适了。要求每个链接都写上 `context="quote"`，等于要求所有调用方记住同一条设计约束。链接来自 Markdown 或内容管理系统时，甚至可能没有机会添加这个 prop。

上下文选择器能让约束自动生效：把链接移入或移出 `QuoteContent`，外观会随之变化，而链接自身的 prop 无须改变。

## 控制依赖范围

为了在样式中引用父组件，子组件模块必须导入它，因此会形成明确的模块依赖。这并不必然增大每个产物——最终结果取决于打包器和代码拆分边界——但若低层组件导入了功能页面，就可能让依赖方向倒置、带入不必要的代码，甚至形成循环依赖。

组件选择器适合小型可复用组件之间稳定而常见的关系，例如引用中的链接、按钮组中的按钮。若只是某个功能页面的一次性外观，最好在该功能附近组合出一个专用组件。

## 练习

创建一个 `ButtonGroup`，让相邻按钮看起来共用一条完整轮廓。把与上下文有关的边框和圆角规则保留在 `Button` 内，并确认独立使用的按钮不受影响。这个练习检验的核心原则是：发生变化的组件仍然拥有这些变化样式。
