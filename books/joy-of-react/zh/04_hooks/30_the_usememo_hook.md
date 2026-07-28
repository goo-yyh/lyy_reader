# `useMemo` Hook

上一节介绍了 `React.memo`：父组件重新渲染时，如果传给子组件的 props 没有变化，它可以跳过这次由父组件带来的渲染。

这一节学习另一种记忆化工具：`useMemo`。它的核心作用是在多次渲染之间**记住一项计算得到的值**。

`useMemo` 通常用于性能优化，主要有两个相互关联的场景：

1. 减少单次渲染需要完成的工作。
2. 减少某个组件重新渲染的次数。

下面分别讨论。

## 场景一：昂贵计算

假设我们要开发一个工具，找出 0 到 `selectedNum` 之间的所有质数。`selectedNum` 由用户输入；质数只能被 1 和自身整除，例如 17。

一种直接实现是：维护 `selectedNum` state，再用 `for` 循环逐个检查范围内的数字。用户修改受控数字输入框时，重新计算质数列表。

这项工作可能很昂贵。如果用户输入较大的数字，程序就要检查数万个候选值。即使采用更高效的质数算法，计算量仍会随范围增大。

用户第一次选择数字，以及 `selectedNum` 发生变化时，这些计算无法避免。真正的问题是：如果其他无关更新也让同一段昂贵逻辑反复执行，应用就可能变慢。

例如，再给页面加一个数字时钟，使用之前创建的 [useTime Hook](../04_hooks/20_custom_hooks.md)：

```jsx
import React from 'react';
import format from 'date-fns/format';

import useTime from './use-time';

function App() {
  const [selectedNum, setSelectedNum] = React.useState(100);
  const time = useTime();

  // Calculate all of the prime numbers.
  // (Unchanged from the earlier example.)
  const allPrimes = [];
  for (let counter = 2; counter < selectedNum; counter++) {
    if (isPrime(counter)) {
      allPrimes.push(counter);
    }
  }

  return (
    <>
      <p className="clock">
        {format(time, 'hh:mm:ss a')}
      </p>
      <form>
        <label htmlFor="num">Your number:</label>
        <input
          id="num"
          type="number"
          value={selectedNum}
          onChange={(event) => {
            // To prevent computers from exploding,
            // we'll max out at 100k
            const num = Math.min(
              100_000,
              Number(event.target.value)
            );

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

function isPrime(n){
  const max = Math.ceil(Math.sqrt(n));

  if (n === 2) {
    return true;
  }

  for (let counter = 2; counter <= max; counter++) {
    if (n % counter === 0) {
      return false;
    }
  }

  return true;
}

export default App;
```

现在组件中有两份 state：`selectedNum` 和 `time`。`time` 每秒更新一次，用来刷新右上角的数字时钟。

问题在于，无论哪一份 state 变化，`App` 都会重新渲染，生成质数列表的代码也会再次执行。即使用户根本没有修改数字，列表仍然每秒重算一次。

![标注图：时间变化时会重新计算质数列表](../../images/04_hooks_30_01_labeled_screenshot_of_the_code_above_showing_how_whenever_the_time_value_changes.png)

JavaScript 的主线程要持续处理这些无意义的重复计算，低性能设备上的其他交互就可能变得迟缓。

如果某个 `selectedNum` 对应的质数列表已经算过，就可以在无关渲染中复用它。`useMemo` 正是用来做这件事的：

```js
const allPrimes = React.useMemo(() => {
  const result = [];

  for (let counter = 2; counter < selectedNum; counter++) {
    if (isPrime(counter)) {
      result.push(counter);
    }
  }

  return result;
}, [selectedNum]);
```

`useMemo` 接收两个参数：

1. 一个封装计算过程的回调函数。
2. 一个依赖列表。

组件首次渲染时，React 会调用这个函数计算所有质数，并把返回值赋给 `allPrimes`。

后续每次渲染，React 都要在两种行为之间选择：

1. 再次调用函数，重新计算结果。
2. 复用上一次计算得到的值。

React 使用 `Object.is` 将每个依赖与上一次的值进行比较。只要有依赖变化，就重新计算；所有依赖都相等时，则可以复用缓存。

可以把 `useMemo` 看成一小块缓存，而依赖数组就是缓存失效规则。本例表达的是：“只有 `selectedNum` 变化时，才重新生成质数列表。”如果组件只是因为 `time` 更新而渲染，React 可以继续使用旧列表。

`useMemo` 只能作为性能优化。React 在某些情况下可能丢弃缓存，因此应用的正确性绝不能依赖“只要依赖不变，计算就绝不会再次执行”这一假设。

> 与其他 API 的关系
>
> `useMemo` 和 `useEffect` 的结构很相似：都接收回调函数和依赖数组。
>
> 区别在于，`useMemo` 在**渲染期间**计算值；Effect 则在渲染提交后执行，用于让 React 与外部系统保持同步。
>
> `useMemo` 的名字也与上一节的 [`React.memo`](../04_hooks/29_pure_components.md) 相似。这并非巧合：
>
> - props 比较相等时，`React.memo` 可以复用组件上一次的结果。
> - 依赖比较相等时，`React.useMemo` 可以复用上一次的计算结果。
>
> 本节稍后还会看到它们如何配合。

下面是加入 `useMemo` 后的完整实现：

```jsx
import React from 'react';
import format from 'date-fns/format';

import useTime from './use-time';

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
          id="num"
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

function isPrime(n){
  const max = Math.ceil(Math.sqrt(n));

  if (n === 2) {
    return true;
  }

  for (let counter = 2; counter <= max; counter++) {
    if (n % counter === 0) {
      return false;
    }
  }

  return true;
}

export default App;
```

## 场景二：保持引用稳定

缓存昂贵计算只是 `useMemo` 的一种用途。它还可以保持对象、数组等值的引用稳定，从而帮助记忆化子组件跳过无关渲染。

下面的 `Boxes` 组件负责显示一组彩色方块，页面同时维护一份与它无关的用户名 state：

```jsx
import React from 'react';

import Boxes from './Boxes';

const PureBoxes = React.memo(Boxes);

function App() {
  const [name, setName] = React.useState('');
  const [boxWidth, setBoxWidth] = React.useState(1);

  const id = React.useId();

  // Try changing some of these values!
  const boxes = [
    { flex: boxWidth, background: 'hsl(345deg 100% 50%)' },
    { flex: 3, background: 'hsl(260deg 100% 40%)' },
    { flex: 1, background: 'hsl(50deg 100% 60%)' },
  ];

  return (
    <>
      <PureBoxes boxes={boxes} />

      <section>
        <label htmlFor={`${id}-name`}>
          Name:
        </label>
        <input
          id={`${id}-name`}
          type="text"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
        />
        <label htmlFor={`${id}-box-width`}>
          First box width:
        </label>
        <input
          id={`${id}-box-width`}
          type="range"
          min={1}
          max={5}
          step={0.01}
          value={boxWidth}
          onChange={(event) => {
            setBoxWidth(Number(event.target.value));
          }}
        />
      </section>
    </>
  );
}

export default App;
```

`Boxes` 已由 `React.memo` 包装，因此只要 props 不变，就可以跳过父组件带来的渲染。它自己的 state 或 context 变化仍然可以触发渲染，不过本例没有使用这两者。

然而，用户每输入一个名字字符，`PureBoxes` 仍会重新渲染。表面看，方块数据完全没有变化，为什么 `React.memo` 没有生效？

`PureBoxes` 只有一个 `boxes` prop，内容始终看起来相同：红色方块、较宽的紫色方块和黄色方块。虽然 `boxWidth` 会影响数组，但输入名字时它并没有变化。

问题在于，每次 `App` 渲染都会创建一个**全新的数组**。这些数组的内容相等，引用却不同。

先暂时离开 React，看一个普通 JavaScript 例子：

```js
function getNumbers() {
  return [1, 2, 3];
}

const firstResult = getNumbers();
const secondResult = getNumbers();

console.log(firstResult === secondResult);
```

`firstResult` 和 `secondResult` 都是 `[1, 2, 3]`，但 `===` 检查的不是结构是否相同，而是两边是否指向同一个值。

正如[“再谈不可变性”](../04_hooks/05_immutability_revisited.md)一节所述，对象和数组仅仅“看起来相同”还不够；两个变量必须指向内存中的同一个实体，引用才相等。

每次调用 `getNumbers` 都会创建一个新的数组。调用多次，内存中就会存在多个内容相同但彼此独立的数组。

字符串、数字、布尔值等简单类型可以按值比较；数组和对象则按引用比较。想进一步理解这一区别，可以阅读 Dave Ceddia 的 [A Visual Guide to References in JavaScript](https://daveceddia.com/javascript-references/)。

回到 React，`App` 本身也是一个 JavaScript 函数。每次渲染都会调用它：

```jsx
// Every time we render this component, we call this function...
function App() {
  // ...and wind up creating a brand new array...
  const boxes = [
    { flex: boxWidth, background: 'hsl(345deg 100% 50%)' },
    { flex: 3, background: 'hsl(260deg 100% 40%)' },
    { flex: 1, background: 'hsl(50deg 100% 60%)' },
  ];

  // ...which is then passed as a prop to this component!
  return (
    <PureBoxes boxes={boxes} />
  );
}
```

`name` 变化时，`App` 重新执行，创建新的 `boxes` 数组，再把它作为 prop 传给 `PureBoxes`。

于是 `PureBoxes` 必须重新渲染，因为它收到的是从未见过的新数组。数组结构没有变化并不重要；`React.memo` 只知道 `boxes` prop 的引用与上次不同。

可以用 `useMemo` 保留这份数组的引用：

```js
const boxes = React.useMemo(() => {
  return [
    { flex: boxWidth, background: 'hsl(345deg 100% 50%)' },
    { flex: 3, background: 'hsl(260deg 100% 40%)' },
    { flex: 1, background: 'hsl(50deg 100% 60%)' },
  ];
}, [boxWidth]);
```

和质数示例不同，这里并不担心数组创建本身很昂贵；唯一目的，是让特定数组的引用在无关渲染之间保持稳定。

`boxWidth` 必须列为依赖，因为用户调整红色方块宽度时，确实需要生成新数组并让 `PureBoxes` 更新。

修改前，每份渲染快照都会创建新的 `boxes` 数组：

![示意图：每份快照都会创建新的 boxes 数组](../../images/04_hooks_30_02_diagram_showing_how_each_snapshot_builds_a_brand_new_boxes_array.png)

加入 `useMemo` 后，多份快照可以复用同一个记忆化数组：

![示意图：多份快照复用同一个记忆化 boxes 数组](../../images/04_hooks_30_03_diagram_showing_how_each_snapshot_builds_a_brand_new_boxes_array.png)

引用保持不变后，只要相关输入没有变化，记忆化子组件就可以跳过父组件带来的工作。

完整实现如下：

```jsx
import React from 'react';

import Boxes from './Boxes';

const PureBoxes = React.memo(Boxes);

function App() {
  const [name, setName] = React.useState('');
  const [boxWidth, setBoxWidth] = React.useState(1);

  const id = React.useId();

  const boxes = React.useMemo(() => {
    return [
      { flex: boxWidth, background: 'hsl(345deg 100% 50%)' },
      { flex: 3, background: 'hsl(260deg 100% 40%)' },
      { flex: 1, background: 'hsl(50deg 100% 60%)' },
    ];
  }, [boxWidth]);

  return (
    <>
      <PureBoxes boxes={boxes} />

      <section>
        <label htmlFor={`${id}-name`}>
          Name:
        </label>
        <input
          id={`${id}-name`}
          type="text"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
        />
        <label htmlFor={`${id}-box-width`}>
          First box width:
        </label>
        <input
          id={`${id}-box-width`}
          type="range"
          min={1}
          max={5}
          step={0.01}
          value={boxWidth}
          onChange={(event) => {
            setBoxWidth(Number(event.target.value));
          }}
        />
      </section>
    </>
  );
}

export default App;
```

React Compiler 能自动完成许多值和组件的记忆化。未启用编译器时，也应在性能分析确认某项计算或不稳定引用造成了有意义的额外工作后，再加入 `useMemo`；不要把它当作正确性机制，也不要默认包裹每一个值。
