# 记忆化之外的方案

在 [`useMemo` 一节](../04_hooks/30_the_usememo_hook.md)中，我们用 `useMemo` 缓存了生成质数列表这项昂贵计算：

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

这种写法完全有效。不过退一步观察组件结构，会发现 `App` 同时承担了两项互不相关的职责：

1. 运行数字时钟。
2. 选择数字并计算、展示对应的质数。

如果把它们拆成两个组件，会怎样？

```jsx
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

现在 `Clock` 和 `PrimeCalculator` 是兄弟组件。`Clock` 内部的时间更新只会让 `Clock` 重新渲染，不会连带执行它的兄弟 `PrimeCalculator`；而修改 `selectedNum` 时，计算器仍会正常重新渲染。

学习 React 时经常会听到“状态提升”，但有时更好的办法恰恰是**把状态下沉**。每个组件应尽量承担清晰、单一的职责。原来的 `App` 把两个无关任务放在一起，才让时钟更新反复触发质数计算。

当然，真实应用中并非所有 state 都能下沉。有些数据确实要由较高层的祖先统一管理。

假设 `time` 必须留在 `PrimeCalculator` 上方，因为父组件还要根据一天中的时间改变背景颜色：

```jsx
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

为了计算 `backgroundColor`，时间 state 被提升到了 `App`。于是 `time` 每秒更新时，`App` 会重新渲染，普通的 `PrimeCalculator` 也会随父组件再次执行。

除了再次使用 `useMemo` 缓存质数计算，我们还可以记忆化整个组件：

```jsx
// PrimeCalculator.js
function PrimeCalculator() {
  // Unchanged
}

export default React.memo(PrimeCalculator);
```

正如[“React 为什么重新渲染”](./28_why_react_re_renders.md)一节所述，`React.memo` 会在父组件重新渲染时比较传给子组件的 props。如果 props 没有变化，React 通常可以复用上次结果，跳过这次子组件渲染。

本例中的 `PrimeCalculator` 没有 props，也没有读取会变化的 context，因此 `time` 更新不会让它重新渲染。它自己的 `selectedNum` state 发生变化时，组件仍会正常更新。要记住，`React.memo` 只比较父组件传入的 props；组件自己的 state 或它所消费的 context 变化，仍然可以触发重新渲染。

这里发生了一个边界上的转变：

- 使用 `useMemo` 时，我们只缓存“生成质数列表”这项计算。
- 使用 `React.memo` 时，我们让整个 `PrimeCalculator` 在外部输入未变化时跳过父级带来的重复渲染。

两种方式都能保证昂贵的质数计算只在用户选择新数字时重新执行，只是优化发生在不同层级。

这并不意味着 `useMemo` 不好，也不意味着永远都应该寻找替代品。真正值得注意的是组件结构：把互不相关的职责拆开，常常既提高可读性，又自然缩小重新渲染的范围，甚至不再需要 `useMemo`。

因此，可以按下面的顺序思考性能问题：

1. 先确认是否真的存在可感知的昂贵工作。
2. 检查 state 能否下沉，以及组件职责能否拆得更清楚。
3. 共享 state 必须留在祖先中时，再考虑用 `React.memo` 隔离子树，或用 `useMemo` 缓存具体计算。

兄弟组件适合隔离彼此无关的局部 state；`React.memo` 则适合在共享 state 必须位于祖先时，阻断与子组件无关的父级更新。

> 还有其他方案
>
> React 核心团队成员 Dan Abramov 在 [Before you memo()](https://overreacted.io/before-you-memo/) 一文中展示了另一种思路：利用 `children` 重组组件树，从而避开手动记忆化。
>
> 后续讲到“提升内容”时，还会进一步讨论这种模式。
