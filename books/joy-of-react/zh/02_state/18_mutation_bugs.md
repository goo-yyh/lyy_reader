# 变异臭虫

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/06.01-mutation-bugs

视频摘要

在这部影片中,我们破解了我“渐渐生成器”工具的最小复制:

![Screenshot of a gradient that fades from yellow to red. Underneath, there are color inputs for the two colors.](../../images/02_state_18_01_screenshot_of_a_gradient_that_fades_from_yellow_to_red_underneath_there_are_colo.png)

不幸的是,我们开始的代码并不有效。 我们可以改变颜色,

以下是代码:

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

问题是我们 *mutating* 联合国 `colors` 数组。

视频跳到一个终端, 我在那里工作 通过区别 *assignment* 和 *mutation*很难在影片中总结解释, JavaScript 初级课程, [Assignment Vs. Mutation 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/11-assignment-vs-mutation).

解决这个问题的方法是更新我们 `onChange` 函数,让我们总是生成一个新的数组:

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

> 视频跳过 。

**References:**

- “反应/扩散” JavaScript 初级课程
  
  👀
- “分配Vs. Mutation” JavaScript 初级课程
  
  👀

**Initial code from video:**

> 解决方案代码
>

>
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

> 狡猾的生意
>
> 在这个视频中,我们涵盖了一些相当棘手的高级话题 围绕突变和对象参考。 如果你之前没有接触过这些想法,这段视频可能相当压倒性!
>
> 如果你觉得迷路, [A Visual Guide to References in JavaScript](https://daveceddia.com/javascript-references/)这是对这些想法的一次精彩探索,希望能够帮助澄清很多事情!
>
> 如果你仍然感到困惑, 请不要太担心。 以后我们再学习这个工具 [Immer](https://www.npmjs.com/package/immer)。当我们使用 Immer 时,我们并不真的需要担心这些东西,因为 Immer 使得无法不慎使物体和阵列发生突变.

## 永不变异 React 状态(即使似乎有效)

在上述解决办法中,行动顺序如下:

1. 创建新阵列
2. 修改新阵列
3. 将新阵列设置为状态

你可能会想: 翻翻前两步的顺序可以吗? 如果我们修改阵列,然后复制它呢? 像这样:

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

似乎有点简单,对不对? 随意修改,然后在呼叫前复制数组 `setColors`因此我们提供了新的价值。 如果你在沙盒里试一下 效果怎么样?

**Here's the problem:** 通过这种方式,我们正在改变 所持有的价值观 React 状态。 React *really* 并且没有警戒栏杆来警告我们

你可能会跑掉一次,但如果你习惯了它, 你可能会遇到怪异的/模糊的行为。 也许一个随机的部分 页面不会更新 当它应该。 也许 DOM 结构会被洗涤 传送一个元素 这样它就会处于完全不同的状态 DOM 集装箱。

**These bugs are really hard to diagnose and fix.** 如果你尽力避免变异,你会省下很多麻烦的 React 状态。

## 但这不是效率低下吗?

有些学生问道:每个变化都创造全新的阵列,是不是效率低下? 改变现有的阵列不是更好吗?

当涉及到 React 州,没有选择;我们 *need* 当状态发生变化时,将生成新的数组。

**Fortunately, though, this isn't an issue.** 克隆数组是 *incredibly* 快行动

我决定要花时间 看到底要花多长时间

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

`console.time` 是一个用于浏览器的工具,它使我们能够测量在初始时间隔的时间。 `console.time` 电话和 `console.timeEnd` 打电话 我们通过的价值(`'perf-check'`)是我们为这个特定的计时器提供的名称(这允许我们同时运行多个计时器).

**And what are the results?** 当我在Macbook Pro上测试这个代码时,大约需要0.02毫秒(1/5万秒).

令其更恶. 如果我们做同样的工作呢? *a thousand times*?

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

这项工作耗时在0.2米到0.3米之间. 因为浏览器有优化这类工作的方法。

**Hang on, though:** 我昂贵的苹果电脑 要比典型的电脑强得多 如何在低端硬件上表现?

我重复了我的Acer NX TravelMate笔记本电脑 一台英特尔Celeron设备的测试 几年前我购买新设备时 花费不到150美元 在这个机器上,这个工作大约需要2毫秒.

将这些数字放在角度上,人类平均眨眼持续~100毫秒. 如果用不到100毫秒 我们一般认为是瞬间 因此,即使我们做了1000x的工作, 比实际需要的还要多, 我们仍远未达到可察觉的时间。

公平而言,这取决于阵列的大小。 如果我们在阵列中有一百万件物品, 那可能是一个不同的故事。 但我们一般不会在前端使用庞大的数据集, 因为通过网络传输大量数据需要太长的时间, 低端设备没有内存来保存全部数据。 迭代速度很少是前端的限制因素.

用这些东西测试我们的直觉是个好主意。 如果你发现自己在想 密码是不是很慢 **give it a quick test and see for yourself!**

我做了很多这样的测试, 我真的很欣赏 如何燃烧的快速的现代 JS 引擎是,甚至在低端设备。 关于前端的表演,我们还有比这些更重要的事情要担心. 我们以后再谈表演
