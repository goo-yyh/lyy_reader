# 指定参数

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/02.01-args

这里有个难题吗? 给您:如果我们想说明 *arguments* 用于此函数?

例如,让我们假设 我们的功能叫做 `setTheme`,并使用它来改变用户的颜色主题,从光模式到暗模式.

为了成功,我们需要提供我们切换的主题名称,像这样:

```js
// Switch to light mode:
setTheme('light');

// Switch to dark mode:
setTheme('dark');
```

我们该怎么做呢?

如果我们通过 `setTheme` 作为 *reference* 改为: `onClick`我们不能提供论据:

```jsx
// 🚫 Invalid: calls the function without 'dark'
<button onClick={setTheme}>
  Toggle theme
</button>
```

为了具体说明这个论点,我们需要用括号来包装它,但之后它立刻被调用:

```jsx
// 🚫 Invalid: calls the function right away
<button onClick={setTheme('dark')}>
  Toggle theme
</button>
```

我们可以用一个 **wrapper function:**

```jsx
// ✅ Valid:
<button onClick={() => setTheme('dark')}>
  Toggle theme
</button>
```

我们正在创建一个全新的匿名箭头功能, `() => setTheme('dark')`,并传递给 React。当用户点击按钮时,函数会运行,代码 *inside* 函数已执行( E)`setTheme('dark')`).

如果你对箭头功能不满意 请检查一下 [“Arrow Functions” primer lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/04-arrow-functions).

如果它仍然令人困惑,就不必担心:这个模式是 *very* 常见于 React而在这个课程中,你将有充分的机会 熟悉和适应它!

> 表现不好?
>
> 你可能听说过 创建匿名功能 这样对表演不好
>
> 还有 *a lot* 我感到很沮丧,因为这让开发商担心他们 *really* 不用担心
>
> 快速总结一下:
>
> - 创建匿名函数与命名函数之间没有可衡量的性能差异. 箭头对传统函数的相同之处.
> - 创建新功能的成本极低. 即使低端设备也能创建
>
>   数十万
>
>   在人眨眼期间的功能。
> - React 有一个内在的事件 授权系统 执行一堆优化我们。
>
> 现在,这里 *is* a 与下列职能有关的关切的内核: React不过 React 给我们一个管理它们的工具。 这叫做 `useCallback`,我们会在模块3中得知。

> . 宾德呢?
>
> 我们可以用另一种方法解决这个问题: `bind` 方法 :
>

>
> ```jsx
> // ✅ Valid:
> <button onClick={setTheme.bind(null, 'dark')}>
>   Toggle theme
> </button>
> ```
>
> 虽然这种方法很有效,但是在 React 社区,没有明显的优势。 我建议使用匿名包装功能。 *
