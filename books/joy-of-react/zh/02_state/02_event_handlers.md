# 事件处理器

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/02-event-handlers

之前,我们看 坚果和螺栓 工作与状态 React我们需要谈谈 *events*.

由于用户与页面互动,数百个事件被作为回应发射. 浏览器就像一个入侵的私人调查员,跟踪你所做的每一个小事情.

以下演示记录了众多不同的常见事件. **Try interacting with this widget,** 注意随后记录的事件流:

当我们建立动态的网络应用程序时,这些事件变得超级重要. 我们将倾听这些事件, 并利用它们引发状态变化。 当用户点击"X"按钮时,我们解除了提示. 当用户提交表单时,我们会显示加载旋转器.

为了应对一个事件,我们需要倾听它。 JavaScript 提供一种内在方式 做到这一点,与 `addEventListener` 方法 :

```js
const button = document.querySelector('.btn');

function doSomething() {
  // Stuff here
}

button.addEventListener('click', doSomething);
```

在此代码中,我们正在监听针对特定元素的特定事件(点击).`.btn`). 我们有一个处理这个事件的职能, `doSomething`。当用户点击此特定按钮时,将引用我们的处理器功能,允许我们做一些回应。

网络平台也为此提供了另一种途径. 我们可以把处理器嵌进 HTML:

```html
<button onclick="doSomething()">
  Click me!
</button>
```

React 在这个模式上,让我们通过一个事件处理器 JSX:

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

一样 `addEventListener`,此代码将履行同样的职责:当用户点击按钮时, `doSomething` 函数将调用。

**This is the recommended way to handle events in React.** 虽然我们有时不得不使用 `addEventListener` 对于窗口级别事件(模块3涵盖),我们应该尝试使用“在X”道具,如 `onClick` 和 `onChange` 只要可能,就应该这样

有几个很好的理由:

1. 自动清理.
  
  每当我们添加一个活动听众, 我们也应该删除它 当我们完成,与
  
  删除事件聆听器
  
  如果我们忘记这样做,我们将引入一个
  
  记忆泄露?
  
  . React 当我们使用“在X”处理器函数时,自动删除我们的听众。
2. 业绩得到改善。
  
  通过给 React 控制事件听众,它可以优化事物给我们,比如将多个事件听众一起批量,以减少内存消耗.
3. 没有 DOM 互动。
  
  React 喜欢我们留在它的抽象。 我们一般尽量避免与 DOM 直接说 为了使用
  
  添加事件倾听器
  
  我们必须用
  
  查询选择器
  
  .
  
  这是我们应该避免的事。
  
  “快乐的道路” React 涉及让 React 做到这一点 DOM 操纵我们。

> 停留在抽象中
>
> 我想再多谈一下最后一个问题, 因为它得到了一些非常重要的东西。
>
> 背后的核心思想之一 React 这是它做的 DOM 操纵你。 使用时 React, **you shouldn't really be using `querySelector` at all**。我们希望留在里面 React抽象,而不是试图与它竞争来管理 DOM.
>
> 当我开始学习 React 在2015年,我选择的工具是jQuery. 如果你不熟悉,jQuery是一个工具,它使得选择和修改 DOM这是一个 DOM 操作工具。
>
> 我记得,我感到沮丧的是,我的“经过考验的真正”公约突然被认为是不良做法。 React有时,它似乎 *much simpler* 管理 DOM 与j查询,而不是试图 找出如何做到这一点 React.
>
> 老实说,我回到了这种心态。 我试图弯曲 React 变成我熟悉的形状 React 只是没有那么灵活。 有一次我终于学会了做事 *properly*事情变得如此简单易行
>
> 在学习新技术时,自然会尝试将其挤入熟悉的形状. 但我向你保证,你会有一个 **much better time** 学会与水流游泳 而不是试图对抗它。

## 与 HTML

当我们看着 `onChange` 道具,它看起来与“in”非常相似。 HTML“添加事件处理器的方法。 但是,有一些关键的区别。

### 骆驼卡辛

正如我们在最后一个模块中看到的,我们需要写 [“camelCased” attribute names in JSX](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.02-differences-from-HTML#case-sensitive-attributes)当心写作 `onClick`,首字母“C”,而不是 `onclick`一样 `onChange`, `onKeyDown`, `onTransitionEnd`,等编.

好消息是,如果你忘记了, 你会得到一个有用的控制台 警告你知道你的错误:

警告: 无效的事件处理器属性 `onclick`。你是说 `onClick`?

这种常见的错误往往很容易发现. 让我们看看另一个共同的问题, 不幸的是, 很难发现。

### 传递函数引用

与事件处理者合作时 React我们需要通过一个 *reference* 到函数。 我们不调用功能,像我们在 HTML:

```jsx
// ✅ We want to do this:
<button onClick={doSomething} />

// 🚫 Not this:
<button onClick={doSomething()} />
```

当我们加入括号时,我们立即引用函数,即刻 React 提出申请。 我们不想这样做,我们想给 React (单位:千美元) *reference* 到函数,以便 React 可以在以后用户点击按钮时调用此功能.

以防万一 JSX 正在得到阻碍,这里的代码 写在编译 JavaScript:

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
