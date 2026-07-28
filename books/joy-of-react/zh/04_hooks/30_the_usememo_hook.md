# 使用 Memo Hook 游戏

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.03-use-memo

在最后一课,我们看到如何 `React.memo` 帮助者让我们记住一个组件,这样它只有在它的道具/状态改变时才会重新发回.

在这个教训中,我们要学会 *another* 工具,让我们做 另一种类型的回忆: **the `useMemo` hook.**

基本想法与 `useMemo` 是它允许我们 *“remember”* a 计算值介于计算值之间。

我们一般使用这个钩子来进行性能优化. 它可以用两种不同但相关的方式:

1. 我们可以减少在特定范围内需要完成的工作量。
2. 我们可以减少一个组件重新交付的次数。

让我们来谈谈这些策略,一个一个的。

## 使用例1:重计算

假设我们正在建立一个工具,帮助用户找到 0 和 0 之间的所有质数 `selectedNum`时, `selectedNum` 是用户提供的值。 一个质数是只能被1和自身除去的数字,比如17.

这里有一个可能的执行。 尝试改变 "**Your number**" 看它如何运作:

在这个代码中,我们有一个单一的状态, `selectedNum`使用一个 *for* 循环,我们手动计算 0 到 `selectedNum`。用户可以更改 `selectedNum` 通过编辑控制的数字输入。

**This code requires a significant amount of computation.** 如果用户选择一个大 `selectedNum`我们需要通过 *tens of thousands* 数字,检查每个是质数。 在那里的时候 *are* 比我上面使用的更高效的质检算法, 它总是会是计算密集的。

现在,我们不能完全避免这项工作。 我们 *need* 以至少一次完成所有这些工作,并每次用户选择新号码时再次完成。 但是,如果我们结束 做这项工作 *gratuitously*我们可能会遇到表演问题

例如,让我们假设我们的例子还包含一个数字时钟,使用 [useTime hook](https://courses.joshwcomeau.com/joy-of-react/03-hooks/06-custom-hooks) 我们创造了。

```html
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

我们的申请现在有了 *two* 状态片段, `selectedNum` 和 `time`每秒钟一次, `time` 变量被更新以反映当前时间,而该值用于制作出右上角的数字时钟。

**Here's the issue:** 任何时候 *either* 这些状态变量的改变, 组件重置, 我们重置所有这些昂贵的计算。 因为 `time` 每秒变化一次,意味着我们 *constantly* 重新生成该质数列表, 即使用户的选定数字没有改变 !

![Labeled screenshot of the code above, showing how whenever the time value changes, the prime numbers have to be recalculated](../../images/04_hooks_30_01_labeled_screenshot_of_the_code_above_showing_how_whenever_the_time_value_changes.png)

内 JavaScript我们只有一条主线,我们保留它 *super* 忙着一遍又一遍地运行这个代码 每秒。 这意味着当用户尝试做其他事情时,特别是在下端设备上,应用程序可能感到疲软.

**But what if we could “skip” these calculations?** 如果已经有给定数字的素数列表,为什么不 *re-use* 而不是每次从零开始计算?

就是这个 `useMemo` 允许我们这样做。 是这样的:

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

`useMemo` 需要两个参数:

1. 一组工作需要完成, 以召回功能包裹
2. 依赖性列表

在上载期间,当这个组件首次被制备时, React 将引用此函数来运行所有此逻辑,计算所有质数。 **Whatever we return from this function is assigned to the `allPrimes` variable.**

但是,对于以后的每一段话, **React has a choice to make.** 应否:

1. 再次输入函数,以重新计算值,或
2. 重新使用它已有的数据,从
  
  最后一个
  
  时间它做了这个工作。

为了回答这个问题, React 查看所提供的依赖列表。 上次变身后有没有改变? 如果是的话, React 将重新运行所提供的函数,以计算新值。 否则,它会跳过所有的工作,重新使用之前的计算值.

**`useMemo` is essentially like a lil’ cache, and the dependencies are the cache invalidation strategy.**

在这种情况下,我们基本上是在说“重新计算质数清单...... *only when* `selectedNum` 变动”。 当组件重新提交时 *other* 理由(例如: `time` 状态变量变化),, `useMemo` 忽略函数并沿缓存值传递。

> 与其他东西的相似性
>
> 你可能已经注意到了: `useMemo` 结构很像 `useEffect`它们都使用回调函数和依赖数组。
>
> 主要的区别是 `useMemo` 用于计算一个值 *during render*。同时,效果引用回调函数 *after* 渲染,以同步 React 状态与某种外部系统。
>
> 你也许也注意到: `useMemo` 钩子有一个类似的名字 `React.memo` 帮助者,我们看到 [previous lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.02-pure-components).
>
> 这不是巧合! 事实上,他们都做了类似的事情:
>
> - React. memo.
>
>   记住
>
>   生成组件
>
>   ,仅在
>
>   道具
>
>   页:1
> - React. use Memo 语句
>
>   记忆一个结果
>
>   计算
>
>   ,仅在
>
>   依赖关系
>
>   页:1
>
> 我们以后会多谈他们如何互动

我们的解决方案的现场版本 执行 `useMemo` 钩子 :

```html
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

## 使用例2:保留参考文献

所以我们看到了 `useMemo` 可以通过缓存昂贵的计算来帮助提高性能. 这是 *one* 但这不是唯一的办法! 我们来谈谈另一个用案

在下面的例子中,我创造了一个 `Boxes` 组件。 它显示一组色彩丰富的盒子,用于某种装饰目的.

我也有一点无关紧要的状态,用户的名字.

```html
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

我们 `Boxes` 组件由 `React.memo()`。这意味着它只应在道具改变时重新投放。

*And yet,* 当用户更改姓名时, `PureBoxes` 再来一次!

以下是一个显示这种动态的图表. 尝试在文本输入中打字, 并注意两个组件如何重递 :

应用

名称

:

方框

道具 : {框}

纯组件

或 为什么我们不是 `React.memo()` 部队战地在这里保护我们?

那个 `PureBoxes` 组件只有1个道具, `boxes`似乎我们给它的数据 完全一样 常同:红匣,宽紫匣,黄匣. 我们 *do* 有个 `boxWidth` 影响 `boxes` 阵列,但我们不会改变它!

**Here's the problem:** 每一次 React 重新投降,我们正在制作一个 *brand new array*。它们相当于 *value*,但就 *reference*.

我想我们忘了会很有帮助的 React 说说老话 JavaScript让我们看看类似的情况:

```js
function getNumbers() {
  return [1, 2, 3];
}

const firstResult = getNumbers();
const secondResult = getNumbers();

console.log(firstResult === secondResult);
```

你觉得呢? 已经 `firstResult` 等于 `secondResult`?

从某种意义上说,他们是。 两种变量的结构相同, `[1, 2, 3]`但这不是什么 `===` 操作员正在检查 。

相反, `===` 正在检查是否有两个表达式 *are the same thing.*

这是我们在 [“Immutability Revisited” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/03-immutability)当涉及物体和阵列时,它们不足以 *look* 一样 他们必须 *be* 一样 这两个变量都需要指向计算机内存中持有的同一实体.

每次我们引用 `getNumbers` 函数,我们创建一个全新的阵列, 一个独特的东西 持有在计算机的内存。 如果我们多次引用它,我们将存储这个阵列的多个副本在记忆中.

请注意,简单的数据类型——诸如字符串,数字,布尔值之类的东西——可以按数值进行比较. 但是,当它涉及到数组和物体时,它们只能被比作: *reference*有关此区别的更多信息, [A Visual Guide to References in JavaScript](https://daveceddia.com/javascript-references/).

**Taking this back to React:** 我们 `PureBoxes` React 组件也是一个 JavaScript 函数。 当我们行使这一职能时,我们援引这一职能:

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

当 `name` 状态改变,我们 `App` 组件重置,重置所有代码。 我们建造了一个全新的 `boxes` 数组,然后传给我们 `PureBoxes` 组件。

**And `PureBoxes` re-renders, because we gave it a brand new array!**

那个 *structure* 会 议 日 程 和 议 程 `boxes` 阵列之间没有变化,但这无关紧要。 全体 React 知道这是 `boxes` prop已经接收到一个新创建的,从未出现过的阵列.

为了解决这个问题,我们可以使用 `useMemo` 钩子 :

```js
const boxes = React.useMemo(() => {
  return [
    { flex: boxWidth, background: 'hsl(345deg 100% 50%)' },
    { flex: 3, background: 'hsl(260deg 100% 40%)' },
    { flex: 1, background: 'hsl(50deg 100% 60%)' },
  ];
}, [boxWidth]);
```

不像我们早些时候看到的例子, 有了质数, 我们并不担心计算成本。 我们唯一的目标就是 *preserve a reference* 用于特定阵列。

我们列出 `boxWidth` 作为依赖,因为我们 *do* 想要这个 `PureBoxes` 当用户调整红框的宽度时,组件将重排。

我想草图有助于说明问题。 之前,我们创建了一个全新的阵列, 作为每个快照的一部分:

![Diagram showing how each snapshot builds a brand new “boxes” array](../../images/04_hooks_30_02_diagram_showing_how_each_snapshot_builds_a_brand_new_boxes_array.png)

与 `useMemo`但是,我们重新使用 一个以前创建的 `boxes` 数组 :

![Diagram showing how each snapshot builds a brand new “boxes” array](../../images/04_hooks_30_03_diagram_showing_how_each_snapshot_builds_a_brand_new_boxes_array.png)

通过保留同样的参考 跨多个 musics, 我们允许纯组件 运行我们想要的方式, 忽略 这一点不影响UI。

这里有一个更新的沙盒,包括 `useMemo` 修复。 尝试在“ 名称” 字段中打字, 并注意控制台 :

```html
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
