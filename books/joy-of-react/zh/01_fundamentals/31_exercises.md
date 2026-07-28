# 练习

## 图表刻度

时间线和简单的数据可视化通常可以直接使用普通 DOM 元素构建，不一定需要专门的图表库。在这道练习中，请实现图表底边的一组刻度。

现有的 `Graph` 组件会接收数值类型的 `from` 和 `to` prop。请更新组件，让它以 10 为间隔，渲染这个闭区间中的每一个刻度。

**验收标准：**

- `Graph` 组件应使用现有的 `range` 函数，根据传入的 `from` 和 `to` prop 生成正确的刻度。
- 刻度值每次增加 10，并同时包含 `from` 和 `to` 两端的值。
- 可以假设 `from` 和 `to` 始终是 10 的倍数。
- 控制台中不应出现与 `key` 有关的警告。

预期输出：

| 输入 | 渲染的刻度 |
| --- | --- |
| `<Graph from={0} to={40} />` | 0, 10, 20, 30, 40 |
| `<Graph from={20} to={70} />` | 20, 30, 40, 50, 60, 70 |
| `<Graph from={-20} to={20} />` | -20, -10, 0, 10, 20 |

**解答：**

> 解答代码
>
> ```jsx
> import React from 'react';
>
> import { range } from './utils';
>
> function Graph({ from, to }) {
>   return (
>     <div className="graph">
>       {range(from, to + 1, 10).map((num) => (
>         <div key={num} className="peg">
>           {num}
>         </div>
>       ))}
>     </div>
>   );
> }
>
> export default Graph;
> ```
