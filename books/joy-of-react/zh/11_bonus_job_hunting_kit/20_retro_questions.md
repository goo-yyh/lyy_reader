# 复古问题

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/06-retro-questions

记得之前的漏斗图吗? 显示公司雇用过程中的步骤?

![A funnel that starts wide and gets narrow, with 4 levels. “Submitted application”, to “Phone screen”, to “Interviews”, to “Offer”](../../images/11_bonus_job_hunting_kit_20_01_a_funnel_that_starts_wide_and_gets_narrow_with_4_levels_submitted_application_to.svg)

我们还没有谈论第二步,即“电话屏幕”。

与漏斗中的所有步骤一样,这个步骤也采取了许多不同的形式. 有时候,它甚至不是通过电话完成的! 可以通过Zoom,或者当面,甚至通过电子邮件同步完成.

使用电话屏幕的想法是公司想要排除任何不合适的候选人,以便他们可以安排更少的面试. 通常由HR部门的人进行,很少由开发者进行.

这里最棘手的是, 负责电话屏幕的人, “屏幕员”, 负责评估我们的技术技能, 如果我们知道自己在说什么,他们就没有经验了 于是,他们带着一系列技术问题和答案。 他们问问题,看看我们是否提到他们回答的关键中的一些词。

这些问题往往毫无希望地过时。 他们可能从他们的开发团队那里得到的 *years* 刚才 也许他们挖了React 采访问题",没有注意到他们找到的帖子是2016年的.

在此过程中,我们侧重于 *modern* React这一般是好事,但这确实意味着你可能不知道如何回答早期版本的电话屏幕问题。 React.

因此,在这个课中,我将分享一些我在电话屏幕上看到的概念。 你不需要完全理解这些概念,但希望这能给你足够的上下文来通过任何电话屏幕.

## “简介”和“集装箱”两个部分有何区别?

2015年,Redux共同创作者Dan Abramov撰写了一篇博客文章, [Presentational and Container Components](https://medium.com/@dan_abramov/smart-and-dumb-components-7ca2f9a7c7d0).

博客文章建议设计模式,

- 介绍
  
  组件根据一套道具制成UI。
- 集装箱
  
  组件管理这些组件的状态和业务逻辑。

例如,这种模式可能看起来是:

```jsx
function Counter({ count, increment }) {
  return (
    <button onClick={increment}>
      Current count: {count}
    </button>
  );
}

function CounterContainer() {
  const [count, setCount] = React.useState(0);

  function increment() {
    setCount(count + 1);
  }

  return (
    <Counter
      count={count}
      increment={increment}
    />
  );
}

export default CounterContainer;
```

这是一个非常愚蠢的例子,因为这两个组件都很小,但它显示了模式。 一个组件完全集中在UI上,另一个组件管理逻辑和状态.

在实践中,这种模式最常与Redux一起使用. 容器组件将从Redux中提取数据并将其传递给演示组件。

现在,这种模式并没有被广泛使用. 甚至它的创造者丹·阿布拉莫夫也不再鼓励它;相反,他建议将复杂的商业逻辑转移到定制钩子中.

## 高阶组件是什么?

更高级的组件,通常缩短为“HOC”,是一种将组件包成新的内部组件的函数。 通常这样做是为了在多个组件之间分享一些逻辑。

以下是一个例子:

```jsx
function withUser(WrappedComponent) {
  return (props) => {
    const { data } = useSWR('/api/user', fetcher);

    return <WrappedComponent user={data} {...props} />
  };
}
```

那个 `withUser` 函数具有输入组件,并生成一种使该输入组件具有一些“闭塞”道具的方法。

例如,也许我们有一个 `Dashboard` 组件。 我们可以像这样“锁定”用户:

```jsx
const DashboardWithUser = withUser(Dashboard);

// We then render this element:
<DashboardWithUser />

// And, internally, it'll render:
<Dashboard user={data} />
```

然后,当其他组件需要当前用户时,我们可以重新使用这个HOC:

```jsx
const AccountSettingsWithUser = withUser(AccountSettings);

// We then render this element:
<AccountSettingsWithUser colorTheme="dark" />

// And, internally, it'll render:
<AccountSettings user={data} colorTheme="dark" />
```

如果这伤害了你的大脑,你并不孤单;HOC是其中最令人心动的部分之一。 React.

**Why did anyone do this?** HOC在钩子前的日子很受欢迎. 当时,在组件之间没有明显的逻辑共享方法,所以我们必须获得创造性.

今天,我们可以用更直接的方法解决这个问题。 *custom hooks.* 我会建立一个 `useUser` 自定义钩子 :

```jsx
function useUser() {
  const { data } = useSWR('/api/user', fetcher);

  return data;
}
```

## 至少命名 n 生命周期方法

就像我们 [briefly saw](https://courses.joshwcomeau.com/joy-of-react/03-hooks/00-introduction) 当然 React 用于定义的组件 JavaScript 类 :

```jsx
class Button extends React.Component {
  state = {
    count: 0,
  };

  handleClick = () => {
    console.log('Clicked!');
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <button onClick={this.handleClick}>
        {this.props.children}
      </button>
    );
  }
}
```

除了我们在这个班级上定义的定制方法外 `handleClick` 在此例子中,还可以界定若干“生命周期方法”。 React 然后在特定时间使用这些方法。

我们实际上学到了一个生命周期方法 在课程中, [componentDidCatch](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/11-error-boundaries)。当组件丢出错误时,该方法称为方法。

还有一个例子:

```jsx
class App extends React.Component {
  componentDidMount() {
    console.log('Component mounted');
  }

  render() {
    return (
      <>
        <h1>Hello World</h1>
      </>
    );
  }
}
```

那个 `componentDidMount` 寿命周期方法在组件挂载后立即称为。

在电话屏幕上,我被要求列出至少5种生命周期方法. 最常见的是:

- 组件“Mount”
- 组件将更新
  
  (折旧)
- 组件更新
- 提交
- 组件 Will 卸载
- 组件DidCatch

你可以查看所有的生命周期方法 [in the React docs](https://react.dev/reference/react/Component).

## 什么是道具吗?

这是另一个黑客的事情 我们不得不做, 在我们有钩之前!

模式是这样的:

```jsx
function ScrollPosition({ children }) {
  const [scrollPosition, setScrollPosition] = React.useState(0);

  React.useEffect(() => {
    function handleScroll() {
      setScrollPosition(window.scrollY);
    }

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return children(scrollPosition);
}

function App() {
  return (
    <ScrollPosition>
      {(scrollPosition) => {
        return (
          <p>
            The user has scrolled by {scrollPosition} pixels.
          </p>
        );
      }}
    </ScrollPosition>
  );
}
```

那个 `ScrollPosition` 组件使用单个道具, `children`然而,与大多数组成部分不同, `children` 不是一个 React 元素;相反,它是一个函数.

当我们制作 `ScrollPosition` 组件,我们 *invoke* 那个 `children` 函数带有某种数据。 在这种情况下,这是 `scrollPosition` 状态变量。

母部分 `App` 然后通过 `children` prop,该函数随数据调用. 我们用数据做一个段落。

制造道具的最常见惯例是使用 `children` 道具 但我们可以随便点名 有些人喜欢用这个名字 `render`:

```jsx
function ScrollPosition({ render }) {
  // ✂️ Everything else the same

  return render(scrollPosition);
}

function App() {
  return (
    <ScrollPosition
      render={(scrollPosition) => {
        return (
          <p>
            The user has scrolled by {scrollPosition} pixels.
          </p>
        );
      }}
    />
  );
}
```

无论哪种方式,它的工作方式相同。

正如我们看到的高阶组件, 渲染道具被使用, 因为没有内在的方法来分享组件之间的逻辑。 这样我们就能创造出 `ScrollPosition` 或 `WindowDimensions`,这样我们就可以在需要这些数据时重新使用这些组件。

如今,定制钩子一般为这个问题提供了更好的解决方案. 我已经好几年不用做道具了

## 怎么样 React合成事件系统有用吗?

所以,这是你可能已经注意到的东西: React 拥有自己的自定义事件系统。

假设我们有以下代码:

```jsx
import React from 'react';

function Counter() {
  return (
    <button
      onClick={(event) => {
        console.log('Event', event);
      }}
    >
      Click me
    </button>
  );
}

export default Counter;
```

当用户点击按钮时,我们会看到这样的东西:

![Screenshot of the browser console showing a 'SyntheticBaseEvent'](../../images/11_bonus_job_hunting_kit_20_02_screenshot_of_the_browser_console_showing_a_syntheticbaseevent.png)

这和我们通过香草添加点击处理器时看到的不一样 JavaScript,与 `window.addEventListener()`:

![Screenshot of the browser console showing a 'PointerEvent'](../../images/11_bonus_job_hunting_kit_20_03_screenshot_of_the_browser_console_showing_a_pointerevent.png)

这是因为 React 带有“合成”事件系统。 它是一个围绕内置事件系统的包装器.

**Why does React do this?** 有两个大原因:

1. 浏览器标准化.
  
  过去,浏览器之间的本土事件略有不同. 无论使用哪个浏览器,合成事件都是相同的.
2. 表现
  
  React 可以在应用程序中捆绑多个事件处理器。

我们再谈第二点 如果我们有类似的东西:

```jsx
function App() {
  return (
    <>
      <Counter />
      <Counter />
      <Counter />
      <Counter />
      <Counter />
    </>
  );
}
```

我们做了5例 `Counter` 组件,每个组件都按 `onClick` 方法。 而不是向5名听众登记 `addEventListener`,它可以注册一个单一的“真正的”事件听众,并在所有5个场合重新使用。

**What are the drawbacks?** 最大的缺点是它大大增加 React'文件大小。

有“......React- 类似“Preact和Inferno”等工具,它们提供相同的API与 React,但文件大小要小得多。 他们实现这一点的方法之一是没有合成事件系统。

老实说 我不确定 React *should* 有个合成事件系统 我们真的不需要 React 因为浏览器已经连接到一个标准事件 API 上。 则性能利益微尘.

这里有一个沙盒,上面有代码片段, 以防你想探索:

```html
import React from 'react';

window.addEventListener('click', (event) => {
  console.log('Real event:', event);
})

function App() {
  return (
    <button
      onClick={(event) => {
        console.log('Synthetic event', event);
      }}
    >
      Click me
    </button>
  );
}

export default App;
```

> 活动汇集
>
> 给采访者留下深刻印象
>
> 过去, React合成事件系统更复杂 它使用“集合”策略来重新使用事件对象,这是一种从游戏开发中借用的技术。
>
> React 会留下一些旧的 `SyntheticBaseEvent` 数组中的对象。 当发生事件(例如点击按钮), React 将会从数组中抓取一个旧对象,并编辑它以适应当前情况。 一旦事件结束,它会回到阵列的下一次。
>
> React 这样做是因为修改一个对象比从零开始创建全新的对象需要更少的时间. 这是一个微小的性能优化。
>
> 正如我所希望在这个课程中阐明的, 这些微优化非常,非常,非常少 给用户的经验带来任何显著的改变。 我们谈论的区别是 *microseconds*.
>
> 事件集合导致各种错误和混乱的局面. 例如,假设你有这样的代码:
>
> ```jsx
> <button
>   onClick={(event) => {
>     window.setTimeout(() => {
>       console.log(event);
>     }, 5000)
>   }}
> />
> ```
>
> 你看到这个代码的潜在问题了吗?
>
> 那时 `console.log` 运行,点击后5秒, React 可能已经重新使用了 `event` 新建事件的对象 ! 如果我们试图进入 `<button>` 与 `event.target`换作是完全不一样 DOM 节点。
>
> 事件集成 造成了一些非常恶心和混乱的bugs, 对于极低的性能收益。 因此,这个系统已经退役。 React 不再集合活动。
