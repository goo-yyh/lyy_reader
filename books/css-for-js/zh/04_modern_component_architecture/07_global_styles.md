# 全局样式

Source: https://courses.joshwcomeau.com/css-for-js/03-components/07-global-styles

与 styled-components,我们所写的样式与创建的元素有着不可磨灭的联系. 在一个由组件驱动的框架内, React这是你想要的,大部分时间。

但全球风格呢? 喜欢 CSS 重排, 以及本地的一些基线样式 HTML 元素吗?

styled-components 用于创建全局样式的特定 API :

```jsx
// GlobalStyles.js
import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    font-size: 1.125rem;
  }

  body {
    background-color: hsl(0deg 0% 95%);
  }
`;

export default GlobalStyles;
```

这个API和 `styled` 目前为止我们所见到的帮助者:它被称为使用标记模板文字,它返回了一个我们能在我们的应用中渲染的组件:

```jsx
// App.js
import GlobalStyles from '../GlobalStyles';

function App() {
  return (
    <Wrapper>
      <Router>
        {/* An entire app here! */}
      </Router>

      <GlobalStyles />
    </Wrapper>
  )
}

export default App;
```

当 `GlobalStyles` 将输入全部 CSS 输入 `<head>` 使用这些样式。

你在哪里制造这个组件并不重要; 将它置于你的应用的其余内容之上或之下没有重大优势。 我通常会把它列入我的顶级 `App` 组件,让我知道这是 *always* 我把它放在其余部分 JSX 在那个组件中,这样它就可以离开。

## 全球样式图案

让我们谈谈何时以及如何利用全球风格!

> 视频跳过 。

> 更新: 我的全球风格
>
> 我个人在新项目中使用的一套全球风格基线,
>
> - 现代 CSS 重设
