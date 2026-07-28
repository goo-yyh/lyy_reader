# 将它放在一起

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/09.04-the-whole-toolkit

在之前的教训中,我们了解到了Suspense的起源故事,并挖掘出它发挥作用的基本机制:我们创造 *Suspense boundaries* 环绕着我们的片段 React 应用程序, *suspending* 渲染,直到所有组件都获取了数据。 我们的目标是避免 " 龙狼 " 组件造成的一连串粗糙布局变化,每个部件都按自己的时间表运作。

这是Suspense最初的愿景,早在它完全用于客户端的时候. 为了去 *true* 悬念的潜力,我们必须谈论它如何在服务器侧渲染的上下文中工作. 事实证明,*Suspense is useful for *这么多* than avoiding Spinner Hell!**

让我们再看看我们在上一个课中 绘制的悬疑边界:

![Diagram showing a box drawn around the elements within the Suspense boundary](../../images/08_full_stack_react_31_01_diagram_showing_a_box_drawn_around_the_elements_within_the_suspense_boundary.svg)

我们设置这个边界是为了避免重复的加载状态,但我们实际上做了一些更根本的事情: **we've drawn a circle around the slowest part of our application.**

基本上,我们把页面分成两个逻辑“圆点”:

![Diagram showing two separate chunks, drawn along the Suspense boundary](../../images/08_full_stack_react_31_02_diagram_showing_two_separate_chunks_drawn_along_the_suspense_boundary.svg)

让我们来考虑在服务器侧渲染语境中的影响. 在“经典”中 SSR 设置,没有悬念,一切依次发生:

0

10

20

30

服务器

客户端

渲染应用程序

水合剂

下载 JS

数据库查询

在这个设置中,每个步骤都屏蔽:

- 我们需要取回
  
  全部
  
  在开始渲染前,输入数据库中的数据。
- 我们需要生成
  
  全部
  
  会 议 日 程 和 议 程 HTML 在向浏览器发送任何信息之前。
- 在浏览器中,我们需要下载
  
  全部
  
  会 议 日 程 和 议 程 JavaScript 在我们开始水分之前
- 我们需要水合剂
  
  全部
  
  在任何内容交互之前的组件。

**But with Suspense, our app has been broken into multiple chunks.** 我们可以平行研究这些块。

首先,我们将生成和发送 HTML 第一块。 这件事发生得很快,因为我们不需要等待任何数据库查询. 这个 HTML 包括 `fallback` 悬时边界的加载状态 :

![diagram showing all of the elements except the stuff in the Suspense boundary, with a spinner replacing the Suspense elements](../../images/08_full_stack_react_31_03_diagram_showing_all_of_the_elements_except_the_stuff_in_the_suspense_boundary_wi.svg)

然后,一旦数据库查询完成, 我们生成和发送其余的 HTML:

![diagram showing the 2nd half of the element tree, everything inside the Suspense boundary](../../images/08_full_stack_react_31_04_diagram_showing_the_2nd_half_of_the_element_tree_everything_inside_the_suspense.svg)

这就是我们如何实现 令人难以置信的表演,我们看到与Sole & Ankle:

流线 SSR 有悬念

SSR

水资源

流线 SSR

0

10

20

30

40

服务器

客户端

朗德·斯凯莱顿

水合剂

彩鞋

水合剂

下载 JS

数据库查询

我们能发送 HTML 在这样的块中,由于网络服务器的超能力: *stream the response*.

我们经常用视频看到这些 例如,当你在这个课程平台上观看一段视频时,你不必等待 *entire* 在您开始观看之前, 要接收的视频 。 相反,服务器发送它成块.

因此,我们所构建的现代系统 有几个部分:

- 服务器侧渲染
  
  允许我们生成 HTML 在服务器上。
- 流线 SSR
  
  允许我们把反应分解成块,以更快的性能.
- 暂停
  
  让我们确定这些块是什么, 围绕部分区域划定界限 React 应用。

还有一段: *React Server Components.* 下个课我们看看他们如何融入这个工具箱。
