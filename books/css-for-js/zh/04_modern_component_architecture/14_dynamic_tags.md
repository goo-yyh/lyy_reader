# 动态标记

Source: https://courses.joshwcomeau.com/css-for-js/03-components/13-link-button

在这个课上,我们看看如何使用多态 `as` 要动态更改标签的道具 styled-components {\fn黑体\fs22\bord1\shad0\3aHBE\4aH00\fscx67\fscy66\2cHFFFFFF\3cH808080}让大家知道

> 视频跳过 。

我们的解决方案是:

这是另一个简单的例子,这次用 React 路由器 `Link` 而非普通锚 :

```jsx
import { Link } from 'react-router-dom';

function Button({ href, children }) {
  return (
    <Wrapper to={href} as={href ? Link : 'button'}>
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  /* styles */
`;

render(<Button href="/">Hello</Button>);
```

读更多 [styled-components documentation](https://styled-components.com/docs/api#as-polymorphic-prop).
