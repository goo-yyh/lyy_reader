# 组件实例

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/09-component-instances

有个重要的概念 React 很少讨论: React我们 **create a component instance.**

许多关于组件实例的在线信息非常,非常过时;关于这个话题的最受欢迎的博客文章是2016年的! React 已经更改 *a ton* 从那以后 文章中提到的很多事情 都不是真的了

我们来调查一下

视频摘要

**Note:** 这段视频特别难总结,因为它挖出两个独立的沙盒. 页:1 *strongly* 推荐观看视频,如果你还没有! 它涵盖了一些非常重要的东西,而这个总结并没有起到公正的作用.

- 当我们创建状态钩时,该状态实际住在哪里? 它是否与 React 元素,或存储在一个集中的地方?
- 丢失的信息被称为
  
  组件实例。
- 只要我们第一次提出一个组成部分,我们就“列入”这个组成部分。 搭载一个组件涉及两个步骤:
  
  1. 我们来评估退货情况 JSX 并传递到 React,这样 React 可以创建相应的 DOM 元素。
  2. 我们创造了一个
    
    组件实例
    
    ,一个长寿对象,它保存了该组件的特定实例的背景信息。
- 国家储存在这个特定的例子上。 当我们写的时候
  
  React使用状态( )
  
  ,此代码“ hocks into”实例,从实例中获取并设定状态。
- 有条件的渲染是可能的
  
  卸载
  
  a 构成部分。 当我们卸载一个组件时,我们会摧毁组件实例,任何存储状态都会永远丢失.
- 组件实例允许我们制作多个相同组件的"复制品",它们各自都有自己的内部状态.

> 视频跳过 。

这是录像上的第一个沙盒 最小的 React 应用程序 :

...这里是录像上的第二个沙盒, 更复杂的应用与可切换脚印。

```html
import React from 'react';

function App() {
  const [
    includeFooter,
    setIncludeFooter,
  ] = React.useState(false);

  return (
    <>
      <h1>Some Application</h1>
      <form className="footer-toggle-wrapper">
        <input
          type="checkbox"
          id="footer-toggle"
          checked={includeFooter}
          onChange={(event) => {
            setIncludeFooter(event.target.checked);
          }}
        />
        <label htmlFor="footer-toggle">
          Toggle Footer
        </label>
      </form>
      {includeFooter && <Footer />}
    </>
  );
}

function Footer() {
  const [
    backgroundColor,
    setBackgroundColor,
  ] = React.useState('#232538');

  return (
    <footer style={{ backgroundColor }}>
      <form>
        <label htmlFor="bg-picker">
          Tweak background:
        </label>
        <input
          type="color"
          id="bg-picker"
          value={backgroundColor}
          onChange={(event) => {
            setBackgroundColor(event.target.value);
          }}
        />
      </form>
      <p>
        © Some Application Inc., 1998-present. All
        Rights Reserved.
      </p>
    </footer>
  );
}

export default App;
```

> 元素不创建实例, 渲染会
>
> 假设我们有以下代码:
>
> ```jsx
> import React from 'react';
>
> function Counter({ initialValue = 0 }) {
>   const [count, setCount] = React.useState(initialValue);
>
>   return (
>     <button onClick={() => setCount(count + 1)}>
>       {count}
>     </button>
>   );
> }
>
> const elem = <Counter initialValue={10} />;
>
> console.log(elem);
> ```
>
> 我们正在创造一个 `<Counter />` 元素,但我们不是 *doing* 随你怎么说 因此, `Counter` 组件实际上不会实现。 没有组件实例,没有 `count` 状态变量,没有。
>
> 要点是: *descriptions* 我们想创造的东西。 在这种情况下,我们描述 `Counter` 初始值为 `10`:
>
> ```js
> {
>   type: ƒ Counter,
>   key: null,
>   ref: null,
>   props: {
>     initialValue: 10
>   },
>   _owner: null,
>   _store: {}
> }
> ```
>
> 为了建立一个组件实例,我们必须使它:
>
> ```jsx
> import { createRoot } from 'react-dom/client';
>
> const root = createRoot(document.querySelector('#root'));
> root.render(<Counter initialValue={10} />);
> ```
>
> 我们一起走 `<Counter />` 说明 React,这样 React 能令其真实. React 使 `Counter` 中创建实例,并添加 `<button>` 页:1 DOM.
>
> 我们的日常工作 React很容易忘记这是所有事物的根源 React 应用。 这是一种“设置并忘记”的东西,不需要任何维修。 但从根本上来说, React 元素不做任何事情,直到我们给他们 React 将交付。
