# 多个复选框

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.09-multi-checkbox-select

在这个挑战中,你会建立一个 `MultiCheckbox` 允许用户单击和拖动以检查/取消多个复选框的组件:

## 困难

这个挑战比我原先想象的要狡猾得多 有很多小怪兽用这个。

## 规则

- Immer已经安装在这个游乐场, 如果你想使用它。 否则,不允许设立第三方图书馆。
- 随便你挑什么

## 游戏场

> 提示
>
> 内部 `MultiCheckbox` 组件,我们有一套硬编码的天数。 这不是理想的;相反,我们应该使用 `options` 为每个选项动态制作列表项。
>
> 检查一下 [“Mapping Over Data” lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06.01-mapping) 从单元1,如果你需要 快速更新如何做到这一点。

> 提示
>
> 为了让多选择的手势奏效,我们需要用 React 状态。
>
> 那个 [Input Cheatsheet](https://courses.joshwcomeau.com/joy-of-react/02-state/11-bonus-cheatsheet#multiple-checkbox-example) 有如何与多个控制复选框一起工作的例子。

> 提示
>
> 通常会使用 `onChange` 事件,它的时间为“mouseup”事件。 用户必须点击 *and release* 切换复选框的鼠标按钮。
>
> 这对我们来说是行不通的 在这个特殊的情况下
>
> 而不是,让我们去除 `onChange` 事件,然后使用 `onMouseDown`我们可以移动 `onMouseDown` 向父创建的事件 `<li>`,这样可以点燃用户点击复选框或标签。
>
> **NOTE:** 这将打破键盘用户的经验,所以你需要为他们提出一个替代品.

> 提示
>
> 对于主交互,你可以听 `onMouseEnter` 事件,用于显示用户何时对特定复选框进行鼠标。
>
> 您将想要跟踪当前用户是否拥有鼠标压抑, 决定是否切换复选框 。 您可以用状态变量跟踪, 或者使用 `event.buttons` 属性。

> 提示
>
> 如果您在用户使用多选手势时将每个复选框切换到相反的值,你会得到这样奇怪的东西:
>
> 相反,我们希望根据第一个被切换的复选框的值来跟踪当前的“选择模式” :
>
> - 如果我们正在检查第一个复选框,那么所有盘旋的复选框也应该被检查.
> - 如果我们不检查第一个复选框,那么所有盘旋的复选框也应该不加控制.

> 提示
>
> 为了恢复键盘用户的功能,我们可以监听 `onKeyDown` 复选框上的事件。 如果用户在聚焦复选框时按下"Space"键,则该复选框应当切换.

## 我的尝试

完全公开:我录下了我试图解决这个问题,然后在做硬盘清理时意外删除了.

所以,这不是我的 *first* 试图解决这个问题, 但我等待了大约两个月的尝试, 所以我几乎完全忘了 我最初的方法是什么样子。

> 视频跳过 。

> 尝试代码
>

>
> 我忘了在视频中修正关键警告 这在下面的代码中已经固定下来了.
>
> ```jsx
> // App.js
> import React from 'react';
>
> import MultiCheckbox from './MultiCheckbox';
>
> const DAYS = [
>   { label: 'Monday', value: 'monday' },
>   { label: 'Tuesday', value: 'tuesday' },
>   { label: 'Wednesday', value: 'wednesday' },
>   { label: 'Thursday', value: 'thursday' },
>   { label: 'Friday', value: 'friday' },
>   { label: 'Saturday', value: 'saturday' },
>   { label: 'Sunday', value: 'sunday' },
> ];
>
> function App() {
>   const [selectedDays, setSelectedDays] = React.useState({});
>
>   function handleToggle(value, nextChecked) {
>     setSelectedDays({
>       ...selectedDays,
>       [value]:
>         typeof nextChecked === 'boolean'
>           ? nextChecked
>           : !selectedDays[value],
>     });
>   }
>
>   return (
>     <>
>       <h1>Foodorama Order Form</h1>
>       <p>Sign up to receive daily meal delivery service.</p>
>       <form>
>         <h2>Select days:</h2>
>         <MultiCheckbox
>           options={DAYS}
>           selectedValues={selectedDays}
>           handleToggle={handleToggle}
>         />
>
>         <button>Confirm Order</button>
>       </form>
>       <footer>Copyright Foodorama. All Rights Reserved.</footer>
>     </>
>   );
> }
>
> export default App;
> ```
>
> ```jsx
> // MultiCheckbox.js
> import React from 'react';
>
> import styles from './MultiCheckbox.module.css';
>
> function MultiCheckbox({ options, selectedValues, handleToggle }) {
>   const id = React.useId();
>   // true | false | null
>   const [selectingMode, setSelectingMode] = React.useState(false);
>
>   React.useEffect(() => {
>     if (typeof selectingMode !== 'boolean') {
>       return;
>     }
>
>     function handleMouseUp() {
>       setSelectingMode(null);
>     }
>
>     window.addEventListener('mouseup', handleMouseUp);
>
>     return () => {
>       window.removeEventListener('mouseup', handleMouseUp);
>     };
>   }, [selectingMode]);
>
>   return (
>     <ol className={styles.wrapper}>
>       {options.map(({ label, value }) => {
>         const optionId = `multi-checkbox-${value}-${id}`;
>         const currentChecked = !!selectedValues[value];
>         const nextChecked = !currentChecked;
>
>         return (
>           <li
>             key={value}
>             className={styles.option}
>             onMouseDown={() => {
>               handleToggle(value);
>               setSelectingMode(nextChecked);
>             }}
>             onMouseEnter={() => {
>               if (selectingMode === null) {
>                 return;
>               }
>               handleToggle(value, selectingMode);
>             }}
>           >
>             <input
>               type="checkbox"
>               id={optionId}
>               value={value}
>               checked={currentChecked}
>               onKeyDown={(event) => {
>                 if (event.code === 'Space') {
>                   handleToggle(value);
>                 }
>               }}
>             />
>             <label htmlFor={optionId}>{label}</label>
>           </li>
>         );
>       })}
>     </ol>
>   );
> }
>
> export default MultiCheckbox;
> ```

> 别这样
>
> 我选择这个挑战 是因为它涉及很多复杂的想法, 但说实话,我不认为我们 *actually* 想要在真正的应用中做这样的事.
>
> 在改变格式控制的默认输入方式时,我总是很小心。 人们期望复选框以某些方式工作,并且不使用 `onChange`也许我们是在暗中破坏我们甚至不知道的公约
>
> 如果你真的想执行类似的东西, 请做很多额外的测试 以确保你没有 无意中打破了经验。
