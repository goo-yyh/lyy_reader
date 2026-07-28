# 事件处理函数

在学习 React 状态的具体用法之前，需要先理解**事件**。

用户与页面交互时，浏览器会触发大量事件，例如点击、输入、按键、聚焦和提交。

这些事件是动态 Web 应用的基础。应用通过监听事件来触发状态变化：用户点击“X”按钮时关闭提示，提交表单时显示加载状态。

要响应事件，首先要监听它。原生 JavaScript 提供了 `addEventListener`：

```js
const button = document.querySelector('.btn');

function doSomething() {
  // Stuff here
}

button.addEventListener('click', doSomething);
```

这段代码监听 `.btn` 元素上的点击事件，并把 `doSomething` 作为处理函数。用户点击该按钮时，浏览器会调用这个函数。

Web 平台还允许直接把处理逻辑写进 HTML：

```html
<button onclick="doSomething()">
  Click me!
</button>
```

React 沿用了这种“在元素上声明处理函数”的形式，但在 JSX 中传入的是 JavaScript 函数：

```jsx
function App() {
  function doSomething() {
    // Stuff here
  }

  return (
    <button onClick={doSomething}>
      Click me!
    </button>
  );
}
```

它与前面的原生监听器承担相同职责：用户点击按钮时，React 调用 `doSomething`。

**这是 React 中处理元素事件的推荐方式。** 窗口级事件有时仍需要 `addEventListener`，但元素自身的点击、输入等事件应优先使用 `onClick`、`onChange` 这类 prop。

主要原因包括：

1. **自动清理。** 手工添加监听器后，还应在不再需要时调用 `removeEventListener`；遗漏清理可能造成内存泄漏。通过 React 事件 prop 声明监听器时，React 会负责对应生命周期。
2. **性能优化。** React 可以统一管理事件，并通过事件委托等机制减少监听器数量和内存开销。
3. **避免直接操作 DOM。** 使用 `addEventListener` 往往需要先用 `querySelector` 获取元素。React 更推荐由框架负责 DOM 操作，让应用代码停留在声明式抽象中。

> 保持在 React 的抽象层内
>
> React 的核心思想之一，是替应用完成 DOM 操作。使用 React 时，业务代码通常不需要通过 `querySelector` 主动查找并修改元素。
>
> 如果同时让 React 与 jQuery 等工具管理同一片 DOM，两套机制可能互相覆盖或失去同步。即使某次直接修改看起来更简单，长期也会让界面状态更难推理。
>
> 学习新技术时，人们自然会把它套进熟悉的模式。但 React 的声明式模型只有在让它完整管理界面时才最有效：描述目标 UI，而不是亲自编排每一步 DOM 修改。

## 与 HTML 事件属性的区别

JSX 的 `onChange` 很像 HTML 中的事件属性，但仍有几项关键差异。

### 使用驼峰命名

JSX 事件 prop 使用驼峰命名。应写 `onClick`，其中 `C` 大写，而不是 `onclick`；`onChange`、`onKeyDown`、`onTransitionEnd` 也遵循同一规则。

写错时，控制台会给出类似提示：

`Warning: Invalid event handler property \`onclick\`. Did you mean \`onClick\`?`

### 传递函数引用

React 事件处理函数需要接收**函数引用**，不能像 HTML 字符串属性那样立即调用函数：

```jsx
// ✅ We want to do this:
<button onClick={doSomething} />

// 🚫 Not this:
<button onClick={doSomething()} />
```

加上圆括号会在 React 渲染应用、创建元素时立即调用函数。正确做法是把函数本身交给 React，让 React 在用户点击时再调用。

如果 JSX 让这一区别不够直观，可以看编译后的 JavaScript：

```js
// ✅ Correct.
// Will be called when the user clicks the button.
React.createElement(
  'button',
  {
    onClick: doSomething,
  }
);

// 🚫 Incorrect
// Will be called immediately, when the element is created.
React.createElement(
  'button',
  {
    onClick: doSomething(),
  }
);
```
