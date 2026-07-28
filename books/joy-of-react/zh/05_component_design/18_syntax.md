# 语法

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.02-syntax

举例来说,我们假设 `favouriteColor` 我们想利用上下文向应用程序的每个部分提供。

有两个步骤: **providing** 和 **consuming.**

### 步骤1:提供

在第一步,我们使用 *provider* 通过上下文提供特定价值。 我们这样做的方式是把我们的应用程序包成一个提供方组件,我们从它那里得到 React 当创建上下文时。

是这样的:

```jsx
// App.js
import React from 'react';

import Home from './Home';

// Create a new context
export const FavouriteColorContext = React.createContext();

function App() {
  const [
    favouriteColor,
    setFavouriteColor
  ] = React.useState('#EBDEFB');

  // Wrap everything `App` would normally render inside
  // a Provider, and pass our `favouriteColor` state
  // variable as the value:
  return (
    <FavouriteColorContext.Provider value={favouriteColor}>
      <Home />
    </FavouriteColorContext.Provider>
  );
}

export default App;
```

首先,我们创建一个“联系” `React.createContext()` 方法。

一个“背景”可以被认为是一个频道,一个无线电频率,我们可以用来通过应用广播数据。 它是我们用来从一个地点到另一个地点传递价值的车辆.

更具体而言, `FavouriteColorContext` 是一个普通的Or. JavaScript 对象。 包括一堆东西 React 内部使用。 其中还包括: `Provider` 需要我们提供组件。

当我们做出 `<FavouriteColorContext.Provider>`我们开始播送一个价值 提供给任何后裔 在这种情况下,我们广播 `favouriteColor` 状态变量。

通常,提供方组件被保留在我们应用程序的顶端,这样它们的广播就可以在应用程序中到达任何地方.

> 稍有改进 React 19
>
> 内 React 19,上下文对象本身作为提供者发挥作用:
>
> ```jsx
> export const ThemeContext = React.createContext();
>
> function App() {
>   return (
>     <ThemeContext value={/* ... */}>
>       <Home />
>     </ThemeContext>
>   );
> }
> ```
>
> 而不是渲染 `<ThemeContext.Provider>`,您可以保存几个字符并渲染 `<ThemeContext>` 相反。 `.Provider` 不再需要。
>
> 幸运的是,你现在 React 18码仍然有效 React 19个; `.Provider` 后缀仍然被支持,即使它不再需要。 那个 React 团队已经发出信号, 将自动提供代码模式 ?

### 步骤2:消费

当我们想要访问这个值时,我们这样做是这样的:

```jsx
import { FavouriteColorContext } from './App';

function Sidebar() {
  const favouriteColor = React.useContext(FavouriteColorContext);
}
```

`useContext` 是一种钩子,旨在“插进”某一特定上下文,并拔出其当前价值。 这样的话,我们就要交给他 `FavouriteColorContext` 我们创建的对象 `App`它在抢夺 `favouriteColor` 输入的值。

为了扩大频道/频率类比, `useContext` 就像收音机一样 通过传递 `FavouriteColorContext` 值,我们正在调用这个无线电 正确的频率,和 `favouriteColor` 音乐开始播放。

> 稍有改进 React 19
>
> 内 React 19,我们可以使用新的 `use` 要消耗上下文的钩子 :
>
> ```diff
> import { FavouriteColorContext } from './App';
>
> function Sidebar() {
> - const favouriteColor = React.useContext(FavouriteColorContext);
> + const favouriteColor = React.use(FavouriteColorContext);
> }
> ```
>
> 那个 [new `use` hook](https://react.dev/reference/react/use) 旨在让我们从上下文或承诺中提取价值(尽管后者只与特定的数据对比库合作)。
>
> 不同于其他 React 钩子, `use` *can* 有条件使用。 这意味着,不像 `useContext`,可以在提前返回后使用:
>
> ```jsx
> function SomeComponent({ isEnabled, children }) {
>   if (!isEnabled) {
>     return null;
>   }
>
>   // ✅ No problems with this hook after the early return:
>   const theme = use(ThemeContext);
>
>   return (
>     <div style={{ color: theme.color }}>
>       {children}
>     </div>
>   );
> }
> ```

---

这是执行这个模式的沙盒。 花几分钟闲逛,感受一下它是如何设置的和如何运作的!

```html
import React from 'react';

import Home from './Home';

export const FavouriteColorContext = React.createContext();

function App() {
  const [
    favouriteColor,
    setFavouriteColor,
  ] = React.useState('#EBDEFB');

  return (
    <FavouriteColorContext.Provider
      value={favouriteColor}
    >
      <Home />
    </FavouriteColorContext.Provider>
  );
}

export default App;
```

## 在上下文中更新值

在上述例子中, `favouriteColor` 状态变量正作为只读值通过上下文传递。 没有办法改变这种价值。

如果我们想让一些后代能够改变颜色呢?

我们可以解决这个问题 **passing the setter function through context as well**。这与我们在 [Lifting State Up lesson](https://courses.joshwcomeau.com/joy-of-react/02-state/08-lifting-state-up).

这是最新的沙盒 注意到 `Sidebar` 组件现在同时使用当前状态值 *and* 设置函数,允许用户更改侧边栏的颜色 :

```html
import React from 'react';

import Home from './Home';

export const FavouriteColorContext = React.createContext();

function App() {
  const [
    favouriteColor,
    setFavouriteColor
  ] = React.useState('#EBDEFB');

  // Pass an object through context, containing both
  // the state value and the state-setter function.
  const value = {
    favouriteColor,
    setFavouriteColor,
  }

  return (
    <FavouriteColorContext.Provider value={value}>
      <Home />
    </FavouriteColorContext.Provider>
  )
}

export default App;
```

实际上,我们几乎总是通过上下文传递一个对象,因为这使我们能够将多个价值组合在一起。

**And so, here's the basic formula:**

1. 创建新上下文
  
  React创建关联
  
  .
2. 使用
  
  供应商
  
  组件,从上下文来包围应用程序。 在应用程序的其他部分传递一组您需要的值。
3. 从上下文中调出您需要的数据
  
  内容
  
  钩子.

下一课,我们再练习!

> 何时使用上下文
>
> **You might be wondering:** 我们何时应该使用上下文来绕过应用程序的状态,何时应该使用喷嘴钻孔?
>
> 环境最常用 *global state*。“全球状态”一词用于应用程序许多不同部分所需的状态,如颜色主题,或当前登录的用户。 这与 *local state*,它只在应用程序的单个位置使用。
>
> 这就是说,地方州与全球州之间有谱;这不是二进制! 所以事情没那么简单 *“use context for global state”*.
>
> **Here's my rule of thumb:** 如果我发现我一直要通过一个道具 *through* 一个组件,我也许应该用上下文。
>
> 例如,考虑这个部分:
>
> ```jsx
> function AccountSettings({ user }) {
>   return (
>     <section>
>       <UserProfile user={user} />
>     </section>
>   );
> }
> ```
>
> 那个 `AccountSettings` 组件不实际使用 `user` 道具,它直接传递给 `UserProfile`.
>
> 我不介意有时这样做, 但如果我发现我 *keep* 需要传递一个特定的道具, 这是一个标志,我也许应该切换到上下文。
>
> 这是对我最有利的策略,但这是主观的,没有正确/错误的答案!
