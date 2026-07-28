# 错误边界

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/11-error-boundaries

视频摘要

以这个例子来看,

![Screenshot of the default output](../../images/07_happy_practices_24_01_screenshot_of_the_default_output.png)

我们有一个 `Ticker` 使用 SWR 库从测试 API 获取假数据的组件 :

```jsx
import React from 'react';
import useSWR from 'swr';

const ENDPOINT =
  'https://jor-test-api.vercel.app/api/get-stock-quotes';

async function fetcher(endpoint) {
  const response = await fetch(endpoint);
  const json = await response.json();

  return json.data;
}

function Ticker() {
  const { data, isLoading } = useSWR(
    ENDPOINT,
    fetcher
  );

  if (isLoading) {
    return null;
  }

  return (
    <section className="ticker">
      <dl>
        {data.map(
          ({ id, title, value, change }) => (
            <React.Fragment key={id}>
              {/* ✂️ UI stuff */}
            </React.Fragment>
          )
        )}
      </dl>
    </section>
  );
}
```

这个代码在“幸福的道路上”是行得通的,但如果出了问题怎么办? 如果服务器不能提供我们要求的数据呢?

我们可以用这个测试 `simulatedError` 查询参数 :

```js
const ENDPOINT =
  'https://jor-test-api.vercel.app/api/get-stock-quotes?simulatedError=true';
```

当我们这样做时,我们得到一个错误消息:

TypeError: 无法读取未定义的属性( 正在读取“ 地图 ”)

问题是我们没有 *have* 任何数据,因为服务器返回错误 。 我们的组件还没有执行任何错误处理。

我们可以而且应该增加错误处理, 但说实话, *it's hard to anticipate all possible errors*。几乎从定义上讲,错误是罕见的事件,边缘案例很难预测。

本部分, `<Ticker>` 显示股票价格,是本页相对不重要的部分。 访问此页面的大多数人可能都在这里,

因此,一个无关紧要的问题 打破了整个经验,这似乎是个耻辱。 如果我们能"分割"这里的问题, 这样这个错误只会影响 `<Ticker>` 组件?

**This is what Error Boundaries allow us to do.**

我创造了一个习惯 `ErrorBoundary` 组件。 我们很快会查清楚,但首先,我们是如何执行的:

```jsx
import React from 'react';

import Header from './Header';
import Ticker from './Ticker';
import Stories from './Stories';
import ErrorBoundary from './ErrorBoundary';

function App() {
  return (
    <>
      <Header />
      <ErrorBoundary
        fallback={
          <div className="error">
            Stock ticker couldn't load
          </div>
        }
      >
        <Ticker />
      </ErrorBoundary>
      <main>
        <h1>Top Stories</h1>
        <Stories />
      </main>
    </>
  );
}
```

我们正在包装 `<Ticker>` 我们内部的元素 `ErrorBoundary`因此,如果 `Ticker` 组件爆炸:

![Screenshot of the default output](../../images/07_happy_practices_24_02_screenshot_of_the_default_output.png)

不幸的是,错误边界是少数未被迁移到钩子的特性之一. 我们仍然需要使用类组件来计算我们的错误界限.

好消息是,我一般只创造一个 `ErrorBoundary` 每个代码库的组件, 当我需要新的错误边界时, 重复使用此组件。 因此,我们不需要实际的工作 与课堂组件, 一旦我们设置了这一点。

这是代码:

```jsx
import React from 'react';

class ErrorBoundary extends React.Component {
  // Equivalent to:
  // const [hasError, setHasError] = useState(false);
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error(error);
    console.info({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

我们不会太深入地研究这个问题, 因为了解阶级成分并不重要。 但这里的简短总结:

- 构造器
  
  用于初始化状态变量。
- 提交
  
  是所有的东西去的地方。 这个方法相当于我们功能组成部分内的一切
  
  除外
  
  钩子
- 组件DidCatch
  
  允许我们在错误发生时登录
- 从错误中获取已生效状态
  
  执行错误边界。

当任何子元件发生错误时, `getDerivedStateFromError` 方法拦截它。 与其炸掉整页 不如翻翻我们的状态变量 `hasError`从假到真

在渲染方法中,我们制造 `children` 默认道具( `<Ticker>` ),但如果 `hasError` 确实,如果提供的话,我们提供反面内容。

这个手动组件可以用来"壁起来"我们应用的不同部分,保证一个部分的问题不会影响另一个部分. 因此,我们代码中的小问题不会引起 *big* 给用户带来麻烦!

> 视频跳过 。

这是录像里的沙盒:

> 开发中的错误边界
>
> 自从拍摄了上面的视频, React其开发“ 错误覆盖” 已被更新, 这样它仍然会显示标准错误屏幕, 即使一个错误边界成功发生错误 。 你可以多读读这个变化 [on Github](https://github.com/facebook/create-react-app/issues/6530#issuecomment-662914362)如果你好奇的话
>
> 令人沮丧的是,这意味着我们无法分辨出错误边界是否在开发中起作用(至少是在使用我代码操场使用的特定构建工具时).
>
> **The good news is that things still work correctly in production.** 从用户的角度来看,没有什么变化。 所以我们的应用中仍应使用错误边界。 只是无法在这个课程平台上测试它们.
>
> 抱歉弄错了!

```html
import React from 'react';

import Header from './Header';
import Ticker from './Ticker';
import Stories from './Stories';
import ErrorBoundary from './ErrorBoundary';

function App() {
  return (
    <>
      <Header />
      
      <ErrorBoundary
        fallback={
          <div className="error">
            Stock ticker couldn't load
          </div>
        }
      >
        <Ticker />
      </ErrorBoundary>
      
      <main>
        <h1>Top Stories</h1>
        <Stories />
      </main>
    </>
  );
}

export default App;
```

## 跟踪错误

错误边界允许我们缓冲意外代码故障的打击,但是如果我们想要得到有关它们的通知,这样我们就可以完全为未来的用户解决问题?

喜欢的错误跟踪器 [Sentry](https://sentry.io/) 和 [LogRocket](https://logrocket.com/) 可以帮助我们整理这些出乎意料的问题 他们会让我们看看问题是如何频繁发生的, 并提供一堆元数据来帮助我们理解和解决问题。

哨兵SDK甚至有一个 [ErrorBoundary component](https://docs.sentry.io/platforms/javascript/guides/react/features/error-boundary/)它有点像我们在这个课上看到的, 但它也收集了我们失败的数据。

错误追踪超出了这个课程的范围,但是如果你对这个话题感兴趣,你可以随意去挖掘!

## 绘制逻辑边界

错误界限的其中一件酷事是 它们绕着 *entire slice* 会 议 日 程 和 议 程 React 树。 他们会发现错误 扔在孩子,孙子,曾孙... 一路下关.

例如,假设我们重构我们的新闻阅读器应用软件,现在有多个组件参与显示实时市场价格:

```jsx
function App() {
  return (
    <>
      <Header />

      <ErrorBoundary>
        <RealTimeInfo />
      </ErrorBoundary>

      <Stories />
    </>
  );
}

function RealTimeInfo() {
  return (
    <Ticker />
  );
}

function Ticker() {
  const { data, isLoading } = useSWR(ENDPOINT, fetcher);

  return data.map(item => (
    <Price key={item.id} item={item} />
  ));
}

function Price({ item }) {
  // ✂️ Display the item info
}
```

`RealTimeInfo` 是在 `<ErrorBoundary>`,但边界也包围 `Ticker` 和 `Price`. **If an error is thrown in *任何* of these components, it'll be caught by the error boundary.**

如果我们画出我们的 React 树,边界环绕着整个应用程序:

![Diagram showing an error boundary drawn around part of an element tree](../../images/07_happy_practices_24_03_diagram_showing_an_error_boundary_drawn_around_part_of_an_element_tree.svg)

我喜欢把它想成一个强力场 保护其余的应用程序 免受这棵树的爆炸影响

我们甚至被允许 *nest* 错误边界 。 当一个错误被抛出时,它会从树上泡出,直到它到达最近的边界:

![Diagram showing nested error boundaries](../../images/07_happy_practices_24_04_diagram_showing_nested_error_boundaries.svg)

如果里面有错误 `<Comment />`。它会泡到最近的误差边界,它会包围 `<Discussion />`. 我们会做一些倒置的UI代替评论部分,但文章本身仍然可以访问.

这是我们如何使用错误边界的好例子 *strategically*我们的目标是当事情出问题时尽量减少损失。

Brandon Dail的博客文章很精彩: [“Fault Tolerance”](https://www.brandondail.com/posts/fault-tolerance-react)。这个博客文章深入挖掘了这个问题的准确性,研究了在几个现实世界情景中应用错误边界的地方. 页:1 *highly* 建议检查出来,现在。

为了提供我自己的现实世界的例子,我用一些方法在这个课程平台上使用错误边界:

- 每个游乐场被包在一个错误的边界上,这样一个游乐场的爆炸就不会打破整个课.
- “创造注释”抽屉用错误边界包裹,以防该注释功能出现意想不到的问题。
- 有些课程有多个"页". 每页被包在一个错误的边界上,这样一个断开的课段就不会点燃整个课程.

关于错误边界的更多信息,请查看 [official docs](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary).
