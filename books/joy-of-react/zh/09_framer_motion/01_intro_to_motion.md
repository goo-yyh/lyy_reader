# 主动到动议

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/01-framer-motion

不久前,我发表了一篇博客文章, [An Interactive Guide to Flexbox](https://www.joshwcomeau.com/css/interactive-guide-to-flexbox/)。它包括这些交互式演示单元:

显示主轴

哈罗

改为:

联合国

世界

初级轴

初级轴

弹性方向

线条

栏

线条

参数内容

弹性启动

中间

弹性结束

间距

环绕空间

空间均匀

弹性启动

对齐项目

缩放

弹性启动

中间

弹性结束

缩放

**Try fiddling with some of the controls along the bottom.** 4个儿童箱自行重新安排,按需要生长和滑动,以匹配选定的参数.

不过这种动画在历史上是 *incredibly* 难以实施。

你可能会认为你可以用一个 CSS 但可悲的是,这行不通:

```css
.wrapper {
  display: flex;
  justify-content: center;
  /* 🚫 Won't do anything: */
  transition: justify-content 500ms;
}
```

CSS 转换使我们能够在离散数值之间顺利地插入。 我们可以过渡 `opacity` 从 `0.5` 改为: `1`,或者我们可以过渡 `width` 从 `200px` 改为: `1000px`但我们不能像 `justify-content`也不可能动画 DOM 树形变化,如元素从一个母体移动到另一个母体,或者在 DOM.

2016年,我决定在此空间贡献一个解决方案. 我建了一个动画图书馆 [react-flip-move](https://www.npmjs.com/package/react-flip-move),它解决了一个非常具体的问题:列表重排顺序。

它可以处理这样的情况:

我放了一个 *lot* 在我的图书馆工作 几十小时 这让我对这些问题是多么的卑劣表示赞赏。 这太复杂了

几年前 我听说了一个新的动画图书馆 [Motion](https://motion.dev/). **And honestly, it totally blew my mind.**

这是 *so much more powerful* 比我的小动画库。 它能处理那些在我看来绝对不可能的事情。 不可思议.

后数年中用摩诃般若. 它已经成为我工具箱中不可或缺的部分. 它授权 Flexbox 演示你在上面看到的, 和许多其他互动演示 我创建。 我用它来 [Gradient Generator](https://www.joshwcomeau.com/gradient-generator/)还有我的 [JavaScript Operator Lookup](https://www.joshwcomeau.com/operator-lookup/) 工具 :

**Now, I should warn you:** 运动有一个相当陡峭的学习曲线。 要真正对它的工作方式感到舒服,需要大量的实践.

在这个模块中,我不想坚持以初学者友好为例. 我想给你看 *really cool* 那些东西, 那种我实际做的工作。 因此,本单元的练习很可能相当具有挑战性。

我会帮助你用Motion来建立一个基础,并且希望能给你一个关于这个工具可能存在的意义. 不过 *really* 成为一名运动专家 你需要继续练习

и琌 *pumped* 让你看看我们能做什么 运动。 让我们做到这一点!

> 重新命名为“ 运动 ” !
>
> 2024年末,Framer动议 [renamed to Motion](https://motion.dev/blog/framer-motion-is-now-independent-introducing-motion)其创作者Matt Perry从他的前雇主Framer那里获得了这一工具的权利。
>
> 在我看来,这是件好事! “Framer Motion”这个名称让许多开发者感到困惑,因为Framer被认为是一个原型工具,这给人留下了这样的印象:Framer Motion不是一个生产准备的工具。
>
> 同时,运动发展到了 有点超出 React。现在有Vue捆绑,甚至有些香草 JS 尽管这个模块里我们讨论的主要功能, JS (原始内容存档于2018-09-21). Explex.
>
> 这个单元的影片是在此变化之前拍摄的, 幸运的是,API本身没有改变,所以我们所报道的所有内容仍然相关且最新.
>
> 据我所知,你唯一需要改变的是 NPM 进口。 其他一切应该保持不变:
>
> ```js
> // Change this...
> import { motion } from 'framer-motion';
>
> // ...to this:
> import { motion } from 'motion/react';
> ```
