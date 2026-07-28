# `children` Prop

假设要构建一个自定义按钮组件。它的行为与普通 HTML 按钮相同，但使用红色背景和白色文字。

一种写法是：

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

调用时把按钮内容放在 `contents` prop 中：

```jsx
root.render(
  <RedButton contents="Don't click me" />
);
```

这能正常工作，却与普通 HTML 按钮的写法差异很大。HTML 通常把内容放在开始标签与结束标签之间：

```html
<button>
  Don't click me
</button>
```

React 提供了一项语法糖，让自定义组件也可以采用相同形式：

```jsx
root.render(
  <RedButton>
    Don't click me
  </RedButton>
);
```

组件通过 `children` prop 读取标签之间的内容：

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

当调用者在组件的开始标签与结束标签之间传入内容时，React 会自动把它作为 `children` prop 交给组件。

查看生成的 React 元素可以观察到这一点：

```jsx
import React from 'react';

const element = (
  <div>
    Hello World
  </div>
);

console.log(element);
```

在 prop 命名中，`children` 确实有约定好的特殊含义。

**但它在数据层面并没有特殊类型。** 很多初学者以为 `children` 与其他 prop 完全不同，实际上 React 仍然只是把它放在 props 对象中。

也可以像普通 prop 一样显式传递 `children`。这种写法不够自然，但结果相同：

```jsx
// This element:
<div children="Hello world!" />

// …is equivalent to this one:
<div>
  Hello world!
</div>
```

因此，标签间语法只是为了让 JSX 更接近 HTML；从组件接收数据的角度看，`children` 与其他 prop 一样。

> 两种形式同时出现会怎样？
>
> 如果既写 `children` 属性，又在标签之间提供内容：
>
> ```jsx
> import React from 'react';
> import { createRoot } from 'react-dom/client';
>
> const element = (
>   <div children="As an attribute">
>     Between the brackets
>   </div>
> );
>
> const root = createRoot(
>   document.querySelector('#root')
> );
> root.render(element);
> ```
>
> React 会优先使用开始标签与结束标签之间的内容，因为这是更常见的 children 写法。
>
> 编译后的 JavaScript 能更清楚地展示两份数据是如何传入的：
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
> `createElement` 同时收到属性对象中的 `children` 与第三个参数中的 children，React 最终选择标签间的内容。可以在 [React 源码的对应位置](https://github.com/facebook/react/blob/main/packages/react/src/jsx/ReactJSXElement.js#L687)查看这一行为。
