# 业绩

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.06-context-performance

在最后一个单元中,我们学会了如何创建“纯”组件,其中包括: [React.memo](https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.02-pure-components)。纯元件是指除非其道具或状态发生变化,否则不会重交的元件.

**But what happens when a pure component consumes a context?** 例如:

```jsx
import { FavouriteColorContext } from './App';

function Sidebar() {
  const favouriteColor = React.useContext(FavouriteColorContext);

  return (
    <div style={{ backgroundColor: favouriteColor }}>
      Sidebar
    </div>
  )
}

export default React.memo(Sidebar);
```

通过包装 `Sidebar` 与 `React.memo`,我们产生一个 *pure component*但有什么影响? 此组件何时重新交付 ?

**Essentially, you can think of context as “internal props”.** 它遵循与道具相同的规则. 如果上下文中持有的值发生变化,则此组件将重新交接 。

功能上相当于这个:

```jsx
function Sidebar({ favouriteColor }) {
  return (
    <div style={{ backgroundColor: favouriteColor }}>
      Sidebar
    </div>
  )
}

export default React.memo(Sidebar);
```

以下是我们对纯元件如何工作的更新定义:

如果

道具,状态变量,

或

上下文值

变化。

## 记忆上下文值

在90%的情况下, 我们不会通过上下文传递一个值。 我们会通过一些东西, 包装在一个物体。

这里有一个更现实的例子:

```jsx
export const FavouriteColorContext = React.createContext();

function App() {
  const [
    favouriteColor,
    setFavouriteColor
  ] = React.useState('#EBDEFB');

  return (
    <FavouriteColorContext.Provider
      value={{ favouriteColor, setFavouriteColor }}
    >
      <Home />
    </FavouriteColorContext.Provider>
  );
}
```

我们正在通过州价值, `favouriteColor`,以及国家强化职能, `setFavouriteColor`.

当我们通过这样的多重价值, 它会给我们纯洁的部件造成破坏?

**Let's solve a mystery.** 在下面,你会找到一个游乐场与一个 `ColorPicker` 用于消耗 `FavouriteColor` 上下文。 还有一块无关紧要的状态 `count`.

`ColorPicker` 一个纯的成分, 它完全不依赖于 `count` 变量, **but it re-renders when `count` changes.**

你的任务是找出原因 并修复它 `ColorPicker` 仅在 `favouriteColor` 状态变化。

**Acceptance Criteria:**

- 单击“ 回答: 0” 按钮不应导致
  
  颜色选择器
  
  组件以重置。
- “ 剪辑器完成 ” 信息随时被登录
  
  颜色选择器
  
  重新回复,这样你就会知道,一旦点击“Count”按钮,你就能成功产生控制台信息。

> 提示
>
> 你也许想看看 [“Memoization” lessons](https://courses.joshwcomeau.com/joy-of-react/03-hooks/08-memoization) 从最后一个模块。

```html
import React from 'react';

import FavouriteColorProvider from './FavouriteColorProvider';
import Counter from './Counter';
import ColorPicker from './ColorPicker';

function App() {
  const [count, setCount] = React.useState(0);

  return (
    <>
      <FavouriteColorProvider>
        <Counter count={count} setCount={setCount} />
        <ColorPicker />
      </FavouriteColorProvider>
      
      <p>
        Current count: {count}
      </p>
    </>
  );
}

export default App;
```

我们来调查一下!

**Note:** 在下面的视频中,你可能会注意到没有 `<p>` 显示当前计数。 我在录制视频后加入了这一段,以明确国家不应该被移入儿童部分. 抱歉弄错了!

视频摘要

简单解释一下这里发生的事情: 我们有两件状态的应用程序.

- 计数
  
  住在这里
  
  应用
  
  专用于
  
  计数器
  
  .
- 最喜欢的颜色
  
  我们的生活
  
  喜好颜色
  
  源组件,并随其设置功能通过上下文传递。

那个 `ColorPicker` 组件会消耗此上下文,并使用它来控制颜色输入。

`ColorPicker` 也是纯成分,因为 `React.memo`。这意味着只有当它的道具、状态或上下文发生变化时,它才会重新交接。

**And yet,** 此组件在 `count` 状态变量变化 ! 这是令人困惑的,因为 `ColorPicker` 也没有 `FavouriteColorProvider` 取决于 `count`.

**Here's the key:** 上下文值本身是一个带有两个密钥/值对的对象。 我们可以看这个 如果我们把它分开:

```jsx
function FavouriteColorProvider({ children }) {
  const [favouriteColor, setFavouriteColor] = React.useState(
    '#EBDEFB'
  );

  // This is the object getting passed through context:
  const value = { favouriteColor, setFavouriteColor };

  return (
    <FavouriteColorContext.Provider value={value}>
      {children}
    </FavouriteColorContext.Provider>
  );
}
```

无论何时 `count` 变化, `App` 组件重置,重置 `FavouriteColorProvider`生成全新的 `value` 对象。

`ColorPicker` 收到这个 `value` 对象通过上下文,当此对象改变时,它会重新回复:

```jsx
function ColorPicker() {
  const id = React.useId();

  // This component re-renders when `value` changes:
  const value = React.useContext(FavouriteColorContext);

  // We destructure the values we need from this `value` object:
  const { favouriteColor, setFavouriteColor } = value;

  // The rest omitted for brevity
}
```

我在上面提到的情况与“内部道具”相似。 但它是一个整体目标, *not* 该对象内的各个值,在纯组件计算中加以考虑。

```jsx
// It's equivalent to this:
function ColorPicker({ value }) {
  const id = React.useId();

  // We destructure the values we need from this `value` prop:
  const { favouriteColor, setFavouriteColor } = value;

  // The rest omitted for brevity
}
```

**So, how do we fix this?** `React.useMemo` 能帮忙!

解决办法如下:

```jsx
// FavouriteColorProvider.js
function FavouriteColorProvider({ children }) {
  const [favouriteColor, setFavouriteColor] = React.useState(
    '#EBDEFB'
  );

  const value = React.useMemo(() => {
    return { favouriteColor, setFavouriteColor };
  }, [favouriteColor]);

  return (
    <FavouriteColorContext.Provider value={value}>
      {children}
    </FavouriteColorContext.Provider>
  );
}
```

我们告诉 React 存储此引用 `value` 对象。 此对象只有在 `favouriteColor` 变化,由于依赖数组。

若为 `count` 改变,它确实引起 `FavouriteColorProvider` 重新投降,但是, `useMemo` 将忽略此参数, 沿着存储的引用 。

结果, `ColorPicker` 获得完全相同的引用,而不重交。 只有在上下文值变化时才会重新交接,只有在 `favouriteColor` 设置为新值。

**This stuff is confusing.** 回忆性的东西已经很复杂,而且难以理解,随着上下文而变得更糟.

直觉会随时间而来,随着你利用上下文获得更多的练习. 同时,这里还有一条拇指规则,你可以用来作为捷径: **When passing an object or array through context, always memoize it with `useMemo`.**

> 视频跳过 。

> 解决方案代码
>

>
> 解决这个问题的诀窍是记住 `value` 通过上下文传递的对象 :
>
> ```jsx
> // FavouriteColorProvider.js
> import React from 'react';
>
> export const FavouriteColorContext = React.createContext();
>
> function FavouriteColorProvider({ children }) {
>   const [favouriteColor, setFavouriteColor] = React.useState(
>     '#EBDEFB'
>   );
>
>   const value = React.useMemo(() => {
>     return { favouriteColor, setFavouriteColor };
>   }, [favouriteColor]);
>
>   return (
>     <FavouriteColorContext.Provider value={value}>
>       {children}
>     </FavouriteColorContext.Provider>
>   );
> }
>
> export default FavouriteColorProvider;
> ```

> 我们为什么要用上下文?
>
> 在那个 [“Context Syntax” lesson](https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.02-syntax#when-to-use-context)我建议用上下文来形容,
>
> 在这个例子中,基于我们坐在我们面前的代码, 并不真正需要上下文。 那个 `favouriteColor` 州可以直接通过道具, 我想大多数人会同意 事情会比较简单。
>
> **But this is a contrived example.** 为了集中研究背景力学,我决定剥去所有的杂乱无章.
>
> **Think of this as a scaled-down model,** 像一个1: 8的尺度 React 应用 我们正在学习如何在这种简化的设置中使用上下文,这样我们就可以将这些技能应用到更大的,更不易操作的代码库中.

### 纪念供应商部分?

一个比较常见的想法是,在试图解决上面的谜团时,要记住 `FavouriteColorProvider` 组件, `React.memo`.

这种方法证明相当反直观. 让我们讨论一下。

视频摘要

而不是回忆 `value` 如果我们能像这样记住这个部件呢?

```jsx
function FavouriteColorProvider({ children }) {
  const [favouriteColor, setFavouriteColor] = React.useState(
    '#EBDEFB'
  );

  // Don't memoize the `value`...
  const value = { favouriteColor, setFavouriteColor };

  return (
    <FavouriteColorContext.Provider value={value}>
      {children}
    </FavouriteColorContext.Provider>
  );
}

// ...memoize the entire component!
export default React.memo(FavouriteColorProvider);
```

这个 *seems* 像它应该工作! 但问题是 `children` 螺旋桨。

正如我之前提到的, 我们倾向于认为 `children` 是一种特殊的东西, 但实际上它是一个道具 像任何其他。

内部 `App`,我们看到如何 `children` 定义为:

```jsx
function App() {
  const [count, setCount] = React.useState(0);

  return (
    <FavouriteColorProvider>
      <Counter count={count} setCount={setCount} />
      <ColorPicker />
    </FavouriteColorProvider>
  );
}
```

那个 JSX 有点含混,但让我们拿 `<Counter>` 元素作为示例。

纯洁 JS,这将是:

```js
React.createElement(Counter, { count, setCount });
```

当我们把这个部分, `createElement` 函数返回“React 元素”实际上是一个 JS 对象 :

```js
{
  $$typeof: Symbol(react.element),
  type: ƒ Counter,
  props: { count, setCount },
},
```

因为 `FavouriteColorProvider` 有两个孩子元素,实际 `children` 道具是一个阵列,像这样:

```js
[
  {
    $$typeof: Symbol(react.element),
    type: ƒ Counter,
    props: { count, setCount },
  },
  {
    $$typeof: Symbol(react.element),
    type: ƒ ColorPicker,
    props: {},
  },
]
```

**Here's the catch:** 每次都这样 `App` 生成一个全新的阵列 包含两个全新的元素

如果一个 React 组件为 a React 作为道具的元素(通常 `children`但是,正如我们在 [“Slots” lesson](https://courses.joshwcomeau.com/joy-of-react/04-component-design/07-slots),它可以是任何道具),即 React 每次渲染时都会重新生成元素。

**Can we memoize a React element?** 如果我们做这样的事呢?

```jsx
function App() {
  const [count, setCount] = React.useState(0);

  const counterElem = React.useMemo(() => {
    return <Counter count={count} setCount={setCount} />
  }, [count]);

  console.log(count)

  return (
    <FavouriteColorProvider>
      {counterElem}
      <ColorPicker />
    </FavouriteColorProvider>
  );
}
```

这个是 *weird* 我从未见过有人尝试过

也行不通(至少,在这种情况下也不行),因为无论何时,该元素都会重新生成. `count` 变化 - 它是需要的 `<Counter>` 元素!

这东西很滑稽 但这是外卖: **When it comes to context providers, we should memoize the `value`. We can't memoize the component itself.**

> 视频跳过 。

这是沙盒 我们尝试的解决方案, 如果你想插一下:

```html
import React from 'react';

import FavouriteColorProvider from './FavouriteColorProvider';
import Counter from './Counter';
import ColorPicker from './ColorPicker';

function App() {
  const [count, setCount] = React.useState(0);

  const counterElem = React.useMemo(() => {
    return <Counter count={count} setCount={setCount} />;
  }, [count]);

  return (
    <FavouriteColorProvider>
      {counterElem}
      <ColorPicker />
    </FavouriteColorProvider>
  );
}

export default App;
```
