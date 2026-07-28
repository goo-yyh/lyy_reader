# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.05-memo-exercises

## 纯网格

下面,你会找到一个自定义的二维网格. 在同一应用程序中,我们跟踪用户的鼠标位置,并在网格上方显示.

您的任务就是优化网格,以便在用户的鼠标位置发生变化时,它无需重新交接.

**Acceptance Criteria:**

- Grid
  
  仅应在其中之一时重新提交
  
  数字
  
  或
  
  数字
  
  变化。 鼠标移动到视图端口时,不应重交
  
  Grid
  
  组件。

**Solution:**

> 视频跳过 。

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
