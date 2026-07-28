# 修改 State 引发的 Bug

先看一个精简版渐变生成器：

![从黄色渐变到红色的预览图，下方有两个颜色输入控件](../../images/02_state_18_01_screenshot_of_a_gradient_that_fades_from_yellow_to_red_underneath_there_are_colo.png)

遗憾的是，初始代码不能正常工作。我们可以更改颜色，但渐变预览不会更新。

代码如下：

```jsx
function App() {
  const [colors, setColors] = React.useState([
    '#FFD500',
    '#FF0040',
  ]);

  const colorStops = colors.join(', ');
  const backgroundImage = `linear-gradient(${colorStops})`;

  return (
    <>
      <div
        className="gradient-preview"
        style={{
          backgroundImage,
        }}
      />

      <form>
        {colors.map((color, index) => {
          const colorId = `color-${index}`;

          return (
            <div key={colorId} className="color-row">
              <label htmlFor={colorId}>
                Color {index + 1}:
              </label>
              <input
                id={colorId}
                type="color"
                value={color}
                onChange={event => {
                  colors[index] = event.target.value;

                  setColors(colors);
                }}
              />
            </div>
          );
        })}
      </form>
    </>
  );
}
```

问题在于，我们直接**修改了** `colors` 数组。

赋值会让变量指向某个值，而修改会就地改变已有的对象或数组。React state 必须更新为一个新值，React 才能检测到变化。[Assignment vs. Mutation 参考课程](../12_javascript_primer/14_assignment_vs_mutation.md)对两者的区别有更深入的讲解。

解决办法是修改 `onChange` 函数，确保每次都创建一个新数组：

```jsx
<input
  id={colorId}
  type="color"
  value={color}
  onChange={event => {
    const nextColors = [...colors];
    nextColors[index] = event.target.value;

    setColors(nextColors);
  }}
/>
```

## 完整解答

> ```jsx
> import React from 'react';
>
> function App() {
>   const [colors, setColors] = React.useState([
>     '#FFD500',
>     '#FF0040',
>   ]);
>
>   const colorStops = colors.join(', ');
>   const backgroundImage = `linear-gradient(${colorStops})`;
>
>   return (
>     <>
>       <div
>         className="gradient-preview"
>         style={{
>           backgroundImage,
>         }}
>       />
>
>       <form>
>         {colors.map((color, index) => {
>           const colorId = `color-${index}`;
>
>           return (
>             <div key={colorId} className="color-row">
>               <label htmlFor={colorId}>
>                 Color {index + 1}:
>               </label>
>               <input
>                 id={colorId}
>                 type="color"
>                 value={color}
>                 onChange={event => {
>                   const nextColors = [...colors];
>                   nextColors[index] = event.target.value;
>
>                   setColors(nextColors);
>                 }}
>               />
>             </div>
>           );
>         })}
>       </form>
>     </>
>   );
> }
>
> export default App;
> ```

> 容易混淆的概念
>
> 本节涉及修改与对象引用等进阶主题。关键在于区分：为变量赋予新值，与就地修改已有对象，是两种不同的操作。
>
> 如需另一种可视化解释，可以阅读 Dave Ceddia 的 [A Visual Guide to References in JavaScript](https://daveceddia.com/javascript-references/)。
>
> 后面还会介绍 [Immer](https://www.npmjs.com/package/immer)。它提供基于草稿的 API，让我们可以编写看似会修改数据的代码，同时仍然生成不可变更新。

## 永远不要修改 React state，即使代码看似有效

上面的解答按以下顺序操作：

1. 创建一个新数组。
2. 修改这个新数组。
3. 把新数组写入 state。

你可能会想，能否交换前两步？先修改原数组，再复制它，例如：

```jsx
<input
  onChange={event => {
    // Mutate the array:
    colors[index] = event.target.value;

    // Create a new copy, and set it into state:
    setColors([...colors]);
  }}
/>
```

这种写法似乎更简单：先完成所有修改，再在调用 `setColors` 之前复制数组，确保最终传入的是一个新值。在前面的示例中实际尝试时，它甚至看起来能够工作。

**问题在于：** 这种写法仍然修改了 React state 中保存的值。React 完全不期望我们这样做，而且没有任何防护机制会在发生这种操作时发出警告。

偶尔这样做一次或许没有立即暴露问题，但如果形成习惯，很可能遇到怪异的界面故障。例如，页面上的某个区域没有按预期更新；又或者 DOM 结构发生错乱，某个元素突然出现在完全不同的 DOM 容器中。

**这类 Bug 很难诊断和修复。** 坚持不修改 React state，可以避免大量麻烦。

## 这样做不会很低效吗？

有些学习者会问：每次变化都创建全新数组，效率是不是很低？直接修改已有数组难道不会更快吗？

对于 React state，我们没有其他选择：state 变化时，必须生成一个新数组。

**好在这并不会造成实际问题。** 克隆数组是一个非常快的操作。

作者使用下面的代码测量它所需的时间：

```jsx
<input
  id={colorId}
  type="color"
  value={color}
  onChange={event => {
    console.time('perf-check')

    const nextColors = [...colors];
    nextColors[index] = event.target.value;

    console.timeEnd('perf-check')

    setColors(nextColors);
  }}
/>
```

`console.time` 是浏览器内置的计时工具，用来测量从 `console.time` 到 `console.timeEnd` 之间经过的时间。传入的 `'perf-check'` 是这个计时器的名称，因此可以同时运行多个计时器。

在作者的 MacBook Pro 上，这段操作大约需要 0.02 毫秒，也就是约五万分之一秒。

再把工作量放大一千倍：

```jsx
<input
  id={colorId}
  type="color"
  value={color}
  onChange={event => {
    console.time('perf-check')

    let nextColors;
    for (let i = 0; i < 1000; i++) {
      nextColors = [...colors];
      nextColors[index] = event.target.value;
    }

    console.timeEnd('perf-check')

    setColors(nextColors);
  }}
/>
```

这组操作只需要大约 0.2 到 0.3 毫秒，并没有慢一千倍，推测是因为浏览器可以优化这类工作。

当然，昂贵的 Apple 笔记本比普通电脑强大得多。作者又在一台 Acer NX TravelMate 上进行了相同测试。这台搭载 Intel Celeron 的低端设备在新机购入时不足 150 美元，完成上述操作大约需要 2 毫秒。

作为参照，人类平均一次眨眼约为 100 毫秒。耗时低于 100 毫秒的操作通常会被感知为瞬间完成。因此，即使执行了实际所需工作量的一千倍，距离可感知的延迟仍然很远。

当然，性能也取决于数组大小。如果数组包含一百万项，情况可能不同。不过，前端通常不会处理如此庞大的数据集：通过网络传输这些数据会花费很长时间，低端设备也未必有足够内存容纳它。遍历速度很少是前端性能的限制因素。

面对性能问题时，最好用测试验证直觉。如果不确定某段代码是否缓慢，**就快速测量一下，亲自查看结果。**

大量类似测试说明，即使在低端设备上，现代 JavaScript 引擎也非常快。前端性能还有许多比数组复制更值得关注的问题，课程后面会继续讨论。
