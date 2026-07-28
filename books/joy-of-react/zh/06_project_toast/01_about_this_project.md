# 关于此工程

Source: https://courses.joshwcomeau.com/joy-of-react/project-toast/01-introduction

![Project Toast cover](../../images/06_project_toast_01_cover.png)

在这个项目中,我们将建立我们自己的“吐司”部分。

与前端开发中如此之多一样,土司组件也具有欺骗性的复杂性. 如果我们想要建立一个无障碍的,生产准备的组件,我们需要真正地思考我们所做的决定!

这也是一个很好的机会 来回顾一下我们迄今学到的知识。 我们会利用我们在每个模块中积累的技能!

и琌 *so* 对这个很兴奋 让我们开始吧!

## 土司UI部分介绍

敬酒信是一种常见的UI模式,用于发送通知. 祝酒词会发出 就像面包机里的祝酒词一样

从语义上讲,它们有点像对话/模式,但有两个大区别:

1. 对话框应在
  
  立即关注
  
  需要这样做。 它们一般会阻断用户的功能,将焦点困在对话中. 相比之下,应使用祝词
  
  非紧急状态更新
  
  。它们不应该干扰用户正在做的事情。
2. 多个土司可以同时出现. 我们一次不限一个

在我们的实施中,土司会堆积在下角。

## 项目格式

喜欢 [“Word Game” project](https://courses.joshwcomeau.com/joy-of-react/project-wordle/01-introduction)使用Parcel系统,你得到了大量的启动码 在6场演练中,你将完成这个组件的实施,添加新的特性并重构代码.

全部所需费用 CSS 也提供过,

每次练习都有一套提示,还有解题视频.

### 选择自己的冒险

**So, I'll be honest with you:** 这个是 *hard project*。除非你以前在制作中工作过 React 代码库,它是 *very likely* 你将无法完成最后几次练习 没有一些指导。

**Why would I make the project so difficult?** 因为我相信这是学习新东西的最有效方法! 你从挣扎和失败中吸取的教训比从不努力的成功中学到的要多。

说到这里,你不应该觉得被困住了! 有三种资源可供你利用:

1. 我已经组装好了
  
  每次练习数个提示
  
  ,旨在给你足够的信息 让你“不困”。
2. 还有
  
  解决方案视频
  
  让你明白我是如何解决问题的
3. 你总是可以问我们的问题
  
  社区迪斯科
  
  !

如果你有足够的钱 React 我认为最有效的方法是:

- 给每个运动一个坚实的尝试。
- 如果你不知道从哪里开始, 或者你被卡在的东西, 检查提示。
- 如果他们不帮忙,就看解答视频.
- 若还迷惑,在Discord中提问.

如果你是新来的 React 而且/或者你不想感到沮丧,你可能更喜欢不同的流动:

- 观看解析视频
  
  第一个
  
  看看我如何解决问题 在Discord中询问解析视频是否有意义.
- 看看能不能复制我的解决方案 而不检查视频
- 如果被卡住,请咨询提示,如果提示无济于事,请重新观看解析视频.

最终 *this course is for you.* 没有任何正确/错误的方法可以通过这些材料。 最重要的是你不会放弃!

## 无第三方组件

在这个项目中,我们将建立一个 `Toast` 从零开始组件。 我们不会使用一个没有风格的组件库的预建组件.

这可能是个奇怪的决定;毕竟,我们刚刚得知 [all these awesome libraries!](https://courses.joshwcomeau.com/joy-of-react/04-component-design/10-unstyled-libraries) 例如,Radix Primitives 具有一个 [solid Toast component](https://www.radix-ui.com/docs/primitives/components/toast)。为什么 *wouldn't* 我们利用这些工具 让生活变得轻松?

**Here's the deal:** 我想帮你开发一套核心 React 技术。 图书馆很棒 但我不希望你成为 *overly dependent* 他们。

有时你无法依靠图书馆 或许你有一个专门的用途 案件没有被他们覆盖。 或者,也许你所依赖的图书馆 变得无法维护 并且与更新的版本不兼容 React (这是发生在接触UI *right now!*).

**Ideally, we shouldn't depend on any component we couldn't build ourselves.** 我用了一些有帮助的第三方组件,但是如果它们明天消失,我可以自己建造. 这将是不方便的, 但不会是灾难性的。 因此,这个项目为我们提供了很好的机会 来培养这些基础技能, 实践我们在这个课程的所有四个单元中 所学到的东西。
