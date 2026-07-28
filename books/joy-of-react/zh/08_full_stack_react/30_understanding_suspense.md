# 理解暂停

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/09.03-understanding-suspense

在前两个课程中,我们看到了悬疑号如何提供大幅改进的装载经验。*But what exactly *这是* Suspense?** 它能做什么吗? 怎么会这样?

为了正确回答这些问题,我们需要踏上一段旅程。 令人烦恼的事实是 悬疑一直在演化 React (单位:千美元) *years and years.* 悬疑其实比钩子还老! 为了了解我们在上一节课中看到的惊人结果,我们需要倒退几年.

我现在警告你,这个课不会觉得 与我们刚刚看到的, 和运动鞋店有超大的关系。 我承诺,所有的联系虽然!

我们的旅程始于2018年. 安德鲁·克拉克(Andrew Clark), React Facebook核心团队分享以下推文:

![](../../images/08_full_stack_react_30_01_acdlite_avatar.jpeg)

安德鲁·克拉克

@

缩写

这里有一个有趣的游戏:我把它叫做"询问占卜者". 装入网页,并观察在装入完成前屏幕上弹出多少次东西.

我先问. 这是我最喜欢的例子,从Facebook的广告经理。

2018年5月1日 10:24 PM ~ 2018年5月1日.

有很多旋转器!

你可能用过这种产品 随着每个区段的加载,它将其他一切推开,导致一个苦闷和不愉快的用户体验.

遗憾的是,由构成部分驱动的框架,如 React 往往引导我们朝这个方向前进。 整个想法的组件 是,我们正在包装 *all* 用于UI的特定部分 如果每个组件都获取自己的数据,我们最终会进入 *Spinner Hell*.

让我们看看一个快速的代码例子,看看这个问题是如何发生的:

```jsx
function TrafficCard() {
  const { data, isLoading } = useSWR('/api/traffic', fetcher);

  if (isLoading) {
    return <Spinner />;
  }

  return <Card>{/* Stuff using `data` */}</Card>;
}

function OfferCard() {
  const { data, isLoading } = useSWR('/api/offer', fetcher);

  if (isLoading) {
    return <Spinner />;
  }

  return <Card>{/* Stuff using `data` */}</Card>;
}

function Dashboard() {
  return (
    <>
      <TrafficCard />
      <OfferCard />
    </>
  );
}
```

当我们制作 `<Dashboard />` 组件,我们从两个加载旋转器开始。 两者 `TrafficCard` 和 `OfferCard` 请求网络获取数据。 当数据通过时,组件与真实的UI重现.

接下来将会发生什么 在实践中。 **Click the green “play” button:**

交通

提议

问题是每个组件都是独立运行的. 他们都提出数据要求,收到数据后,立即重新回复.

数据比对元素越多,那里越有可能出现混乱. Facebook Ads Management app至少有6个个人数据牵引组件,

交通

提议

职位安排

观众

预算

透视

有个技术术语可以用来形容 当事情发生时 *layout shift*在过去几年中,我们越来越意识到与过度布局变化有关的问题。

这是我见过最令人反感的视频之一 [web.dev](https://web.dev/cls/):

2020年,Google创建了新的度量衡,帮助我们测量布局变化量. 这叫做 [Cumulative Layout Shift](https://web.dev/cls/) (CLS). 如果你的UI大块在加载经验中移动,你会以差的CLS得分结束.

CLS已经成为Google的一款 [“Core Web Vitals”](https://web.dev/vitals/#core-web-vitals),在评价页面时使用的最重要指标。 它与我们一直在谈论的其他衡量标准一样重要,例如“Content painted”(P.[LCP](https://web.dev/lcp/))和“Page Interactive”(页式互动)[TTI](https://web.dev/tti/)).

好吧,那么我们如何修复它?

我们 *could* 通过将数据牵引请求提升到母组件来解决这个问题,以便我们能够“分组”它们的装载状态。 也许是这样?

```jsx
function Dashboard() {
  const {
    data: trafficData,
    isLoading: trafficIsLoading,
  } = useSWR('/api/traffic', fetcher);
  const {
    data: offerData,
    isLoading: offerIsLoading,
  } = useSWR('/api/offer', fetcher);

  // If *either* request is still pending, we'll show a spinner:
  if (trafficIsLoading || offerIsLoading) {
    return <Spinner />
  }

  return (
    <>
      <TrafficCard data={trafficData} />
      <OfferCard data={offerData} />
    </>
  )
}
```

在这个新版本中,我们显示一个旋转器,直到 *both* 网络请求已经解决 。 结果是:

交通

提议

分组

我认为这是一个更好的用户体验。 通过等待直到 *both* 构件已经准备好了,我们避免了 元素跳转的经验。

**But it does feel like a step backwards in terms of *开发者* experience.** At least to me, it feels like components *should* 拥有他们的数据请求,同样的方式拥有他们的风格,标记,以及商业逻辑.

想象一下如果我们有6+不同的网络请求, 就像Facebook Ads Management app. 我们有半打不同的 `loading` 一个组件中的变量:

```js
function Dashboard() {
  const {
    data: trafficData,
    isLoading: trafficIsLoading,
  } = useSWR('/api/traffic', fetcher);
  const {
    data: offerData,
    isLoading: offerIsLoading,
  } = useSWR('/api/offer', fetcher);
  const {
    data: placementsData,
    isLoading: placementsIsLoading,
  } = useSWR('/api/placements', fetcher);
  const {
    data: audienceData,
    isLoading: audienceIsLoading,
  } = useSWR('/api/audience', fetcher);
  const {
    data: budgetData,
    isLoading: budgetIsLoading,
  } = useSWR('/api/budget', fetcher);
  const {
    data: insightsData,
    isLoading: insightsIsLoading,
  } = useSWR('/api/insights', fetcher);

  // ✂️ Rest of the code trimmed for brevity
}
```

我不喜欢这样

**What if there was a way for us to keep our original modular component structure, but to strategically “group” UI updates to avoid excessive layout shifts?**

这就是Suspense最初设计解决的问题.

## 引入暂停部分

让我们从一些代码开始:

```jsx
import React from 'react';

function Dashboard() {
  return (
    <React.Suspense fallback={<Spinner />}>
      <TrafficCard />
      <OfferCard />
    </React.Suspense>
  );
}
```

`Suspense` 是一个特殊的 React 可以帮助我们协调装货状态的组件。 在这种情况下,我们说 `<TrafficCard>` 和 `<OfferCard>` 属于同一个“群体”。

我们指定装药状态 `fallback` 螺旋桨。 React {\fn华文楷体\fs16\1cHE0E0E0}直到 *all* 孩子们都装好了

这产生与我们“提升”方法相同的用户经验:

交通

提议

分组

当我第一次看到这种模式时, 我发现它完全令人困惑。 怎么会这样?

**In reality, the `<React.Suspense>` component is only half of the story.** 悬疑API的另一半是 组件必须 *signal* 无论他们是否准备好;他们需要能够说 *“Hey, don't render yet! I'm still loading my data.”*.

一个很好的类比是摇滚音乐会。

在乐队所有成员都到齐之前,摇滚表演是不能开始的. 吉他手,贝斯手,鼓手是否在场并不重要;如果主唱卡在交通中,整个乐队必须等到他到达后才能开始演奏. 节目是 *suspended*暂时的 直到所有的乐队成员都准备好了

这就是“Suspense”这个名字的来源。 React 将 *suspend rendering* 直到所有的孩子都装好了 窗帘一直关着 直到大家都准备好了

![Screenshot of the code from above, showing that everythign inside the React.Suspense tags is suspended while the data loads](../../images/08_full_stack_react_30_02_screenshot_of_the_code_from_above_showing_that_everythign_inside_the_react_suspe.svg)

**But *怎么样* do individual components signal their loading state?**

嗯,这就是它变得棘手的地方。 记住 React 很少能洞察到我们内部的实际情况。 让我们假设我们利用获取API 来请求我们的数据,类似的东西:

```jsx
function TrafficCard() {
  const [data, setData] = React.useState(null);

  React.useEffect(() => {
    fetch('/api/traffic')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });
  }, []);

  return <Card>{/* Stuff here */}</Card>;
}
```

在这样的情况下,唯一的事情 React 我们都知道 *some sort* 副作用。 React 无法“看到”效果。 获取 API 是 Web 平台的一部分, 而不是其中的一部分 React,这样 React 连网络请求的发生都不知道!

换言之, `<React.Suspense>` 父母无法知道 `TrafficCard` 正在装入。 我们需要某种方法,在第一次渲染时明确触发“悬浮”状态,然后发出信号,即一旦收到数据,该组件就已就绪。

**This part is intended to be done by library authors, not application developers.** 这是一个粗略的边缘, 想法是 图书馆和框架 将提供一个更好的界面 做到这一点。

事实上,我们已经看到一个平滑边缘的例子: `loading.js` 上一课的组件使用引擎盖下的悬念! 像SWR这样的图书馆 [an option to use Suspense](https://swr.vercel.app/docs/suspense) 在车盖下。 *

但只是为了好玩,为了学术目的... 它是如何工作的?

结果发现,它几乎完全像 *error boundaries*.

## 一种新的边界

在上一个单元中,我们了解到 [Error Boundaries](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/11-error-boundaries)我们包装一个 `<ErrorBoundary>` 环绕部分 React 它会捕捉到任何后代所抛出的任何错误 以免整个应用程序爆炸

![Diagram showing an error boundary drawn around part of an element tree](../../images/08_full_stack_react_30_03_diagram_showing_an_error_boundary_drawn_around_part_of_an_element_tree.svg)

作为快速提醒,这个设置的代码看起来像:

```jsx
function App() {
  return (
    <>
      <Header />
      <ErrorBoundary fallback="Something went wrong…">
        <RealTimeInfo />
      </ErrorBoundary>
      <Stories />
    </>
  );
}
```

由于此错误边界位于位置, 任何有色组件 (`RealTimeInfo`, `Ticker`,以及 `Price`)可以抛出一个错误,会导致错误边界互换 `<RealTimeInfo>` 提供的元素 `fallback` (通常是错误消息).

**`<React.Suspense>` also creates a boundary, but one that catches *装入状态* instead of errors.** We provide a *装入* fallback instead of an *错误 * 后退, 组件在它们之间自动互换为必要 。

![Diagram showing a box drawn around the elements within the Suspense boundary](../../images/08_full_stack_react_30_04_diagram_showing_a_box_drawn_around_the_elements_within_the_suspense_boundary.svg)

和错误边界一样,悬浮边界会捕捉到任何后代的装载状态,而不仅仅是直接的孩子. 若为 `SearchForm` 这棵树的一整片将被悬浮, 我们将显示倒转。

**Here's the really wild part:** 后代通过使用 `throw` 关键词 但是,我们没有出错,而是自己扔取请求。

下面是一个非常粗略的草图,它可能看起来像:

```jsx
function TrafficCard() {
  const [data, setData] = React.useState(null);

  const [fetchRequest] = React.useState(() => {
    return fetch('/api/traffic')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });
  });

  if (fetchRequest.status === 'pending') {
    throw fetchRequest;
  }

  return <Card>{/* Stuff here */}</Card>;
}
```

**What the heck is going on here?!** 让我解释一下

获取 API 是基于承诺的 。 这意味着每个获取请求都会有一个 *status* 属性,并且永远是3个值中的1: `"pending"`, `"fulfilled"`,或 `"rejected"`.

我创造了一个新的状态变量, `fetchRequest`,哪个 *holds that promise.* 我把它保存在状态 这样我就可以利用 [initializer function syntax](https://courses.joshwcomeau.com/joy-of-react/02-state/03-use-state#initial-value),因此此组件只发出单一的网络请求。 *

通常,我们会把我们的网络请求 里面 `useEffect`但我们不能这样做 因为效果运行 *after* 我们想打断它。

在完成任务时,我们检查承诺的状况。 如果是这样 `"pending"`我们 `throw` 这个 第一次检视时就会发生这种事 *just* 开始请求 。

轻轻地说,这是 *unusual.* 那个 `throw` 关键字一般用于错误处理, 像这样:

```js
function registerUser(user) {
  if (!user) {
    throw new Error('Could not find user object');
  }
}

try {
  registerUser(user);
} catch (err) {
  // Do something with the Error instance that was thrown.
}
```

就是这样 `throw` 通常使用,但没有规则说 *needs* 用于错误! 那个 React 团队巧妙地认识到,这一机制将使临时边界能够从边界内的任何后裔部分“捕获”取回请求(以及任何其他以承诺为基础的装货状态)。

内部 React调和器执行,有一个 `try` / `catch` 并暂停提交,直到承诺实现。

**And so, it's not a metaphor:** 暂停边界 *really are* 类似错误边界,除非它们抓住加载状态而不是错误。

**This is weird, wild stuff.** 有个原因 React 团队期望库作者为此设定一个更平滑的界面。 QQ

如果你的头在旋转,请知道 这并不关键 你了解这个机制。 这是一个执行细节。 你根本不用这样 `throw` 在自己的作品中做出承诺;这是在框架和图书馆的罩子下完成的。 我分享这个技术深度潜水 因为我觉得它真的很有趣, 但这并不真正改变我们如何 *use* 悬疑.

最重要的是,你明白一般的精神模型, “摇滚音乐会”之类的东西, 有关节目如何在乐队成员准备好之前无法开始。

这是2018年悬疑的最初愿景:一个帮助我们巩固加载状态,避免“斯平纳地狱”的工具。 然而,在此后的几年里, React 团队意识到当与服务器侧面渲染结合时,悬疑边界甚至更强大.

复次课中说此法.

> 一个更现实的例子
>
> 在以上我分享的例子中,我们将获取请求存储在状态变量中:
>
> ```js
> const [fetchRequest] = React.useState(() => {
>   return fetch('/api/traffic')
>     .then((res) => res.json())
>     .then((data) =>  setData(data));
> });
> ```
>
> 我这样做是因为 这是我能想到的最小的例子。 我需要一些方法来“拯救”获取请求,
>
> 然而,在实践中,这个问题通常使用外部缓存来解决。
>
> 如果你想看到更完整的执行,检查一下 [this example](https://codesandbox.io/s/s9zlw3?file=/Albums.js),由 React 团队。 它使用一个 JavaScript `Map` 作为缓存。
