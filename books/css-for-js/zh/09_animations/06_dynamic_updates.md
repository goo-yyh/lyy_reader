# 动态更新

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/05-dynamic-updates

目前为止,我们所看到的所有例子都涉及到一个动画在页面负载(或者在规定延迟之后)上右运行.

不过,这不是一个正确的思考方式。 没有规则说动画需要立即发生!

更准确的说法是,动画一旦有效动画被监听后,动画会立即开始使用. `animation` 属性。 使用 JavaScript,我们可以在任何时刻动态地补充:

当页面加载时, `animation` 属性设定为 `undefined`,所以什么都没有发生。 但是,当用户点击“可动画”按钮时,该属性将被更新到 `jump 1000ms infinite`。此时此刻 `animation` 属性设置为有效值,动画开始。

如果再次点击按钮, `animation` 返回为 `undefined`,则动画被禁用。

## 玩耍和流泪

你可能在上面的例子中注意到: 使动画失效会导致一些漂亮的罐头过渡:

当我们移除 `animation` 财产,所有 CSS 输入 `from` 和 `to` 块立即蒸发。 元素会回到默认状态 CSS.

这被称为“中断”。 `@keyframes` 动画不善处理中断.

在某些情况下,有一种工具可以提供帮助,不过: **play states.**

以下是最新的例子:

```html
import React from 'react';
import styled from 'styled-components';

function App() {
  const [
    animated,
    setAnimated
  ] = React.useState(false);
  
  return (
    <Wrapper>
      <Box
        style={{
          animationPlayState: animated
            ? 'running'
            : 'paused',
        }}
      />
      <button
        onClick={() => {
          setAnimated(!animated);
        }}
      >
        {animated
          ? 'Pause animation'
          : 'Start animation'
        }
      </button>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 32px;
  height: 100vh;
`;

const Box = styled.div`
  width: 80px;
  height: 80px;
  background: slateblue;
  animation: jump 1000ms infinite;
`

export default App;
```

(快速提醒: 设置时样式为“ 骆驼卡塞” ) JavaScript. `animationPlayState` 设置 CSS 属性 `animation-play-state`.)

之前,我们一直在积极应用和删除动画。 在这个更新的示例中,动画总是被应用(在 `Box` 样式组件,但我们在运行和暂停之间动态切换它。

`paused` 就像遥控器上的暂停按钮 所有东西都冻结了 把它带回 `running` 会从它留下的地方接起

`animation-play-state` 已经 [excellent browser support](https://caniuse.com/?search=animation-play-state)一路回到IE10

并不是很多动画需要"暂停"的功能,但在你的后口袋中却是一个整洁的属性!

## 动画与过渡

你可能会在想: 我什么时候用? `@keyframes`,何时使用 `transition`?

有些东西只是 `@keyframes` 可以做到这一点:

- 循环动画
- 多步动画
- 可暂停动画

我们 *can* 做一些这些东西从 JS如果我们真的想的话 但通常,它更容易使用 `@keyframes`.

如果动画在页面加载或组件挂载时需要立即运行,则最容易使用 `@keyframes`.

另一方面,我到达 `transition` 当我 CSS 将因某些应用程序状态或用户动作而更改。 我用它来平息 价值观之间的艰难转变。

这两种工具都服务于略微不同的目的,需要一些实践来建立直觉,用于何时.
