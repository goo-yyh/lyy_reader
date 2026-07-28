# 绘制它

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/09.02-graphing-it-out

在上一课中,我们利用Chrome开发工具的“绩效”标签,探讨了各种数据牵引战略的绩效影响。

![Screenshot of the Chrome developer tools' “Performance” tab](../../images/08_full_stack_react_29_01_screenshot_of_the_chrome_developer_tools_performance_tab.png)

这种观点确实很有说服力,但它肯定会感到压倒性。 它也没有讲述整个故事,因为它不知道服务器上发生了什么.

我冒昧创建了一个互动图,

1. 传统的服务器侧渲染.
2. 进行轻型服务器侧渲染,然后用 SWR 获取客户端的数据 。
3. 使用悬浮和流线的花式新解决方案 SSR.

**Spend a few moments exploring these strategies in the graph.** 之后,我会让你通过它, 并(希望)回答你的任何问题!

经典服务器侧面渲染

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

渲染应用程序

水合剂

下载 JS

数据库查询

## 图表走过

视频摘要

这段视频通过图中显示的3种不同策略, 解释了每个步骤的确切代表什么, 以及战略间的变化。 很难翻譯

这段影片也解释了上一课中简要提到的一些事情: *Streaming SSR*.

在《急流》中 SSR“版本,我们的初步请求发出 *two* 单独 HTML 块 :

![Screenshot showing the two “render” steps in the Suspense graph](../../images/08_full_stack_react_29_02_screenshot_showing_the_two_render_steps_in_the_suspense_graph.png)

这样做是因为 React 正在利用Web服务器拥有的超能力: 以块块发送响应的能力。 这叫做 *streaming*.

与视频流传相同的基本思想. 当在这个课程平台上观看一段视频时,不需要等到整个视频被接收后才能开始观看. 服务器发送数据成块 。

React 做类似的事情。 它生成并发送初始布局 HTML 与骨架占位符, 但这并不结束那里的请求。 相反,它继续努力产生其余的 HTML真实数据的鞋网

基本上,通过发送多块 HTML我们可以从其他两种方法中获益:

- 和“ SWR” 方法一样, 我们可以非常快地装入初始的 UI , 而不等待缓慢的数据库查询
- 像“Classic”一样 SSR“接近,我们能够在合理的时间内,通过平行地进行这项工作,来展示一整套运动鞋。

> 视频跳过 。
