# Hooks 的调用规则

Hook 是普通 JavaScript 函数，但调用它会接入 React 为当前组件实例维护的内部数据。`useState` 读取某个状态槽位，`useId` 读取当前实例的稳定标识。React 必须知道这次调用属于哪个组件、对应哪个槽位，因此 Hook 不能在任意位置执行。

如果在普通函数或组件外部调用 Hook，lint 通常会提前报错，运行时也可能显示 “Invalid hook call” 警告。常见原因包括：

1. React 与渲染器（例如 React DOM）的版本不匹配。
2. 代码违反了 Hooks 的调用规则。
3. 应用中加载了多份 React。

## 两条核心规则

1. 只在 React 函数组件或自定义 Hook 中调用 Hook，不要在普通 JavaScript 函数中调用。
2. 始终在组件或自定义 Hook 的顶层、所有提前返回之前调用 Hook；不要放进条件、循环、嵌套函数或事件处理函数。

第二条最容易在看似合理的代码中被破坏。下面的 `TextInput` 接受可选 `id`，没有传入时才调用 `useId`：

```jsx
function TextInput({ id, label, type }) {
  let appliedId = id;

  if (typeof appliedId === 'undefined') {
    appliedId = React.useId();
  }

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        id={appliedId}
        type={type}
      />
    </div>
  );
}
```

问题不在 `useId` 本身，而在它有时调用、有时不调用。如果某次渲染有 `id`，下一次渲染没有，当前组件执行的 Hook 序列就发生了变化。

## 为什么调用顺序必须稳定

假设组件拥有两个状态：

```jsx
function TextInput({ id, label, type }) {
  const [x, setX] = React.useState();
  const [y, setY] = React.useState();
}
```

调用 `useState` 时没有传入状态名称。代码并不是这样写的：

```jsx
const [x, setX] = React.useState({ id: 'x' });
const [y, setY] = React.useState({ id: 'y' });
```

React 通过 Hook 在组件中的**调用顺序**把每次调用与内部槽位关联：第一个 `useState` 对应第一个状态，第二个对应第二个状态。只要每次渲染都按相同顺序调用相同 Hooks，这种对应关系就稳定。

若把 Hook 放进条件，某次渲染可能跳过一个槽位，后面的调用就会整体错位。结果可能是 `y` 读到原本属于 `x` 的状态，或 React 直接报告 Hook 数量与上次不同。因此，普通 Hooks 都应遵守同一规则，而不仅仅是 `useState`。React 的特殊 `use` API 有自己的规则，不要把它的例外推广到 `useState`、`useId` 等常规 Hooks。

## 正确处理可选值

解决方式是无条件生成 ID，再决定使用 prop 还是生成值：

```jsx
function TextInput({ id, label, type }) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        id={appliedId}
        type={type}
      />
    </div>
  );
}
```

无论调用方是否提供 `id`，`useId` 都处于同一调用位置。生成一个最终没有使用的 ID 成本很低，正确且稳定的 Hook 顺序更重要。这里使用空值合并运算符 `??`，只在 `id` 为 `null` 或 `undefined` 时回退，不会误把其他值当成缺失。

完整组件如下：

```jsx
import React from 'react';

function TextInput({ id, label, type }) {
  // Here's the original code, violating the rule:
  //
  //   let appliedId = id;
  //   if (typeof appliedId === 'undefined') {
  //     appliedId = React.useId();
  //   }
  //
  // ...and here's the fixed code:
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        id={appliedId}
        type={type}
      />
    </div>
  );
}

export default TextInput;
```

> 受控输入所需的 props
>
> 上面的示例专注于 ID，因此只展示了 `id`、`label` 与 `type`。如果组件需要由 React 状态驱动，还应接收 `value` 和 `onChange`：
>
> ```jsx
> function TextInput({ id, label, type, value, onChange }) {
>   const generatedId = React.useId();
>   const appliedId = id ?? generatedId;
>
>   return (
>     <div className="text-input">
>       <label htmlFor={appliedId}>
>         {label}
>       </label>
>       <input
>         id={appliedId}
>         type={type}
>         value={value}
>         onChange={onChange}
>       />
>     </div>
>   );
> }
> ```
>
> 后面的[自动转交 props](../05_component_design/05_prop_delegation.md)会介绍如何在这类组件中继续传递标准输入属性。
