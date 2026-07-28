# 图标

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/12-icons

图标是每个现代应用中 一个超重要部分

在网络上,执行它们有两种常见的方法: 我们可以使用一个"icon字体",每个字符会解决一个图标而不是一个字母,或者我们可以使用 SVG,每个图标都是内线 SVG DOM 节点。

两者中,我 *much* 选择 SVG 由于许多原因,

- SVG往往看起来更脆,更锋利.
- 它们较易定位和使用(
  
  宽度
  
  改为
  
  字体大小
  
  更有意义!
- 它们可以更容易获得。
- 它们可以是多色的.
- 它们可以被调整和动画化.

在这个课上,我们会学会如何使用现代 SVG 图标包 JavaScript 框架。

> 何谓 SVG?
>
> SVG 代表“可伸缩矢量图形”。 与JPEG和PNG等其他图像格式不同,后者存储关于特定像素颜色的二进制信息, SVG 存储如何绘制图像中形状的数学指示。
>
> 写在XML, 意思是它看起来非常像 HTML这里是"你好世界" SVG 绘制一个粉红色圆:
>

>
> ```svg
> <svg
>   viewBox="0 0 100 100"
>   fill="none"
>   xmlns="http://www.w3.org/2000/svg"
> >
>   <circle cx="50" cy="50" r="40" stroke="black" fill="pink" />
> </svg>
> ```
>
> 您可以保存到名为的文件 `circle.svg` 和任何其他图像格式一样使用(例如, `<img src="/circle.svg" />`). 但你也可以直接将代码复制/复制到您的 HTML。这被称为“内在 SVG":
>
> ```html
> <html>
> <body>
>   <h1>Hello World</h1>
>   <div class="icon-wrapper">
>     <svg
>       viewBox="0 0 100 100"
>       fill="none"
>       xmlns="http://www.w3.org/2000/svg"
>     >
>       <circle cx="50" cy="50" r="40" stroke="black" fill="pink" />
>     </svg>
>   </div>
> </body>
> </html>
> ```
>
> 当我们加入我们的SVG, 我们可以瞄准 单个子元素与 CSS 和 JS!
>
> ```css
> /* This will change the circle from pink to green! */
> .icon-wrapper circle {
>   fill: green;
> }
> ```
>
> SVG 这是一个不可思议的技术, 它在网络上的存在 打开各种迷人的门。 不幸的是,我们在这个课程里不会多探索它们, 虽然我绝对计划 制作教育材料 SVG 未来!

## 流行图标集

除非你手头有设计团队,否则你很可能想要使用之前存在的图标集,而不是从零开始创建.

这里有一些我最喜欢的:

- 羽毛图标
- 磷酸盐图标
- 双月
- 材料设计图标

> 关于 Feather 图标的更多信息
>
> 我分享更多关于我如何在宝藏之旅里使用羽毛图标的信息:
>
> - 羽毛图标

## 使用图标

当您访问主页获取图标包时, 可以选择下载个人 SVG 每个图标的文件。

如果使用的话 React您还需要转换每个 SVG 文件到 JSX,以便用作 React 组件。 还有 [online tools that can help with this](https://svg2jsx.com/)但是如果你有几十个或数百个圣像, 最终会很辛苦。

幸运的是,有些包裹可以帮助我们!

内 React例如,费瑟的创造者创造了一个 NPM 软件包, `react-feather`。费瑟图标可以导入并渲染:

```jsx
import React from 'react';
import { HelpCircle } from 'react-feather';

function Something() {
  return (
    <div>
      <HelpCircle />
    </div>
  );
}
```

存在类似的软件包 [Vue](https://www.npmjs.com/package/vue-feather), [Angular](https://www.npmjs.com/package/angular-feather),甚至 [Svelte](https://www.npmjs.com/package/svelte-feather-icons).

> 图标和无障碍
>
> 必须记住,我们的一些用户会使用我们的产品配有屏幕阅读器而不是典型的显示器. 屏幕阅读器可以精确地支配我们页面上的文字,但他们不知道如何应对我们 SVG 图标。
>
> 使用屏幕阅读器为人们添加额外文本信息的方法有很多. 这是我最喜欢的:
>
> ```jsx
> <button>
>   <HelpCircle />
>   <span class="visually-hidden">
>     Visit the help center
>   </span>
> </button>
> ```
>
> 欲了解更多关于 `.visually-hidden` 同学们,看看 [“Hidden Content” lesson](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/18-hidden-content#hiding-from-screens).
>
> 如果选择使用图标字体,则会面临额外的挑战:图标被映射成随机字符,可以产生加带的输出来屏幕阅读器. 你需要添加一个 `aria-hidden` 至图标元素(以及提供倒置文本,使用视窗隐藏)。

## 间隔问题

为了所有的利益 SVG 图标带来,有一个超常见的, 超令人沮丧的问题。

举个例子:

```html
import styled from 'styled-components';

import { Home } from 'react-feather';

function Header() {
  return (
    <Button>
      <Home />
    </Button>
  );
}

const Button = styled.button`
  padding: 0;
  border: 2px solid black;
`

export default Header;
```

我们的按钮没有垫子, 但是有一个明显的,不对称的底间距。

慢慢考虑一下 你能知道这个空间是从哪里来的吗?

(保持滚动的答案)

罪魁祸首是我们早些时候在非常不同的背景下看到的。 问题是 SVG 元素的默认值为 `display: inline`,以及 [inline elements have "magic space"](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/09-flow-layout#inline-elements-have-magic-space).

使用一个图标包可以使这变得有点棘手,因为我们可能或可能无法访问下面的 SVG 键。 我喜欢解决这个 CSS,使用后代选择器:

```html
import styled from 'styled-components';

import { Home } from 'react-feather';

function Header() {
  return (
    <Button>
      <Home />
    </Button>
  );
}

const Button = styled.button`
  padding: 0;
  border: 2px solid black;

  & > svg {
    display: block;
  }
`

export default Header;
```

> 这难道不是一种坏做法吗?
>
> *In general*我并不喜欢用组件驱动的方式筑巢 JavaScript 框架。
>
> 尼斯廷使得人们更难理解风格从何而来;关于解决方案的辉煌之处如: styled-components 是一个元素的所有样式都位于一个位置*。 我们可以巧妙地边步解决这么多问题 把我们的风格和元素联系起来 当我们开始和后代选择者作乱时,我们打开各种麻烦的大门(如特殊战争).
>
> 但在这种情况下, SVG 是由第三方组件创建的元素。 我为第三方部件破例
>
> 这就是为什么它不同: 我没有能力写作风格 在内部 `Home` 部件,因为它被套在了一个 NPM 软件包。 所以说,我的 `Header` “采用”部分。 它成为风格的单一来源.
>
> 最重要的是,我们不以自己的风格"胜任". 当我写一个声明, 我不应该担心 其它的风格 在应用程序中 可能覆盖它。 用这个办法,我所有的风格都是为了这个 `<svg>` HTML 元素位于一个位置。 这才是重要的
