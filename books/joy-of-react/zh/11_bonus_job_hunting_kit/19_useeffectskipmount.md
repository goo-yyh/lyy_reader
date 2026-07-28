# 使用效果SkipMount

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.11-use-effect-skip-mount

那个 `useEffect` 钩子允许我们听到一个或多个变量的修改,当其中一个变量改变时运行某种副作用.

那个 `useEffect` 钩子也在挂载过程中运行,无论依赖的数组是什么. 在很多情况下,这是不理想的,我们 *don't* 希望在第一次渲染后效果运行 。

在这个挑战中,你会创造一个新的定制钩子, `useEffectSkipMount`它应该像 `React.useEffect`,除非它应该 *only* 当依赖关系发生变化时运行,而不是在初始渲染后运行。

## 困难

这个是 **very hard** 问题。 除非你有宽度 React 经验,你可能无法解决它。

## 规则

- 不得使用任何第三方图书馆.
- 随便你挑什么

## 游戏场

为了帮助你解决这个问题,给了你两个状态的应用程序:

- 计数
  
  ,通过点击按钮递增。
- 名称
  
  ,与受控输入绑定的字符串。

那个 `useEffectSkipMount` 正在使用自定义钩子记录这两个状态变量的任何变化;有两个单独的效应。 你的任务是执行这个钩子 这样它的行为就像 `useEffect`,但不记录挂载时的值。

**Acceptance Criteria:**

- 使用效果SkipMount
  
  应该像
  
  React使用效果
  
  ,但不在挂载时运行。
- 它应该在
  
  严格模式。

> ESLint 警告
>
> 在我自己的尝试中,我最终不得不禁用一个ESLint警告. 我无法想出一个解决方案 否则。
>
> 您可以在麻烦行上方添加以下评论:
>
> ```js
> // eslint-disable-next-line react-hooks/exhaustive-deps
> ```

```html
import React from 'react';

import useEffectSkipMount from './use-effect-skip-mount';

function App() {
  const [count, setCount] = React.useState(1);
  const [name, setName] = React.useState('');

  useEffectSkipMount(() => {
    console.log({ count });
  }, [count]);

  useEffectSkipMount(() => {
    console.log({ name });
  }, [name]);

  return (
    <>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
    </>
  );
}

export default App;
```

> 提示
>
> 我们要我们的习俗 `useEffectSkipMount` 钩子的 API 和 `React.useEffect`。这意味着函数参数应为:
>
> ```js
> function useEffectSkipMount(callback, dependencies) {
>   // ...
> }
> ```
>
> 在内部,此功能应称为 `React.useEffect`不同之处在于,我们只想给提供 `callback` 如果不是第一个渲染,则在挂载时进行函数。

> 提示
>
> 我们要我们的内部 `useEffect` 使用提供的钩子 `dependencies` 阵列,类似的东西:
>
> ```js
> React.useEffect(
>   () => {
>     if (/* is not the first render */) {
>       callback();
>     }
>   },
>   [...dependencies]
> );
> ```
>
> 不幸的是,当我们这样做时,我们得到一个警告:
>
> React 钩子 React. useffect 被传递到一个不是数组文字的依赖列表。 这意味着我们无法静态地核实你是否通过了正确的依赖关系.
>
> 不幸的是,我真的不知道 如何围绕这一点, 除了使警告失效。
>
> 我们可以通过添加以下注释来禁用它:
>
> ```js
> React.useEffect(
>   () => {
>     if (/* is not the first render */) {
>       callback();
>     }
>   },
>   // eslint-disable-next-line react-hooks/exhaustive-deps
>   [...dependencies]
> );
> ```

> 提示
>
> 与 `useEffect`,我们不应该访问一个值 在效果内部,除非我们把它添加到依赖数组。
>
> 这个难题的棘手之处在于 我们有这个 `callback` 参数。 我们并不想把它包含在依赖阵列中,因为函数在每个渲染量上都会重生:
>
> ```js
> useEffectSkipMount(
>   // This function is the “callback” parameter.
>   // It's regenerated on every render!
>   () => {
>     console.log({ count })
>   },
>   [count]
> );
> ```
>
> 但是,如果我们不包括它,我们违反了ESLint规则.
>
> 现在,我们不得不 禁用该规则 因为"不透明"依赖数组, 但这并不给我们 *carte blanche* 无视所有规则! 如果我们从依赖阵列中省略它,这意味着我们可能指的是一种 *older version* 函数。 这会导致一些真正的腺虫。
>
> 为了解决这个问题,我们需要使用先进的技术. 我不确定它是否有正式的名字, 但我会叫它 *ref forwarding*.
>
> 看起来是这样的:
>
> ```js
> function useEffectSkipMount(callback, dependencies) {
>   const callbackRef = React.useRef();
>   callbackRef.current = callback;
>
>   React.useEffect(() => {
>     if (/* is not the first render */) {
>       return;
>     }
>
>     callbackRef.current();
>     // eslint-disable-next-line react-hooks/exhaustive-deps
>   }, dependencies);
> }
> ```
>
> 我们创建了一个新的裁判, 在每一个渲染时, 我们修改它来指向最新的版本 `callback`然后,在效果中,我们叫 `callbackRef.current()`.
>
> 因此,我们不需要添加 `callback` 但是我们也永远不会冒回调值的风险
>
> 在课程中我们不涵盖这种技巧,因为它在更长的时间里是不需要的. 即将到来 `useEffectEvent` 钩子为这个问题提供了一种无心的解决方案. 不幸的是,没有ETA的公开发布。

> 提示
>
> 为了避免在初始挂载上调用回调,我们需要知道组件是否已完成安装. 我们可以用一个裁判来做这个,还有另一个效果:
>
> ```js
> const hasMounted = React.useRef(false);
>
> // A brand-new useEffect hook:
> React.useEffect(() => {
>   hasMounted.current = true;
> }, []);
> ```
>
> 然后,在另一个 `useEffect` 钩子,我们可以检查 `hasMounted` 没错 如果不是真的,我们可以提前保释
>
> 这将在生产上起作用,但是在开发上行不通,用"严格模式". 这是因为在"严格模式"中,效果总是运行两次.
>
> 这里有一个最后的提示:除了两次在严格模式下运行的效果外, *cleanup functions* 还跑两次。

## 我的尝试

> 视频跳过 。

> 尝试代码
>

>
> ```jsx
> import React from 'react';
>
> function useEffectSkipMount(callback, dependencies) {
>   const hasMounted = React.useRef(false);
>
>   const callbackRef = React.useRef();
>   callbackRef.current = callback;
>
>   React.useEffect(() => {
>     if (!hasMounted.current) {
>       return;
>     }
>
>     callbackRef.current();
>     // eslint-disable-next-line react-hooks/exhaustive-deps
>   }, dependencies);
>
>   React.useEffect(() => {
>     hasMounted.current = true;
>
>     return () => {
>       hasMounted.current = false;
>     };
>   }, []);
> }
>
> export default useEffectSkipMount;
> ```

---

嘘! 这是最后的技术面试挑战, 和它是一个doozy。

如果你想要更多的练习,我建议 重新审视一些练习在课程中! 其中大多数实际上运作良好,在访谈方面面临挑战。 你可以得到更多的练习 大声思考, 假装你解决它 为观众。
