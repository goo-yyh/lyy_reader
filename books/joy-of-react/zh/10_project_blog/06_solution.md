# 解决方案

Source: https://courses.joshwcomeau.com/joy-of-react/project-blog/03.01-solution

> 后15年更新
>
> 正如我们在这个模块中所看到的那样, 接下来的15个API是同步的, `params`, `searchParams`,以及 `cookies`。下面的解析视频被录制在更早的 Next 版本上,所以没有使用 `await` 这些值的关键词 。
>
> 另外,自这些视频被拍摄以来,Framer Motion已经改名为Motion. 幸运的是,API是相同的,但任何从库中进口东西的组件都应该从 `motion/react` 而不是 `framer-motion`.
>
> 这些问题已经确定在 GitHub因此,请检查“View溶液代码”链接,以查看最新的解决方案。

## 行动1:员额主页清单

> 视频跳过 。

- 查看解决方案代码 Github

## 活动2: 显示 MDX

> 视频跳过 。

- 查看解决方案代码 Github

> 与悬疑优化?
>
> 你可能会在想:我们是否应该用Suspense来优化这个页面加载体验?
>
> 答案有点复杂。 我们会深入探讨的 [in a special bonus lesson](https://courses.joshwcomeau.com/joy-of-react/project-blog/04-suspense-investigations).

## 作业3:添加元数据

> 视频跳过 。

- 查看解决方案代码 Github

## 演练 4: 有亮度的代码片断

> 视频跳过 。

- 查看解决方案代码 Github

> 关于代码片段工具的建议
>
> 当我重建我的 [personal blog](https://joshwcomeau.com/) 2024年,我原本计划使用Bright,但我遇到了一些问题。 具体来说,我需要一个代码片段工具,可以 *also* 运行在客户端上,因为我的一些代码片段在客户端上动态更新(例如我底部的片段) [Gradient Generator tool](https://www.joshwcomeau.com/gradient-generator/)).
>
> 我最后还是用了 [Shiki](https://shiki.style/) 相反,这是一个更低级的工具,它提供了更多的控制和定制。 我不得不在博客上从动态渲染到静态渲染, 因为按需运行让服务器侧面的渲染速度大大放慢。
>
> 如果你不需要动态代码片段, 也不想要建立超定制, 如果你不知道在自己的项目中使用哪种工具,我建议从Bright开始;如果你碰到路障,你总是可以迁移到别的地方。

## 演练 5: 动画分割部件

### 5A: 渲染嵌入式组件

> 视频跳过 。

> 当前错误
>
> 在上述解决方案中,我犯了一个错误:我忘了包括 `"use client"` 在进行动态导入的文件中:
>
> ```diff
> // /src/components/DivisionGroupsDemo/index.js
> +"use client";
>
>
> import dynamic from 'next/dynamic';
>
> const DivisionGroupsDemo = dynamic(() =>
>   import('./DivisionGroupsDemo')
> );
>
> export default DivisionGroupsDemo;
> ```
>
> 不幸的是,加上这一行,增加了“未设定内容的闪烁”:
>
> 我打开了 [an issue on Github](https://github.com/vercel/next.js/issues/62940)我希望这个bug 将会在未来的版本 Next.js.
>
> 取决于哪一个 CSS 您使用的解决方案, 这可能是问题 。 不过如果你用 CSS Modules我建议暂时取消懒惰行为 直到这个问题得到解决

- 查看解决方案代码 Github

### 5B:带有动画的动画

> 视频跳过 。

- 查看解决方案代码 Github

### 5C:连接“剩余”

> 视频跳过 。

- 查看解决方案代码 Github

> 撞车?
>
> 在影片中, 这个术语是指开发者关注浅析/不重要细节的倾向.
>
> 西里尔·帕金森早在1957年就发明了这个术语. 从 [Wikipedia](https://en.wikipedia.org/wiki/Law_of_triviality):
>
> > 帕金森提供了一个虚构的委员会的例子,该委员会的工作是批准核电站的计划,将其大部分时间花在讨论相对次要但容易产生问题上,例如工作人员自行车棚使用哪些材料,而忽略了厂房本身的拟议设计,而这种设计则更为重要,是一项困难和复杂得多的任务.

> 替代解决方案
>
> 有几位学生找到了另一种方法解决这个问题:
>
> ```js
> {range(remainder).map((index) => {
>   // get layout index from the end, minus 1 to account for 0 indexing
>   const finalIndex = numOfItems - 1
>   const layoutIndex = finalIndex - index;
>   const layoutId = `${id}-${layoutIndex}`;
>
>   // Rest unchanged
> })}
> ```
>
> 而不是计算前几组中的项目 而是从头算起
>
> 我觉得这是一个聪明的方法。

> 使用 CSS 改为 JS
>
> 在解决方案视频的末尾,我们谈到以下事实,即这些物品似乎是“跨越”的,堆放在“剩余区域”的前面。 我们利用 `.reverse()`:
>
> ```jsx
> <div className={styles.remainderArea}>
>   <p className={styles.remainderHeading}>
>     Remainder Area
>   </p>
>
>   {range(totalNumInGroups, numOfItems)
>     .reverse()
>     .map((index) => {
>       const layoutId = `${id}-${index}`;
>
>       return (
>         <motion.div
>           key={layoutId}
>           layoutId={layoutId}
>           className={styles.item}
>         />
>       );
>     })}
> </div>
> ```
>
> Discord 用户 *Northerner_V1* {\fn黑体\fs22\bord1\shad0\3aHBE\4aH00\fscx67\fscy66\2cHFFFFFF\3cH808080}我们意识到 CSS。我们不反转数组,而是可以翻转它们用 `flex-direction`:
>
> ```css
> .remainderArea {
>   position: relative;
>   display: flex;
>   flex-direction: row-reverse;
>   justify-content: center;
>   align-items: center;
>   /* The rest unchanged */
> }
> ```
>
> 虽然这个替代解决方案不会在实质上影响性能或用户体验, 一般来说,最好解决其中的布局问题 CSS 而不是 JS.

## 第6项:圆形颜色部件

> 视频跳过 。

- 查看解决方案代码 Github

## 练习 7: 黑暗模式

> 视频跳过 。

- 查看解决方案代码 Github
