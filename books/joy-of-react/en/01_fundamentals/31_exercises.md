# Exercises

## Graph Ticks

Timelines and simple data visualizations can often be built with ordinary DOM elements instead of a dedicated charting library. In this exercise, build the tick marks along the bottom edge of a graph.

The provided `Graph` component receives numeric `from` and `to` props. Update it to render every tick in that inclusive range at intervals of 10.

**Acceptance Criteria:**

- The `Graph` component should use the provided `range` function to generate the correct pegs for the given `from` and `to` props.
- The pegs should always increase by 10 and include both the `from` and `to` values.
- You can assume that `from` and `to` will always be multiples of 10.
- There shouldn't be any key-related warnings in the console.

Expected output:

| Input | Rendered ticks |
| --- | --- |
| `<Graph from={0} to={40} />` | 0, 10, 20, 30, 40 |
| `<Graph from={20} to={70} />` | 20, 30, 40, 50, 60, 70 |
| `<Graph from={-20} to={20} />` | -20, -10, 0, 10, 20 |

**Solution:**

> Solution code
>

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
