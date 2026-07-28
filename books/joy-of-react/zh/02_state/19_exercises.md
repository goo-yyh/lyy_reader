# 练习

## 渐变生成器

继续完善渐变生成器。这一次不再把用户限制在两种颜色，而是允许他们添加最多五种颜色。

**验收标准：**

- 颜色输入控件应能正常工作；选择新颜色后，渐变随之更新。
- 点击 “Add color” 时，在数组末尾添加一种新颜色。
- 点击 “Remove color” 时，删除数组中的最后一种颜色。
- 新添加的颜色默认为 `#FF0000`，也就是亮红色。
- 颜色数量始终保持在 2 到 5 之间，不能更多，也不能更少。

**解答：**

> 解答代码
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

> 避免使用 `window.alert`
>
> 上面的解答使用 `window.alert`，向用户说明为什么某些操作不被允许。
>
> 这是一种快速但粗糙的反馈方式，不建议在真实应用中使用。更合适的做法是设计错误提示界面，例如工具提示或横幅，再使用额外的 React state 有条件地显示或隐藏它。
>
> 具体实现超出了本课范围，不过后面的[猜词游戏项目](../03_project_wordle/01_about_this_project.md)和 [Toast 组件项目](../06_project_toast/01_about_this_project.md)都会展示相关示例。

## 进阶目标

用户删除一种颜色后，如果再次把它加回来，应恢复之前设置的值，而不是重置为 `#FF0000`。

换句话说，曾经设置过的蓝色、绿色等颜色需要被“记住”；减少可见颜色数量时不应丢弃这些值。

如果你的解答已经满足这个要求，就不需要继续修改。否则，为了实现这一行为，通常需要对状态结构做出较大调整。

下面的解答包含一个很重要的思路：始终保留五种颜色的数据，再用另一份状态控制当前显示多少种颜色。

**进阶目标解答：**

> 解答代码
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
