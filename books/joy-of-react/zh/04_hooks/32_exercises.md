# 练习

## 纯网格组件

下面的应用包含一个可调整行列数的二维网格，同时还会跟踪并显示鼠标在页面中的位置。

请优化 `Grid`，避免鼠标位置变化时重复渲染整个网格。

**验收标准：**

- 只有 `numRows` 或 `numCols` 发生变化时，`Grid` 才需要重新渲染。在视口中移动鼠标不应触发 `Grid` 重新渲染。

**参考答案：**

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
>
> import { range } from './utils';
>
> function Grid({ numRows, numCols }) {
>   console.info('Grid render');
>
>   return (
>     <div className="grid-wrapper">
>       {range(numRows).map((rowIndex) => (
>         <div key={rowIndex} className="row">
>           {range(numCols).map((colIndex) => (
>             <div key={colIndex} className="cell" />
>           ))}
>         </div>
>       ))}
>     </div>
>   );
> }
>
> export default React.memo(Grid);
> ```
