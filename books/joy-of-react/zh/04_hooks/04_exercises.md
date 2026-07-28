# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/02.01-rule-exercises

## 纠正违法行为

下面,我们有一个"Search"UI,带有有条件的文本输入. 单击“ ” 图标将文本输入幻灯片放入位置:

下面的代码违反了虎克规则! 你的任务是更新代码以遵守规则

**Acceptance Criteria:**

- 不应显示提示 。
- 点击搜索按钮应显示搜索输入。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> 这里有两个可能的解决办法。
>
> 第一个是永远生成一个 `searchId` 内部 `App` 组件 :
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
> 第二个是提取 `SearchField` 组件 :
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
