# 共享布局练习

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/04.02-shared-layout-exercises

## 正在完成我们不可替换的部件处理器

在上一课中,我们看到如何使用“不可战胜”的方法,使每个部件都有独特的特性。 这样我们可以处理单个部件 :

我提出的解决方案并不完全完整. 你的任务就是完成这个任务!

这段影片解释了你需要做什么:

视频摘要

这项工作分两部分:

1. 将上下箭头连接起来。
2. 当一个部件在框间移动时,应该放在其新组的末尾。

对于#1,目标是匹配原始可替换解决方案中的行为. “ 下” 箭头应处理最后一个未处理的部件 。 “ Up” 箭头应打开第一个处理过的部件 。

对2号来说,很难解释 希望影片能更清晰一点

当我们在收件箱中点击一个部件时,它会跳回收件箱,但它 *remembers its original position*:

这感觉很奇怪 相反,当一个部件被处理和还原时,它应该转到 *end* 该组成员:

更具体地说,逻辑是:

- 当部件被处理时,应将其拉到
  
  开始
  
  该组成员。
- 当一个部件未处理/ 返回时, 应将其推到组的末尾 。

> 视频跳过 。

**Acceptance Criteria:**

- 点击“ 下” 按钮时, 将单个部件标为
  
  已处理
  
  。它应该在收件箱中选择最后的未处理部件。
- 单击“ 上” 按钮, 将第一个处理的部件标为
  
  未处理
  
  .
- 如果单击 Up/Down 按钮时, 相关框中没有部件, 则应该没有效果 。 不应出错 。
- 当部件被处理时,它们应该堆放在
  
  开始
  
  会 议 日 程 和 议 程
  
  发件箱
  
  .
- 当部件被还原时,它们应该堆放在
  
  结束
  
  会 议 日 程 和 议 程
  
  输入框
  
  .
- 在单击单个部件时, 以及在使用“ Up” /“ Down” 按钮时, 此开始/ 结束堆栈逻辑都应该应用 。

**Solution:**

> 视频跳过 。

影片中,我简要提到 [“Principle of Least Privilege”](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/06-principle-of-least-privilege)你可以跳到那个课上 如果你需要快速的复习。

> 解决方案代码
>

>
> 因为这个解决方案涉及多个文件,所以这里是一个互动游乐场:

> 让它可以重用
>
> 社区成员 *Siddharth* 发现如果我们尝试 制造出多重的解决方案 我们最终会崩溃 `WidgetProcessor` 实例 :
>
> 如果你愿意的话,花一两秒钟 看看能不能理解为什么会发生这种情况, 并想出一个可能的解决办法。 我们下面讨论。
>

>
> 发生这种情况是因为有多个 DOM 页面上相同的节点 `layoutId`。这是一个问题:动议依赖于这个道具来知道什么时候它应该假装两个不同的道具 DOM 节点实际上是同一个节点, 动画从一个到另一个!
>
> 一个可能的解决办法是使用 `useId` 内钩 `WidgetProcessor`:
>
> ```jsx
> function WidgetProcessor({ widgets, processWidget }) {
>   const id = React.useId();
>
>   const unprocessedWidgets = widgets.filter(
>     (widget) => widget.status === 'unprocessed'
>   );
>   const processedWidgets = widgets.filter(
>     (widget) => widget.status === 'processed'
>   );
>
>   return (
>     <LayoutGroup>
>       <div className="wrapper">
>         <div className="inbox">
>           {unprocessedWidgets.map((widget) => {
>             const layoutId = `${id}-${widget.id}`;
>
>             return (
>               <motion.button
>                 layoutId={layoutId}
>                 key={layoutId}
>                 className="widget"
>                 onClick={() =>
>                   processWidget(widget.id, 'processed')
>                 }
>               />
>             );
>           })}
>         </div>
>
>         {/* ✂️ */}
>
>         <div className="outbox">
>           {processedWidgets.map((widget) => {
>             const layoutId = `${id}-${widget.id}`;
>
>             return (
>               <motion.button
>                 layoutId={layoutId}
>                 key={layoutId}
>                 className="widget"
>                 onClick={() =>
>                   processWidget(widget.id, 'unprocessed')
>                 }
>               />
>             );
>           })}
>         </div>
>       </div>
>     </LayoutGroup>
>   );
> }
> ```
>
> 有了这个变化,两个 `WidgetProcessor` 实例共享相同的已处理/ 未处理状态, 但是 *not* 同样的 `layoutId`:
>
> 这解决了我们的问题,但它确实使代码变得更加复杂。 我不喜欢我们有两个单独的ID 管理这些代码块:
>
> ```jsx
> processedWidgets.map((widget) => {
>   const layoutId = `${id}-${widget.id}`;
>
>   return (
>     <motion.button
>       // 1️⃣ — ID for animation:
>       layoutId={layoutId}
>       key={layoutId}
>       className="widget"
>       onClick={() =>
>         // 2️⃣ — ID for business logic:
>         processWidget(widget.id, 'unprocessed')
>       }
>     />
>   );
> })
> ```
>
> 一般来说,我努力使我的所有组件在默认情况下可以重新使用,这样就可以在不引起问题的情况下复制. 但这比硬要求要好
>
> 如果是这样的话,我会花点时间 考虑一下这个... `WidgetProcessor` 组件会在同一页上被多次使用。 如果有一点可能的话,我会做这个优化。 但如果我确信这永远不会发生 我可能会保留我最初的解决方案
