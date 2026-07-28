# 设计动画

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/09-animation-design

作为开发者,我们的工作一般集中于 *implementation*一个产品/设计团队给我们设计, 我们让他们复活。

然而,根据我的经验,大多数球队上都没有运动设计师. 而标准的设计工具——像Figma,Sketch,Illustrator之类的东西——并不真正支持动画. *

这是非常不幸的,因为动画是用户体验的关键部分,而且是 *hard to get right*我们都有被攻击性或异地动画激怒的经历.

这个课程与运动设计无关,所以我们不会走太深,但我想提供一些高层次的提示,让动画设计更容易.

## 动画类型

在她的惊人的书 [“Animation At Work”](https://abookapart.com/products/animation-at-work),作者Rachel Nabors描述了5个常见的动画类别:

1. 过渡
  
  以显著的方式更改页面上的内容,比如从一个页面移动到另一个页面,模式打开或关闭,或者多步向导移动到下一步.
2. 补编
  
  添加或删除页面中的信息,而不更改其“位置”或任务。 例如,通知可能出现在角落。
3. 反馈
  
  帮助用户理解应用程序是如何响应用户输入的. 例如,一个在提交表单时出现的错误消息,或者点击时滑下一个按钮来表示它正在被压抑.
4. 示威
  
  用于教育,一种向用户展示某样东西是如何工作的。 这个平台上的许多动画,比如视觉在
  
  “边缘规则崩溃”课程
  
  ,适合此类别。
5. 装饰
  
  是美学的,不会影响页面上的信息。 例如,为庆祝送给用户的一件好消息而制作的封面.

在这些类别中,装饰经常被作为无意义而去掉. 他们当然可以! 但我认为,这些类别中的每一类都是有效和有价值的. 重要的是你明白 *why* 您正在添加动画:它适合哪些类别? 如何帮助用户?

我们加的每部动画 都应该有目的 我们不应该为了花哨而增加动画 动画可以让产品感觉更加抛光,但只有在深思熟虑时,用户才明白它为什么存在.

> 现实主义
>
> 早些时候,我们谈到自然界的事情如何不电传,动画如何通过模拟事物在现实中如何移动来使我们的产品感觉更加"真实". 这与类别有何关联?
>
> 我想说,"现实主义"动画是3号的子集,反馈. 它们向用户显示应用程序如何响应输入,无论是点击,徘徊,滚动......

## 动画持续时间

当创建动画在 CSS,我们需要指定一个持续时间,以毫秒计。 那么,他们应该多久?

让我们做一些实验来找出来。 以下动画的播放时间不同:

打开模式

# 哈罗世界

这是一个模式!

过渡期

如果我们选择一个非常快速的值(比如说,大约200ms),运动会失去方向. 发生得太快了

如果我们选择一个非常低的值, 但是,感觉它需要太长的时间。 想象一下如果这是用户每天必须做10次的事情;你认为这部动画要花多长时间才能变得烦人?

在这个例子中,我想 **500ms** 是一个体面的妥协。

让我们再举个例子:

我是一个按钮!

过渡速度

在这个例子中,动议要微妙得多。 我们可以用更快的价值观逃脱,我也许可以选择一个价值 **200ms**.

一般接受的期限范围是: **200ms to 500ms**绝对有例外, 但我会说,80%的我的动画 适合在这个范围。

> 适应性动画
>
> 有时,我会有一个美妙的主意 对于一个奇异的动画, 东西使用户在第一次看到它。
>
> 例如,几年前我创造了一个基因艺术机器。 这是加载动画:
>
> 我希望用户能看到这部动画,所以我打破了一条基本规则:这个旋转器将显示为 *at least* 4秒,即使内容加载更快!
>
> 但问题是: **after they've seen it a couple times, the behaviour changes.** 我禁用4秒最低, 内容加载的瞬间它准备好了。
>
> 这把戏在电子游戏中是一直玩的! 你第一次和老板打架时 被一个昏昏欲睡的10秒切片 在后来的尝试中,它跳过正确的动作.
>
> 我们如何更新我们的动画 变化取决于它们被看到的次数? 我们需要用一些 JavaScript 和当地的Storage。 这里有一个例子,使用 React:
>

>
> ```jsx
> function App() {
>   const [hasTimeElapsed, setHasTimeElapsed] = React.useState(false);
>   const [hasLoadedComponent, setHasLoadedComponent] = React.useState(false);
>   const lazyComponent = React.useRef(null);
>
>   // On mount, start async-loading the main component.
>   // Depending on your tool, this might look different (eg. in
>   // Next, you can use the next/dynamic package).
>   React.useEffect(() => {
>     import('../../components/Something').then(Component => {
>       lazyComponent.current = Component.default;
>       setHasLoadedComponent(true);
>     });
>   }, []);
>
>   const numOfVisits = getNumberOfVisits();
>   const amountOfTimeToWait = numOfVisits > 3 ? 1 : 4000;
>
>   // `useTimeout` is a React-friendly hook that uses `setTimeout`
>   // See link under this snippet for the code
>   useTimeout(() => {
>     setHasTimeElapsed(true);
>     markNewVisit();
>   }, amountOfTimeToWait);
>
>   const showLoading = !hasTimeElapsed || !hasLoadedComponent;
>
>   if (showLoading) {
>     return <FancySpinner />;
>   }
>
>   const Component = lazyComponent.current;
>   return <Component />;
> }
>
> const getNumberOfVisits = () => {
>   if (typeof window === 'undefined') {
>     return 0;
>   }
>
>   let numOfVisits = window.localStorage.getItem('num-of-visits');
>
>   if (numOfVisits === undefined || numOfVisits === null) {
>     numOfVisits = 0;
>   }
>
>   return Number(numOfVisits);
> };
>
> const markVisit = () => {
>   const numOfVisits = getNumberOfVisits();
>
>   window.localStorage.setItem('num-of-visits', numOfVisits + 1);
> };
> ```
>
> 您可以查看代码 `useTimeout` 钩子 [on my blog](https://joshwcomeau.com/snippets/react-hooks/use-timeout/).

## 补充阅读

我们只抓了动画和运动设计的表面!

如果你对这个主题有兴趣的话,这里有一些资源可以继续发展:

- 工作动画
  
  由瑞秋・纳伯斯。 这对理解动画背后的"为什么"是一个非常有益的资源.
- 改进动画的支付经验
  
  写了一篇很棒的文章 由Frede设计师Michaël Villar写 关于Frede检查出动画。
