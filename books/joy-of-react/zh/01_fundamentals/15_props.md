# Props

目前的 `FriendlyGreeting` 组件虽然能工作，却不够实用。每次渲染 `<FriendlyGreeting />` 都会得到完全相同的内容，无法根据场景调整。

组件可以接收 **prop**。prop 类似函数参数：调用者把数据传给组件，组件再根据这些数据定制输出。

prop 是 React 初学阶段常见的难点，需要一些时间才能形成直觉。

假设我们希望问候语接收姓名：

- 可以通过表达式插槽把内容改为 `Greetings, {name}`，但还需要确定 `name` 从哪里来。
- React 沿用了 HTML 向元素传数据的写法。HTML 元素可以写 `<div id="some-div">`；React 组件同样可以写 `<FriendlyGreeting name="Alex" />`。
- React 渲染时会把所有 prop 收集到一个 `props` 对象中，因此组件可以通过 `{props.name}` 读取姓名。
- React 社区更常使用解构赋值，直接从函数参数中取出 `name`。
- prop 从 JSX 元素“到达”组件函数看起来像魔法，实质上是 React 在处理 `render()` 收到的元素描述时，把其中的数据作为参数交给组件。

下面的例子在函数参数中使用**解构赋值**提取 prop。如果不熟悉这种语法，可以参考 JavaScript 入门模块的[“对象解构”](../12_javascript_primer/06_object_destructuring.md)。

```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';

function FriendlyGreeting({ name }) {
  return (
    <p
      style={{
        fontSize: '1.25rem',
        textAlign: 'center',
        color: 'sienna',
      }}
    >
      Greetings, {name}!
    </p>
  );
}

// This example uses the React 19 API:
const root = createRoot(document.querySelector('#root'));

root.render(
  <div>
    <FriendlyGreeting name="Alex" />
    <FriendlyGreeting name="Anita" />
    <FriendlyGreeting name="Rahul" />
  </div>
);
```

## 默认值

应用可能知道订阅者的地址，却不知道对方希望使用的姓名。这时，问候语就需要一个后备值：

```text
// If I know their name:
Hey Alex!

// If not:
Hey there!
```

一种做法是使用 `||` 运算符：

```jsx
function FriendlyGreeting({ name }) {
  return (
    <p>
      Hey {name || 'there'}!
    </p>
  );
}
```

如果提供了 `name`，就使用姓名；否则回退为 `"there"`。

这能工作，但更合适的方式是在解构 prop 时直接指定默认值：

```jsx
function FriendlyGreeting({ name = 'there' }) {
  return (
    <p>
      Hey {name}
    </p>
  );
}
```

这种写法有几个优点：

- 多个 prop 都有默认值时，可以在同一处查看，而不是散落在组件各处。
- 默认值只定义一次，不必在每次读取 `name` 时重复写后备逻辑。
- `||` 会把所有假值都视为需要后备，包括调用者有意传入的 `0`、空字符串或 `false`。

因此，在参数解构处指定 prop 默认值已经成为常见约定。

再看一个例子。装饰性 `HorizontalRule` 组件默认宽度为 100px，但调用者可以覆盖它：

```jsx
function HorizontalRule({ size = '100px' }) {
  return (
    <div style={{ width: size }}>
      {/* Line-drawing stuff here */}
    </div>
  );
}

<HorizontalRule size="250px" /> // Will be "250px"
<HorizontalRule />              // Will be "100px"
```

> 空值合并运算符
>
> 还可以使用[空值合并运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)设置后备值：
>
> ```jsx
> function FriendlyGreeting({ name }) {
>   return (
>     <p>
>       Hey {name ?? 'there'}!
>     </p>
>   );
> }
> ```
>
> `??` 与 `||` 相似，但只会在值为 `null` 或 `undefined` 时使用后备值，因此不会把 `0` 等合法假值误判为“缺失”。
>
> 对 React prop 而言，参数默认值通常更容易浏览，因为所有后备值都定义在同一处。如果后备逻辑只属于某个具体表达式，再使用 `??`。

> `defaultProps` 属性
>
> 旧版 React 常通过组件的 `defaultProps` 属性设置默认值，因此搜索资料时仍可能看到这种写法。
>
> 对函数组件而言，现代代码推荐直接使用本节展示的参数解构默认值，不再需要 `defaultProps`。
