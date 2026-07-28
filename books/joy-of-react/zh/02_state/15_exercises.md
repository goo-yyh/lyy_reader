# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/04.04-exercises

## 受控国家选手

" 大名单O国家 " 选用是电子商务网站的主要产品。 我们建一个!

使用《公约》提供的数据 `COUNTRIES` 对象,创建 `<select>` 为每个国家设置选项标记。 绑上这个 `<select>` 标记到所提供的 `country` 状态变量。

**Acceptance Criteria:**

- 使用
  
  国家
  
  恒定到动态生成集
  
  <option>
  
  元素。
  
  - 为了在物体上映射, 你需要使用类似的东西
    
    对象. keys ()
    
    或
    
    对象条目( )
- 应有"空白"选项,默认选择. 它不应该默认到列表中的第一个国家.
- 下方的指标应在用户改变其选定国家时更新。
- dev 控制台没有警告

> 有争议的国家
>
> 世界是一个大而复杂的地方,不是每个人都同意某些区域是否是国家。
>
> 这些地缘政治考虑是: *wayyy* 所以我把计算外包出去了 我靠着 [ISO country codes](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) 为我下定决心

**Solution:**

> 视频跳过 。

> 解决方案代码
>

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
