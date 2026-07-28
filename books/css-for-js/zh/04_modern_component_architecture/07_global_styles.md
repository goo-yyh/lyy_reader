# 全局样式

大多数 styled-components 规则都属于某个生成的组件类，但有些样式本来就应作用于整个文档，例如 reset、根级设计令牌、字体声明，以及原生元素的基础规则。

styled-components 为此提供了 `createGlobalStyle`：

```jsx
// GlobalStyles.js
import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    color-scheme: light;
    font-family: system-ui, sans-serif;
  }

  body {
    margin: 0;
    background-color: hsl(0deg 0% 95%);
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
  }
`;

export default GlobalStyles;
```

`createGlobalStyle` 使用与 `styled` 相同的 tagged-template 语法，但它返回的组件不会把规则限制在某个生成类名下。应在应用根部附近渲染一次：

```jsx
// App.js
import GlobalStyles from '../GlobalStyles';

function App() {
  return (
    <>
      <GlobalStyles />
      <Router>
        {/* The application */}
      </Router>
    </>
  );
}

export default App;
```

组件挂载后，规则会插入 styled-components 管理的样式表。把它放在稳定的顶层位置，既方便查找全局层，也能避免路由级代码反复添加和移除基础样式。

## 哪些样式适合全局定义

常见的合理内容包括：

- 统一 `box-sizing`；
- 设置 body 的默认外边距、背景、文字颜色和字体；
- `@font-face` 声明；
- 作为设计令牌使用的根级自定义属性；
- 让表单控件继承字体；
- 为媒体和排版元素设置经过审慎选择的默认值。

组件专用的布局、间距、颜色和交互状态仍应留在组件内部。像 `.card h2` 这样的全局选择器会悄悄把无关标记耦合起来，而局部样式组件能明确表达所有权。

## 保持基础规则克制

reset 应消除浏览器之间不一致的默认值，但不应抹掉有用行为。尤其要注意：

- 保留清晰可见的键盘 focus；
- 除非组件提供等价提示，否则不要移除列表标记；
- 确保语义化元素在 JavaScript 运行前仍可使用；
- 在不同浏览器和操作系统上测试表单控件；
- 对任何有意改变原生行为的全局规则进行说明。
