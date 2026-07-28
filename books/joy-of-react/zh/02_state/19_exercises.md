# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/06.02-state-exercises

## 渐变发生器

我们继续研究梯度生成工具! 与其将用户限制在2种颜色,不如让他们加5种颜色.

**Acceptance Criteria:**

- 颜色输入应起作用;选择新的颜色应相应更新梯度。
- 点击“ 添加颜色” 应该在数组末尾添加新的颜色 。
- 点击“ 移除颜色” 应该删除阵列中的最后颜色 。
- 当添加新颜色时,它们应默认为
  
  {\fn方正黑体简体\fs18\b1\bord1\shad1\3cH2F2F2F}FF1000: 00:
  
  (赤红).
- 应总有二五色. 无余无余.

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
> function App() {
>   const [colors, setColors] = React.useState([
>     '#FFD500',
>     '#FF0040',
>   ]);
>
>   const colorStops = colors.join(', ');
>   const backgroundImage =
>     `linear-gradient(${colorStops})`;
>
>   function addColor() {
>     if (colors.length >= 5) {
>       window.alert('There is a maximum of 5 colors')
>       return;
>     }
>
>     const nextColors = [...colors];
>     nextColors.push('#FF0000');
>     setColors(nextColors);
>   }
>
>   function removeColor() {
>     if (colors.length <= 2) {
>       window.alert('There is a minimum of 2 colors')
>       return;
>     }
>
>     const nextColors = [...colors];
>     nextColors.pop();
>     setColors(nextColors);
>   }
>
>   return (
>     <div className="wrapper">
>       <div className="actions">
>         <button onClick={removeColor}>
>           Remove color
>         </button>
>         <button onClick={addColor}>
>           Add color
>         </button>
>       </div>
>
>       <div
>         className="gradient-preview"
>         style={{
>           backgroundImage,
>         }}
>       />
>
>       <div className="colors">
>         {colors.map((color, index) => {
>           const colorId = `color-${index}`;
>           return (
>             <div
>               key={colorId}
>               className="color-wrapper"
>             >
>               <label htmlFor={colorId}>
>                 Color {index + 1}:
>               </label>
>               <div className="input-wrapper">
>                 <input
>                   id={colorId}
>                   type="color"
>                   value={color}
>                   onChange={(event) => {
>                     const nextColors = [...colors];
>                     nextColors[index] = event.target.value;
>
>                     setColors(nextColors);
>                   }}
>                 />
>               </div>
>             </div>
>           );
>         })}
>       </div>
>     </div>
>   );
> }
>
> export default App;
> ```

> 避免 `window.alert`
>
> 在上述解决方案中,我向用户反馈为什么某些行动不能使用 `window.alert`.
>
> 这是给用户一些反馈的快速而肮脏的方式, 相反,我们应该想出某种错误 UI(工具提示,横幅等),我们应该有条件的显示/隐藏这个 UI,使用额外的一点 React 状态。
>
> 这已经超出了这个课程的范围, 但我们会看到几个例子, [word game project](https://courses.joshwcomeau.com/joy-of-react/project-wordle) 和 [Toast component project](https://courses.joshwcomeau.com/joy-of-react/project-toast).

## 扩展目标

当用户删除然后重新添加一个颜色时,应当恢复到先前设定的值,而不是重置到 `#FF0000`.

举个例子 注意蓝色和绿色的颜色是如何被"记住"的,而不是被重新添加为亮红色:

如果你的解决方案已经用完了,你就完了! 但我怀疑大多数学生 需要做一些相当大的调整 来实施这一新的要求。

你可以继续工作 **in the sandbox above.** 而且,我们覆盖一些 *very interesting* 在下面的“悬浮”解决方案视频中,

**Stretch goal solution:**

> 视频跳过 。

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
>     '#FF0040',
>     '#FF0040',
>     '#FF0040',
>   ]);
>   const [
>     numOfVisibleColors,
>     setNumOfVisibleColors,
>   ] = React.useState(2);
>
>   const visibleColors = colors.slice(0, numOfVisibleColors);
>
>   const colorStops = visibleColors.join(', ');
>   const backgroundImage = `linear-gradient(${colorStops})`;
>
>   function addColor() {
>     if (numOfVisibleColors >= 5) {
>       window.alert('There is a maximum of 5 colors');
>       return;
>     }
>
>     setNumOfVisibleColors(numOfVisibleColors + 1);
>   }
>
>   function removeColor() {
>     if (numOfVisibleColors <= 2) {
>       window.alert('There is a minimum of 2 colors');
>       return;
>     }
>
>     setNumOfVisibleColors(numOfVisibleColors - 1);
>   }
>
>   return (
>     <div className="wrapper">
>       <div className="actions">
>         <button onClick={removeColor}>Remove color</button>
>         <button onClick={addColor}>Add color</button>
>       </div>
>
>       <div
>         className="gradient-preview"
>         style={{
>           backgroundImage,
>         }}
>       />
>
>       <div className="colors">
>         {visibleColors.map((color, index) => {
>           const colorId = `color-${index}`;
>           return (
>             <div key={colorId} className="color-wrapper">
>               <label htmlFor={colorId}>
>                 Color {index + 1}:
>               </label>
>               <div className="input-wrapper">
>                 <input
>                   id={colorId}
>                   type="color"
>                   value={color}
>                   onChange={(event) => {
>                     const nextColors = [...colors];
>                     nextColors[index] = event.target.value;
>
>                     setColors(nextColors);
>                   }}
>                 />
>               </div>
>             </div>
>           );
>         })}
>       </div>
>     </div>
>   );
> }
>
> export default App;
> ```
