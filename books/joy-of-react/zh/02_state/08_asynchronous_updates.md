# 同步更新

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/03.03-async-updates

好了,该用第一支国脚枪了吗?

考虑以下代码. 当用户在开发者控制台中看到什么值 **clicks the button for the first time?**

> 练习内容跳过 。

很奇怪,对吧?

当我们创建我们的状态变量, 我们初始化它到 `0`。然后,当我们点击按钮时,我们增加它 1 到 `1`所以它不应该日志 `1`,而不是 `0`?

这里的捕捉: **state setters aren't immediate.**

当我们打电话 `setCount`,我们告诉 React 我们想要求改变状态变量 React 不立即丢弃一切;它等待当前操作完成(处理点击),然后更新值并触发重报.

现在,重要的是要知道 **updating a state variable is asynchronous.** 它会影响国家 *for the next render*. 这是一个计划更新。

下面是怎样修补代码,这样我们就可以立刻访问更新值:

```jsx
function App() {
  const [count, setCount] = React.useState(0);

  return (
    <>
      <p>
        You've clicked {count} times.
      </p>
      <button
        onClick={() => {
          const nextCount = count + 1;
          setCount(nextCount);

          console.log(nextCount)
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

而不是直接将这个表达式传递到建州功能中, `setCount(count + 1)`我们把它储存在一个变量中来“保存”它。 然后我们就可以用这个变量了 `console.log` 声明,或本协议的其他任何地方 `onClick` 管理者。

我喜欢使用前缀“next”,比如 `nextCount` 或 `nextUser`因为它传达了我们在谈论 *future* 状态值, 是什么 *will* 将在下一个渲染。 归根结底,这是我个人的喜好 随你怎么说都可以

## 为什么会这样?

鉴于这是 *such* 一个常见的绊脚石,值得问它为什么是这样设置的. 如果 React 立即更新状态变量吗 ?

师便打.

视频摘要

在这段视频中,我们探索 React 用于多个状态变量的工作。

这是代码:

```jsx
import React from 'react';

function App() {
  const [user, setUser] = React.useState({ name: 'Alyssa' });
  const [status, setStatus] = React.useState('ready');
  const [confirmationMessage, setConfirmationMessage] = React.useState();

  if (!user) {
    return <p>{confirmationMessage}</p>;
  }

  return (
    <button
      onClick={() => {
        setUser(null);
        setStatus('initial');
        setConfirmationMessage("You have been logged out.");
      }}
    >
      Log Out
    </button>
  );
}

export default App;
```

当用户点击大“ Log Out” 按钮时, 会发生什么 :

1. 那个
  
  set 用户
  
  函数称为。 React 给自己一个比喻
  
  贾?
  
  罚单。
  
  用户
  
  将改为
  
  无效
  
  .
2. 然后,在下一个线上,
  
  状态
  
  被称为。 React
  
  编辑
  
  吉拉的罚单, 指出在下一次的渲染,
  
  两个
  
  状态变量必须改变。
3. 终于
  
  设置确认
  
  被称为。 React 再次编辑票. 它现在知道所有3个状态变量的新值.

一旦这样 `onClick` 处理者结束, React 发挥我们学到的一切 [“Core React Loop” lesson](https://courses.joshwcomeau.com/joy-of-react/02-state/03.01-core-react-loop)它援引 `App` 函数, `user` 初始化为 `null`,然后返回段落。 React 删除 `<button>` DOM 节点,生成新 `<p>` DOM 节点,重排完成.

**Now, let's imagine if state updates were synchronous.**

当用户点击按钮时,将调用点击处理器, `setUser(null)` 会跑。 React 将 *immediately* 重新投降, 执行我们谈论的所有步骤。 它呼唤 `App` 函数,获取结果,销毁按钮,创建段落。

在那之后,它恢复了自己在 `onClick` 管理者。 然后,立即, 又一次的再次投降被触发 `status` 变量。 然后,毕竟, 第三次再次投降 `confirmationMessage`.

我们不得不做出3x的工作 需要3x的时间 所以,这将是一个业绩责任。 但也会导致UI不一致/破裂!

举例来说,如果我们在第一次投降后重新投降 `setUser` 打电话 `user` 这将是 `null`不过 `confirmationMessage` 因为我们还没有到那里! 因此,我们最终会 与以下 JSX:

```jsx
<p>{undefined}</p>
```

因为状态更新是同步的,所以可以 *batched*. React 计划更新,待当前工作完成后立即进行(实际上,这通常在一毫秒或两秒之内,因此感觉完全瞬间)。

所以,虽然它确实引起很多混乱, 特别是对于初学者来说,我认为 React 团队做出了正确的决定。

> 视频跳过 。

这是录像里的沙盒:

```html
import React from 'react';

function App() {
  const [user, setUser] = React.useState({ name: 'Alyssa' });
  const [status, setStatus] = React.useState('ready');
  const [confirmationMessage, setConfirmationMessage] = React.useState();

  if (!user) {
    return <p>{confirmationMessage}</p>;
  }

  return (
    <button
      onClick={() => {
        setUser(null);
        setStatus('initial');
        setConfirmationMessage("You have been logged out.");
      }}
    >
      Log Out
    </button>
  );
}

export default App;
```
