# 开始

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/02-framer-motion-basics

在开始使用“Hello World”的例子之前, 让我们谈谈如何滑动 DOM 节点周围。

视频摘要

因此,我们的目标是移动一个黄色球 当我们点击按钮:

我们合作的设定如下:

```jsx
import React from 'react';

function App() {
  const [isEnabled, setIsEnabled] = React.useState(false);

  return (
    <>
      <div className="yellow ball" />
      <button onClick={() => setIsEnabled(!isEnabled)}>
        Toggle
      </button>
    </>
  );
}

export default App;
```

何时 `isEnabled` 这是 `true`我想把球往下移60像素

第一步是导入 `motion` 工具栏 :

```jsx
import { motion } from 'motion/react';
```

然后,我们需要交换 我们希望的元素 与它的动能 `motion` 对应单位。 而不是制作 `<div>`我们会做一个 `<motion.div>`:

```jsx
<motion.div className="yellow ball" />
```

`motion.div` 是一个围绕原始元素的组件 `<div>`它做的一切 一个 `<div>` 它会沿着我设定的任何属性前进

`motion` 可以环绕任意 HTML 标记。 如果我做一个 `<motion.button>`它会产生一个 HTML `<button>`.

> 代理魔法
>
> 原本我以为 运动有这个巨大的指数 每个有效的 DOM 节点,数百个近乎相同的组件包裹. 结果发现他们在做一些更聪明的事
>
> 使用代理(就像我们和Immer一起看到的!), Motion能够拦截财产进入器. 然后,它把地产传递到Motion组件,并以此作为标记。
>
> 所以,我们从不担心 运动是否知道一些全新的或模糊 HTML 标记。 我们甚至可以用它 SVG 标签!

运动包装组件 给我们一些新的超能力。 我们可以应用一个动画与 `animate` 道具 :

就我们而言 我们希望球能根据 `isEnabled` 道具,所以我们这样结构:

```jsx
<motion.div
  className="example"
  animate={{
    y: isEnabled ? 0 : 60,
  }}
/>
```

何时 `isEnabled` 这是 `false`球向下移动60px。 具体来说,它将应用 CSS 变身, `translateY(60px)`.

默认情况下, Motion 使用 *spring physics.* 这比我们得到的贝塞尔曲线 更流畅 更像生命的动画 CSS 过渡。 默认的动画相当不错,但非常春润,这也许不是我们希望的.

我们可以用它定制 `transition` 属性。 例如,我们如何设置它来使用贝塞尔曲线:

```jsx
<motion.div
  className="example"
  transition={{
    type: 'tween',
    ease: 'easeInOut',
  }}
  animate={{
    y: isEnabled ? 0 : 60,
  }}
/>
```

不过,我强烈建议坚持春季物理学。 我们可以使用 `stiffness` 和 `damping` 属性 :

```jsx
<motion.div
  className="example"
  transition={{
    type: 'spring',
    stiffness: 200,
    damping: 25,
  }}
  animate={{
    y: isEnabled ? 0 : 60,
  }}
/>
```

我意识到这些数字可能是完全随机的, 你可以开始建立直觉 如何春物理工作在我的博客文章中, [A Friendly Introduction to Spring Physics](https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/).

但是,我们刚刚完成了“你好世界”的执行工作。 还有一件事要说

当第一页上载时,我们的黄球滑下:

这是因为 `animate` 道具包括一个输入动画的外框. 它能动画到最初指定的值.

在许多情况下,这其实是一件好事,但并不总是我们想要的. 我们可以用这个来禁用 `initial` 道具 :

```jsx
<motion.div
  initial={false}
  className="example"
  transition={{
    type: 'tween',
    ease: 'easeInOut',
  }}
  animate={{
    y: isEnabled ? 0 : 60,
  }}
/>
```

这是典型的动静! 我们进口我们的 `motion` 工具,交换 DOM 节点我们要为它们激活 `motion.x` 过渡过程 `transition` Prop,并定制动画. 那个 `animate` 当我们有特定值时,便使用道具,或者我们可以使用 `layout` 道具,稍后再谈

> 视频跳过 。

你可以开始建立直觉 如何春季物理工作 我的博客文章, [A Friendly Introduction to Spring Physics](https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/)您也可以更多地了解 `motion` 构成部分 [Motion docs](https://motion.dev/docs/react-motion-component).

以下是以上视频的最终代码:

> 打破大组件规则?
>
> 早在模块一,我们得知 [“big component rule”](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03.02-basic-syntax): 组件必须以大写字母开头。
>
> 例如,这行不通:
>
> ```jsx
> function greeting() {
>   return <p>Hi there!</p>;
> }
>
> root.render(<greeting />);
> ```
>
> 当这个 JSX 编译为 JavaScript它认为 `<greeting>` 是一个本地人 HTML 标记。 因此,它将使用一个字符串,而不是引用我们的组件:
>
> ```js
> root.render(React.createElement('greeting'));
> ```
>
> 为了解决这个问题,我们的部分必须从大写字母开始:
>
> ```jsx
> function Greeting() { ... }
>
> root.render(<Greeting />);
> // Compiles to:
> // React.createElement(Greeting);
> ```
>
> 开始了 现在, `Greeting` 这是对我们职能的参考。
>
> 不过... 那个 `motion` 助手组件没有大写字母! 不知何故,它仍然正确编译:
>
> ```jsx
> root.render(<motion.div />);
> // Compiles to:
> // React.createElement(motion.div);
> ```
>
> “大组件规则”之所以存在,是因为编译器可以辨别我们是否想要使内置标记像 `<button>`,或自定义组件,例如 `Button`. **But this rule doesn't apply when our components are properties on an object.**
>
> 内 HTML标签上不允许有期 `<motion.div>` 无效 HTML 语法. 这样编译器就不会 *need* 依赖资本化;它立即知道,这必须是一个组成部分。

> 动议+ styled-components
>
> 如果你用过 styled-components 以前,这个API应该看起来很熟悉。 我们利用帮手 `styled.div` 或 `styled.h1` 创建微型 React 带有烤箱样式的组件。
>
> 你可能会想,我们怎么用这两个工具?
>
> 我们可以用 *composition:*
>
> ```jsx
> const RedButton = styled(motion.button)`
>   color: red;
> `;
> ```
>
> `RedButton` 仍然会使 `motion.button`,以及任何被宣布的风格。
>
> 在某些情况下,您可能想要根据某种道具选择性地制作一个运动组件 。 我们可以使用 `as` 道具 :
>
> ```jsx
> function Button({ isAnimated, ...delegated }) {
>   return (
>     <RedButton
>       {...delegated}
>       as={isAnimated ? motion.button : 'button'}
>     >
>     </RedButton>
>   )
> }
>
> const RedButton = styled.button`
>   color: red;
> `;
> ```
>
> 如果 `isAnimated` 道具是事实, `RedButton` 将使用 `motion.button` 作为样式的组件。 否则, `<button>`.
