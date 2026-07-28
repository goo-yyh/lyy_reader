# 儿童倡议

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03.04-children

假设我们在建立习俗 *button* 组件。 它应该看起来像一个普通的 HTML 按钮,但它应当有一个红色背景和白色文本。

我们可以这样写:

```jsx
function RedButton({ contents }) {
  return (
    <button
      style={{
        color: 'white',
        backgroundColor: 'red',
      }}
    >
      {contents}
    </button>
  );
}
```

...然后我们用它像这样:

```jsx
root.render(
  <RedButton contents="Don't click me" />
);
```

这工作... 但感觉有点好笑,不是吗? 这和我们如何使用典型的 HTML 按钮,将内容放在打开和关闭标记之间:

```html
<button>
  Don't click me
</button>
```

做为合成糖? React 让我们用我们的定制组件做同样的事情:

```jsx
root.render(
  <RedButton>
    Don't click me
  </RedButton>
);
```

当我们这样做, 我们可以通过 `children` 道具 :

```jsx
function RedButton({ children }) {
  return (
    <button
      style={{
        color: 'white',
        backgroundColor: 'red',
      }}
    >
      {children}
    </button>
  );
}
```

这是一个高质量的 生活的东西 React 为我们做。 当我们传递的东西 在开放和关闭标签之间, React 自动向我们提供该值 `children`.

我们通过检查可以看到这一点 React 生成的元素 :

```html
import React from 'react';

const element = (
  <div>
    Hello World
  </div>
);

console.log(element);
```

`children` 在道具方面是一种特殊价值,是“保留词”。

**But it's not *那个* special.*"我认为很多新人 React 认为 `children` 与其它道具不同 事实上,这是完全相同的。

如果我们愿意,我们可以通过 `children` 在"传统"的方式。 它的clunky, 但结果是一样的:

```jsx
// This element:
<div children="Hello world!" />

// …is equivalent to this one:
<div>
  Hello world!
</div>
```

所以,我们得到了一个特殊的 语法,使 JSX 感觉更像 HTML但从根本上来说, `children` 道具与任何其他道具相同. 没有什么特别或神奇的。

> 如果两者兼有呢?
>
> 如果我们通过了怎么办? *both* 儿童道具的形式?
>
> 好吧,让我们试试:
>
> ```html
> import React from 'react';
> import { createRoot } from 'react-dom/client';
>
> const element = (
>   <div children="As an attribute">
>   </div>
> );
>
> const root = createRoot(
>   document.querySelector('#root')
> );
> root.render(element);
> ```
>
> 看来 React 选择优先排序 `children` 在打开/关闭标签之间传递。 这似乎是正确的呼唤我, 因为这是更常规的方式 设置元素的孩子。
>
> 为了了解这里发生的情况,让我们考虑一下汇编的内容 JavaScript 在这种情况下,代码会看起来像:
>
> ```js
> const element = React.createElement(
>   'div',
>   {
>     children: 'As an attribute',
>   },
>   'Between the brackets',
> );
> ```
>
> 那个 `createElement` 函数接收两组孩子,以及 React 决定优先 在一个括号之间。 Discord 用户 西奥找到了 [specific point](https://github.com/facebook/react/blob/main/packages/react/src/jsx/ReactJSXElement.js#L687) 输入 React做决定的源代码。
