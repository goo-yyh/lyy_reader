# 替代品

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.06-alternatives

视频摘要

在那个 [useMemo lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.03-use-memo),我们看到如何 `useMemo` 钩子可以缓存一个昂贵的计算结果, 如生成质数 :

```jsx
function App() {
  const [selectedNum, setSelectedNum] = React.useState(100);
  const time = useTime();

  const allPrimes = React.useMemo(() => {
    const result = [];

    for (let counter = 2; counter < selectedNum; counter++) {
      if (isPrime(counter)) {
        result.push(counter);
      }
    }

    return result;
  }, [selectedNum]);

  return (
    <>
      <p className="clock">
        {format(time, 'hh:mm:ss a')}
      </p>
      <form>
        <label htmlFor="num">Your number:</label>
        <input
          type="number"
          value={selectedNum}
          onChange={(event) => {
            // To prevent computers from exploding,
            // we'll max out at 100k
            let num = Math.min(100_000, Number(event.target.value));

            setSelectedNum(num);
          }}
        />
      </form>
      <p>
        There are {allPrimes.length} prime(s) between 1 and {selectedNum}:
        {' '}
        <span className="prime-list">
          {allPrimes.join(', ')}
        </span>
      </p>
    </>
  );
}
```

这是完全正确的,但如果我们退一步 看这个组件... 我们真的以最好的方式解决这个问题吗?

这个 `App` 组成部分似乎正在管理两个完全无关的任务:

1. 运行一个数字时钟。
2. 质数的东西,选择一个数字并显示相关的质数.

如果我们把它们分成两部分呢?

例如:

```html
import React from 'react';

import Clock from './Clock';
import PrimeCalculator from './PrimeCalculator';

function App() {
  return (
    <>
      <Clock />
      <PrimeCalculator />
    </>
  );
}

export default App;
```

我提取了两个新部件 `Clock` 和 `PrimeCalculator`因为他们是 *siblings* 现在,更新到 `Clock` 不会影响 `PrimeCalculator`.

以下是一个显示这种动态的图表. 每个框代表一个组件实例,它们重交时会闪烁. 尝试点击“ 递增” 按钮查看操作中 :

应用

时钟

时间:21:03:29

Prime 计算器

选中号: 10

增加额

我们听到很多关于提升状态, 但有时,更好的方法是 *push state down!* 每个组成部分应承担单一的责任,在上文的例子中, `App` 做了两个完全无关的事情。

现在,这并不总是一个选择。 在一个大型的,现实世界的应用中, 有很多的状态, *needs* 升得很高, 不能被推倒。

**I have another trick up my sleeves for this situation.**

举个例子 假设我们 **need** 联合国 `time` 上方的变量 `PrimeCalculator`:

```html
import React from 'react';
import getHours from 'date-fns/getHours';

import Clock from './Clock';
import PrimeCalculator from './PrimeCalculator';

function App() {
  const time = useTime();

  // Come up with a suitable background color,
  // based on the time of day:
  const backgroundColor = getBackgroundColorFromTime(time);

  return (
    <div style={{ backgroundColor }}>
      <Clock time={time} />
      <PrimeCalculator />
    </div>
  );
}

const getBackgroundColorFromTime = (time) => {
  const hours = getHours(time);
  
  if (hours < 12) {
    // A light yellow for mornings
    return 'hsl(50deg 100% 90%)';
  } else if (hours < 18) {
    // Dull blue in the afternoon
    return 'hsl(220deg 60% 92%)'
  } else {
    // Deeper blue at night
    return 'hsl(220deg 100% 80%)';
  }
}

function useTime() {
  const [time, setTime] = React.useState(new Date());
  
  React.useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);
  
    return () => {
      window.clearInterval(intervalId);
    }
  }, []);
  
  return time;
}

export default App;
```

我们用 `time` 变量来控制背景颜色。 为了让这一切成为可能 我们解除了 `time` 状态至父母 `App` 组件。

有了这个变化, `PrimeCalculator` 将再次使 `time` 变化,每秒一次。

我们可以解决这一点与 `useMemo` 再来一次,但我有个主意 如果我们记住 *entire component?*

```jsx
// PrimeCalculator.js
function PrimeCalculator() {
  // Unchanged
}

export default React.memo(PrimeCalculator);
```

正如我们所学到的 [“Why React Re-Renders” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.01-why-react-renders), `React.memo` 包围我们的部件 像一个强力场, 保护它不受无关的更新。 我们 `PrimeCalculator` 组件将仅在其道具或状态发生变化时重新提交。

**And because it doesn't have any props,** 此组件唯一能够重交的方法是 `selectedNum` 状态变化。

**There's an interesting perspective-shift here:** 之前,我们在回忆一个特定的计算结果, 计算质数。 然而,在这种情况下, *I've memoized the entire component instead.*

无论哪种方式, 昂贵的计算器只有在用户选择新时才会重新运行 `selectedNum`但我们已经优化了母元件,而不是特定的慢线代码.

以下是最新的图表,显示这里发生的情况:

应用

时间:21:03:29

时钟

Prime 计算器

选中号: 10

增加额

纯组件

说清楚,我不是说 `useMemo` 不好,或者我们应该 *always* 尝试寻找替代方案。 我希望提出的观点是,我们应该注意应用结构;当我们重构代码,使其更可读时,我们常常免费获得性能效益,结果可能会是: `useMemo` 没必要!

这么说 `useMemo` 仍然是工具箱中有价值的工具。 在这个课程平台上,我使用 `useMemo` 一对夫妇!

我意识到这个教训是相当先进的, 随着时间的推移,在你的 React 旅程,你会开始看到重构代码和改进结构的机会,但是要达到这个点需要很多练习. 我希望,在我们继续工作的过程中,这些想法会渗透到你的脑后。

> 视频跳过 。

以下是以上视频的交互式图表:

**Sibling Clock and PrimeCalculator:**

应用

时钟

时间:21:03:29

Prime 计算器

选中号: 10

增加额

**Pure PrimeCalculator with lifted `time` state:**

应用

时间:21:03:29

时钟

Prime 计算器

选中号: 10

增加额

纯组件

> 更多的替代品
>
> 在他的博客文章中 [“Before you memo()”](https://overreacted.io/before-you-memo/), React 核心团队成员丹·阿布拉莫夫(Dan Abramov) 分享了另一种基于调整应用程序的方法。 `children`为了避免需要做任何回忆。
>
> 我们稍后再谈这个方法,当我们得知 [lifting content up](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/04-lifting-content-up).
