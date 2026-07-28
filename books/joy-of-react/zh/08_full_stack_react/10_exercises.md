# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/03.04-client-components-exercises

## 服务器组件和 styled-components

让我们去练习一下服务器和客户端组件!

这项工作需要一些上下文。 请观看这段短视频,

视频摘要

在这个过程中,我们一直在使用 CSS Modules 为了造型。 我之所以选择这一工具,是因为其“学习间接费用”数额最小。 如果你知道基本情况 CSS您可以开始使用 CSS Modules 马上就好 这个是 React 当然,不是 CSS 所以我选择了最快的速度

在我的项目中,我用的是另一种工具: [💅 styled-components](https://styled-components.com/).

我想加入一个关于这个的练习 因为最近有很多混乱 *viability* 页:1 styled-components很多人都说它和Next的App路由器或 React 服务器组件. 因此,在这个练习中,我们要挖掘这些主张。

**Even if you have no interest in styled-components, though, I think you'll benefit from attempting this exercise.** 最终 styled-components 是这个运动的“设定”, 但我们会遇到的问题 与你遇到的问题一样 NPM 需要运行在客户端上的软件包。 这不是 *really* 关于 styled-components这是关于 React 服务器组件.

好吧,所以这里的设置:

```jsx
'use client';
import React from 'react';
import styled from 'styled-components';

const MainWrapper = styled.main`
  width: 100%;
  max-width: 800px;
  padding: 16px 24px;
  margin: 0px auto;
  border: 1px solid hsl(0deg 0% 50% / 0.3);
  border-radius: 2px;
  background: white;
`;

function Home() {
  return (
    <MainWrapper>
      <h1>
        Exploring the trade-offs with half-gauge vs.
        full-gauge wire in laminated woodworking
      </h1>
      <h2>By Saanvi Agarwal and Vera Chauhan</h2>
      <hr />
      {/* ✂️ lots of <p> and <figure> tags here */}
    </MainWrapper>
  );
}

export default Home;
```

与 styled-components我们不写 CSS 输入 CSS 文档。 相反,我们附加块 CSS 可重用 React 组件。 在这个例子中,我们正在创建一个 `MainWrapper` React 组件。 当我们完成这个部件,我们会得到一个 `<main>` HTML 标记所有 CSS 声明自动适用。

**Here's the problem:** styled-components 有“运行时间”。 这意味着它需要执行一些 JavaScript 在浏览器中。 这在“传统”中是好的 React但它确实意味着任何 React 使用组件 styled-components 需要成为客户组件。 否则,我们会得到一个错误:

`createContext` 只在客户端组件中工作。 在文件顶部添加"使用客户端"指令以使用.

这类似于 `useState` 我们在上一课上看到的错误 。 发生在这里,因为 styled-components 使用 React 上下文 API 内部,上下文只能用于客户端组件.

所以:我们通过增加 `"use client"` 指令,以及 *does* 解决问题,但也意味着 *this entire component* 现在将捆绑并运往客户端。

我在这份总结中做了修剪, 但有相当一部分 *content* 本构成部分。 所有这一切 JSX 转录到一堆 `createElement` 电话:

```js
React.createElement(
  'h1',
  null,
  'Exploring the trade-offs with half-gauge vs. full-gauge wire in laminated woodworking'
),
React.createElement(
  'h2',
  null,
  'By Saanvi Agarwal and Vera Chauhan'
),
React.createElement('hr'),
React.createElement(
  'p',
  null,
  'To begin with, it is crucial to understand the concept of wire gauge. The term "gauge" refers to the diameter of a wire, with the gauge number being inversely proportional to the wire\'s diameter. In simpler terms, a smaller gauge number corresponds to a larger wire diameter, and vice versa. Half-gauge and full-gauge wires derive their names from their respective wire diameters, with half-gauge wire having a diameter that is half that of a full-gauge wire.'
),
// And on and on it goes...
```

这些要素都不是互动或动态的。 使用 React 服务器组件思维,我们不应该 *have* 把这些东西都纳入我们 JS 捆绑

你的任务就是 找到一个方法来保存这一切 *content* 在服务器组件中,但渲染 styled-components 在客户端组件中的内容。

祝你好运,玩得开心点!

> 视频跳过 。

**Acceptance Criteria:**

- 那个
  
  页 次
  
  构成部分
  
  页: 1
  
  应该是服务器组件( 无)
  
  "使用客户端"
  
  页:1
- 那个
  
  主操作器
  
  styled component 应为客户部分。
- 在客户端组件中应当包含尽可能多的代码 。

我承认,一个组件是否被用作客户组件可能并不明显;请不要担心! 全力以赴,然后看解题视频.

**Also:** 如果你想创造任何新的组件, 你可以做到这一点与 `new-component` 软件包 :

```bash
$ npx new-component YourComponentName
```

你可以这样 CodeSandbox 通过单击 `+` 图标并选择“新终端”。 这将允许您执行此终端命令 。

**Link to exercise code:**

- 从 Github
- 有关工作 CodeSandbox

**Solution:**

视频摘要

此视频的首个1/3. 我分享了下面的解码, 所以我不会在这里重复。

影片的其余部分专门回答这个问题: **what are the benefits of this refactor?** 我们搬家有什么好处? `MainWrapper` styled component 转到自己的客户端组件文件吗 ?

为了衡量这一点,我们要运行 `build` 命令 :

```bash
$ npm run build
```

我们很快会多谈建设和部署下一步的应用. 现在,我们分析一下这个过程中报告的衡量标准。

在我们重构之前 JS 捆绑是90.6kB:

![](../../images/08_full_stack_react_10_01_styled_components_build_before.png)

经过我们的重塑,我们的 JS 捆绑已减少到88.4kB:

![](../../images/08_full_stack_react_10_02_styled_components_build_after.png)

在解决中,我们不运送所有这些 `<p>` 和 `<figure>` 标记给客户端,它将捆绑减少2.2kB.

为了确定这是否是一个重大节省,我用了 [file transfer time calculator](https://www.beaming.co.uk/tools/file-transfer/file-transfer-time-calculator.asp). 在3 mbps的典型3G连接速度上,下载2.2kB需要0.01秒(10毫秒).

对于上下文来说,一个人类在100-300ms中眨眼,一般同意如果在<100ms>中发生一些事情,就会感到瞬间.

现在,公平地说,这不是 *only* 我们需要担心的下载时间, 这也是浏览器分析并执行附加时间 JavaScript 代码,用来给应用程序水分。 但是,即使我们10x的时间(即 *extremely* 保守派),仍然不可能在性能/用户体验方面产生明显差异.

值得记住的是,2023年中之前,随着 Next.js, *every single React component in every single React application was a Client Component.*

我们不是 *losing* 将每个组件都变成客户组件。 我们只是没有从这个新的优化中得益,它可能或可能不重要.

现在,在某些情况下,可能非常值得进行这种优化(例如,对于具有下列特性的组件) *lots* 内容,或 NPM 不应该依赖客户端的依赖性. 然而,我个人的外卖是 80/20规则在这里发挥作用。 改造20%的组件来利用 React 服务器组件可以负责80QQ的好处.

我们很快会更多地了解下一批应用的建设和部署.

> 视频跳过 。

**NOTE:** 即使你成功地解决了问题, 这是我建议观看的解答视频之一; 下半段的视频挖出测量标准, 看看实际的实际效益是什么。

> 解决方案代码
>

>
> 我的解决方案是移动 `MainWrapper` styled component 到它自己的文件 :
>
> ```jsx
> // src/components/MainWrapper/MainWrapper.js
> 'use client';
> import React from 'react';
> import styled from 'styled-components';
>
> const MainWrapper = styled.main`
>   width: 100%;
>   max-width: 800px;
>   padding: 16px 24px;
>   margin: 0px auto;
>   border: 1px solid hsl(0deg 0% 50% / 0.3);
>   border-radius: 2px;
>   background: white;
> `;
>
> export default MainWrapper;
> ```
>
> 然后,我更新了 `Home` 组成部分:
>
> ```jsx
> // src/app/page.js
> import React from 'react';
>
> import MainWrapper from '../components/MainWrapper';
>
> function Home() {
>   return (
>     <MainWrapper>
>       <h1>
>         Exploring the trade-offs with half-gauge
>         vs. full-gauge wire in laminated
>         woodworking
>       </h1>
>       <h2>By Saanvi Agarwal and Vera Chauhan</h2>
>       {/* ✂️ All the rest of the content trimmed out */}
>     </MainWrapper>
>   );
> }
>
> export default Home;
> ```
>
> 你当然可以 [view the full solution on Github](https://github.com/joy-of-react/next-styled-components/compare/solution).
