# 单一真相来源

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/05-single-source-of-truth

[Earlier in this course](https://courses.joshwcomeau.com/joy-of-react/02-state/04.01-data-binding#controlled-vs-uncontrolled-inputs)当我们谈论与表格合作时,我们看到了表格输入可以如何是 *controlled* 或 *uncontrolled*.

受控输入与一块 React 状态 :

```jsx
function App() {
  const [name, setName] = React.useState('');

  return (
    <>
      <label htmlFor="name-input">
        Name:
      </label>
      <input
        id="name-input"
        value={name}
        onChange={(event) => {
          setName(event);
        }}
      />
    </>
  );
}
```

相比之下, *uncontrolled* 输入可以自由做自己的事。 我们也许可以说明 *initial* 值,但我们不会用 React 状态 :

```jsx
function App() {
  return (
    <>
      <label htmlFor="name-input">
        Name:
      </label>
      <input
        id="name-input"
        defaultValue="Enzo Matrix"
      />
    </>
  );
}
```

当我们考虑这个问题时,我们在这里真正要做的就是为这个输入设定“真理的来源”:

- 控制的投入使用
  
  React 状态
  
  作为真理的来源。
- 非控制输入使用
  
  内部 DOM 状态
  
  作为真理的来源。

我不是浏览器工程师,所以我不知道 *exactly* 如何运作,但形成控制像 `<input>` 必须有某种内部状态,由浏览器管理,以跟踪用户输入的内容.

**A few years ago, my mind was blown by a realization:** 我们可以把同样的控制/非控制思想应用到 *components* 我们创造了它。

让我们考虑一下 `Counter` 我们刚才看到的组件:

```jsx
function Counter() {
  const [count, setCount] = React.useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}
```

然后我们把这个部件 没有任何道具,像这样:

```jsx
function App() {
  return (
    <Counter />
  );
}
```

从 *consumer* ,这个元素是完全自成一体的。 它有自己的内部状态, 我不能访问它。 **It's like an uncontrolled input!**

现在,假设我们重写这个代码:

```jsx
function App() {
  const [count, setCount] = React.useState(0);

  return (
    <Counter
      count={count}
      onIncrement={() => setCount(count + 1)}
    />
  );
}

function Counter({ count, onIncrement }) {
  return (
    <button onClick={onIncrement}>
      {count}
    </button>
  );
}
```

在这个新版本中, `Counter` 由消费者控制。 那个 *consumer* 拥有国家,我们实际上 数据绑定 `Counter` 元素到状态变量。 像一个可控的文本输入!

现在不是了 *exactly* 同样,因为无论哪种方式, 我们正在使用一个 React 状态变量作为真理的来源,而不是 DOM但从消费者的角度来看 假装 `Counter` 是个黑匣子,很相似!

**Which approach is better?** 那要看情况 如果消费者需要访问/改变状态,一个受控制的组件就有可能这样做. 否则,使用不受控制的组件更方便.

**The most important thing is that there should always be a single source of truth.** 当我们开始把一个部件 都当作控制器时 我们就会遇到麻烦 *and* 无控制。

花几分钟考虑这个安排。 你能明白这是怎么回事吗?

我们讨论一下:

视频摘要

这和我们看到的一样热度 [earlier](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/03.01-deriving-exercises),有两个不同之处:

1. 我们已经移除了摄氏/华氏的切换(这与我们今天所说的无关).
2. 我们增加了一个“重置温度”控制器。
  
  旋转
  
  组件

此代码结构不全. 让我们谈谈问题所在,以及如何解决这些问题。

而且,让我们假设 我们已经有一个工作, 自足 `Thermostat` 当产品/设计小组告诉我们我们需要增加一个 *external* 按钮可以重置到预定义的初始值,25°。

最简单的可能是移动 `<button>` 输入 `Thermostat` 但让我们假设我们不能做到这一点。 那个 `<button>` 应该是代表某种 *external* control;在真实的app中,它可能位于页面中完全独立的部分(如页眉,设置模式,.

**The problem is that we have two sources of truth for the temperature.** 我们有 `value` 状态变量在 `App`,则 `temperature` 状态变量在 `Thermostat`。它们都跟踪同样的“东西”,即目前的温度。

为了保持一切运转,我们需要确保这两个变量保持同步:

- 我们需要给孩子一个效果
  
  旋转
  
  同步组件
  
  温度
  
  改为:
  
  价值
  
  当它改变时(单击“重置温度”按钮时)
- 当我们增/减时
  
  温度
  
  ,我们把新值上移,这样
  
  价值
  
  还更新

这使我们的代码更加复杂 也使它更容易被窃听!

如果我们评论 `onChange` 电话 :

```js
function incrementTemperature() {
  const nextTemperature = temperature + 1;
  setTemperature(nextTemperature);

  // onChange(nextTemperature);
}
```

这以非常特殊的方式打破了应用程序:现在,“重置温度”按钮行不通!

(请查看该视频,请在 *why* 评论 `onChange` 打破“重置温度”按钮,以视频格式解释比较容易。 )

React 并不期望我们像这样“同步”多个状态变量。 当我们尝试这样做的时候,我们遇到了很多问题。

**Alright, so what's the solution?** 我们需要删除一个状态变量,要么 `value` 或 `temperature`因为我们需要知道温度 `App`,对于“重置温度”按钮,我们将保留 `value`.

这是如何影响 `Thermostat` 组件 :

```diff
function Thermostat({ value, onChange }) {
- const [temperature, setTemperature] = React.useState(value);

- // Sync the `temperature` state variable
- // with the `value` prop:
- React.useEffect(() => {
-   setTemperature(value);
- }, [value])

  function incrementTemperature() {
+   const nextTemperature = value + 1;
-   const nextTemperature = temperature + 1;
-   setTemperature(nextTemperature);

    onChange(nextTemperature);
  }

  function decrementTemperature() {
+   const nextTemperature = value - 1;
-   const nextTemperature = temperature - 1;
-   setTemperature(nextTemperature);

    onChange(nextTemperature);
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.logo}>
        Sugarfine
      </div>
      <div className={styles.digitalScreen}>
+       {value}°
-       {temperature}°
      </div>
      <div className={styles.controls}>
        <div className={styles.tempAdjustButtons}>
          <button
            className={styles.iconButton}
            onClick={decrementTemperature}
          >
            <ChevronDown size={32} />
            <VisuallyHidden>
              Decrease temperature
            </VisuallyHidden>
          </button>
          <button
            className={styles.iconButton}
            onClick={incrementTemperature}
          >
            <ChevronUp size={32} />
            <VisuallyHidden>
              Increase temperature
            </VisuallyHidden>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Thermostat;
```

少了很多密码!

基本上,这里的决定是: `Temperature` 应该是一个 *controlled* 或 *uncontrolled* 组件。 被控制的组件从母体获得其真实的来源,而不受控制的组件管理自己的内部状态.

我们所写的组件应该总是被控制或不受控制,我们应该根据它们是否完全自成一体来决定.

> 视频跳过 。

这是录像的最后密码:

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
> import {
>   ChevronUp,
>   ChevronDown,
> } from 'react-feather';
>
> import VisuallyHidden from './VisuallyHidden';
> import styles from './Thermostat.module.css';
>
> function Thermostat({ value, onChange }) {
>   function incrementTemperature() {
>     const nextTemperature = value + 1;
>
>     onChange(nextTemperature);
>   }
>   function decrementTemperature() {
>     const nextTemperature = value - 1;
>
>     onChange(nextTemperature);
>   }
>
>   return (
>     <div className={styles.wrapper}>
>       <div className={styles.logo}>Sugarfine</div>
>       <div className={styles.digitalScreen}>
>         {value}°
>       </div>
>       <div className={styles.controls}>
>         <div className={styles.tempAdjustButtons}>
>           <button
>             className={styles.iconButton}
>             onClick={decrementTemperature}
>           >
>             <ChevronDown size={32} />
>             <VisuallyHidden>
>               Decrease temperature
>             </VisuallyHidden>
>           </button>
>           <button
>             className={styles.iconButton}
>             onClick={incrementTemperature}
>           >
>             <ChevronUp size={32} />
>             <VisuallyHidden>
>               Increase temperature
>             </VisuallyHidden>
>           </button>
>         </div>
>       </div>
>     </div>
>   );
> }
>
> export default Thermostat;
> ```
