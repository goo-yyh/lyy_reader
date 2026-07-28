# 练习

## 修复 Hook 规则违规

搜索界面包含一个切换按钮。`showSearchField` 为 `true` 时显示搜索输入框，为 `false` 时隐藏它。初始实现只在输入框可见时调用 `React.useId()`，因此 Hook 调用次数会随状态变化，违反顶层调用规则。

你的任务是修正结构，同时保持交互不变。

**验收条件：**

- lint 不再报告 Hooks 调用规则警告。
- 点击搜索按钮能够显示或隐藏搜索输入框。
- 输入框显示时，`label` 的 `htmlFor` 与输入框的 `id` 相同。

**解法：**

> 解法一：始终在 `App` 顶层生成 ID
>
> 无论搜索框是否显示，都调用 `useId`：
>
> ```jsx
> // Change this code:
> let searchId;
> if (showSearchField) {
>   searchId = React.useId();
> }
>
> // ...to this code:
> const searchId = React.useId();
> ```
>
> 这样每次渲染的 Hook 序列相同。搜索框隐藏时虽然不会使用这个 ID，但不会造成有意义的性能负担。

> 解法二：提取 `SearchField`
>
> 也可以把条件边界移到组件外层。`App` 决定是否挂载 `SearchField`，而 `SearchField` 每次渲染时都会在自己的顶层调用 `useId`：
>
> ```jsx
> import React from 'react';
> import { X, Search } from 'react-feather';
>
> import VisuallyHidden from './VisuallyHidden';
>
> function App() {
>   const [
>     showSearchField,
>     setShowSearchField,
>   ] = React.useState(false);
>
>   function handleToggleSearch(event) {
>     event.preventDefault();
>     setShowSearchField(!showSearchField);
>   }
>
>   return (
>     <>
>       <form>
>         {showSearchField && <SearchField />}
>         <button
>           className="search-toggle-button"
>           onClick={handleToggleSearch}
>         >
>           {showSearchField ? <X /> : <Search />}
>           <VisuallyHidden>
>             Toggle search field
>           </VisuallyHidden>
>         </button>
>       </form>
>     </>
>   );
> }
>
> function SearchField() {
>   const searchId = React.useId();
>
>   return (
>     <div className="search-field-wrapper">
>       <label htmlFor={searchId}>
>         <VisuallyHidden>Search</VisuallyHidden>
>       </label>
>       <input
>         id={searchId}
>         className="search-field"
>       />
>     </div>
>   );
> }
>
> export default App;
> ```
>
> 两种方案都符合规则。第一种适合结构很小、ID 仍由父组件使用的情况；第二种把搜索框的标记和 ID 封装在一起，更适合独立维护与复用。
