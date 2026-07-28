# styled-components 入门

styled-components 会把一段样式定义转换成 React 组件：

```jsx
const Button = styled.button`
  font-size: 2rem;
`;
```

这套语法基于[带标签的模板字面量](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates)。`styled.button` 相当于一个标签函数：JavaScript 会把模板中的静态文本和插值分别传给它。库再将这些信息转换成 CSS，并返回一个会挂载生成类名的组件。

## 嵌套选择器

styled-components 使用 [Stylis](https://stylis.js.org/) 处理 CSS，因此支持嵌套。在样式定义内部，`&` 代表最终生成的类：

```jsx
const Button = styled.button`
  display: flex;

  &:hover {
    color: red;
  }
`;
```

生成结果在概念上等价于：

```css
.abc123 {
  display: flex;
}

.abc123:hover {
  color: red;
}
```

`&` 是当前选择器的占位符，因此同样可以写成 `&:first-of-type`、`&[aria-pressed='true']` 或 `&::before`。

原生 CSS 现在已经支持 [CSS 嵌套](https://www.w3.org/TR/css-nesting-1/)，其中也包括 `&` 嵌套选择器。styled-components 仍需要自行处理样式，因为它还要生成并挂载组件类名。在 styled-components v6 中，自动添加浏览器前缀默认关闭；只有项目的浏览器兼容策略确实需要旧前缀时，才应通过 `StyleSheetManager` 启用。

## 命名与语义

JavaScript 组件名不必在整个应用中唯一。许多文件都可以各自定义一个名为 `Wrapper` 的局部组件，styled-components 会为每个定义生成不同的类名。

`styled` 对象为 HTML 和 SVG 元素提供了对应入口，例如 `styled.div`、`styled.a`、`styled.cite` 和 `styled.canvas`。选择正确的底层元素依然很重要：添加样式不会改变元素的语义、键盘行为或可访问性约定。

## 完整示例

下面的组件使用符合语义的引用标记，同时把样式限制在组件内部：

```jsx
import styled from 'styled-components';

export function Quote({ children, author }) {
  return (
    <Wrapper>
      <blockquote>{children}</blockquote>
      <cite>{author}</cite>
    </Wrapper>
  );
}

const Wrapper = styled.figure`
  margin: 2rem 0;
  padding-left: 1.25rem;
  border-left: 4px solid hsl(250deg 60% 60%);

  blockquote {
    margin: 0;
    font-size: 1.25rem;
  }

  cite {
    display: block;
    margin-top: 0.75rem;
    color: hsl(0deg 0% 35%);
  }

  &::before {
    content: '“';
    font-size: 3rem;
    line-height: 0;
  }
`;
```

嵌套的 `blockquote` 和 `cite` 选择器只会作用于 `Wrapper` 内部；`&::before` 则选中生成类名自身的伪元素。

伪元素应统一使用双冒号，例如 `::before` 和 `::placeholder`。少数早期伪元素仍接受单冒号写法，但双冒号符合当前规范，也适用于较新的伪元素。

关于引用内容的语义结构，可以继续阅读 [CSS-Tricks 的 quotation、citation 与 blockquote 指南](https://css-tricks.com/quoting-in-html-quotations-citations-and-blockquotes/)。

## `css` prop

配置好所需的编译转换后，styled-components 也支持 `css` prop：

```jsx
const Title = ({ id, children }) => {
  return (
    <h1
      id={id}
      css={`
        font-size: 2rem;
        font-weight: bold;
      `}
    >
      {children}
    </h1>
  );
};
```

它与 React 的 `style` prop 不同：`css` prop 会生成 CSS 规则，因此可以表达选择器、伪类和媒体查询，而不仅是内联样式属性。

代价主要在可读性。与 JSX 共置一小段规则可能很方便，但大段样式会让组件结构难以浏览。如果样式拥有独立变体、语义或复用价值，应提取成具名的样式组件。

可以参考 styled-components 文档中的 [`css` prop](https://styled-components.com/docs/api#css-prop)，了解编译器要求和当前 API 细节。
