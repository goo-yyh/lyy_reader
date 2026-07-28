# 与 styled-components

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/06-with-styled-components

## (备选课程)

当我们写的时候 CSS 与 styled-components我们所有的风格都带有一个特定的成分 那个 `@keyframes` 但是,规则是要在全球宣布的。 我们如何使用 `@keyframes` 与 styled-components?

幸好图书馆有这个功能

我们可以进口 `keyframes` 从 styled-components 软件包,并像这样使用:

```jsx
import styled, { keyframes } from 'styled-components';

function App() {
  return <FloatingCircle />;
}

const float = keyframes`
  from {
    transform: translateY(10px);
  }
  to {
    transform: translateY(-10px);
  }
`;

const FloatingCircle = styled.div`
  animation: ${float} 1000ms infinite alternate ease-in-out;
`;
```

那个 `keyframes` 函数使用标记的模板文字来称呼,就像 `styled` 帮助函数 。

为了应用我们的动画,我们插在风格中,用于特定的组件.

这是件好事! 虽然这似乎是一种毫无意义的摩擦, **it removes the possibility for naming conflicts.**

香草酱 CSS, `@keyframes` 定义是全球性的。 如果我们创建一个键框动画,叫做 `fadeIn`,我们应用程序中的任何组件都可以使用此动画. 如果我们团队的另一开发者 也决定给他们的动画命名 `fadeIn`其中一个动画会覆盖另一个

内 styled-components,每个动画都得到了一个独特的,随机的名称,就像组件类一样! 盖下,这个 `float` 动画可能实际上被命名 `exvRVV` 或 `BozTiK`.

除了这个区别,键框动画在 styled-components 函数完全类似 `@keyframes` 以香草书写的声明 CSS.

学习更多在 [styled-components documentation](https://styled-components.com/docs/api#keyframes).
