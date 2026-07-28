# 练习

## 受控国家选择器

包含大量国家名称的下拉列表，是电子商务网站中的常见组件。现在来构建一个。

使用 `COUNTRIES` 对象提供的数据，为每个国家创建一个 `<option>`，并把 `<select>` 与现有的 `country` 状态变量绑定。

**验收标准：**

- 使用 `COUNTRIES` 常量动态生成全部 `<option>` 元素。

  - 要遍历对象，需要使用 `Object.keys()` 或 `Object.entries()` 等方法。
- 默认选中一个“空白”选项，而不是列表中的第一个国家。
- 用户更改所选国家后，底部的提示内容应随之更新。
- 开发者控制台中不应出现警告。

> 存在争议的国家和地区
>
> 世界广阔而复杂，人们对于某些地区是否属于国家并不总能达成共识。
>
> 这类地缘政治问题远远超出了本练习的范围，因此这里直接采用 [ISO 国家代码](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes)作为判断依据。

**解答：**

> 解答代码
>
> ```jsx
> import React from 'react';
>
> import { COUNTRIES } from './data';
>
> const countryNames = Object.entries(COUNTRIES);
>
> function App() {
>   const [
>     country,
>     setCountry,
>   ] = React.useState('');
>
>   return (
>     <form>
>       <fieldset>
>         <legend>Shipping Info</legend>
>         <label htmlFor="country">
>           Country:
>         </label>
>         <select
>           required
>           id="country"
>           name="country"
>           value={country}
>           onChange={event => {
>             setCountry(event.target.value)
>           }}
>         >
>           <option value="">— Select Country —</option>
>           <optgroup label="Countries">
>             {countryNames.map(([id, label]) => {
>             return (
>               <option value={id} key={id}>
>                 {label}
>               </option>
>             );
>           })}
>           </optgroup>
>         </select>
>       </fieldset>
>
>       <p className="country-display">
>         Selected country: {COUNTRIES[country]}
>       </p>
>
>       <button>Submit</button>
>     </form>
>   );
> }
>
> export default App;
> ```
