# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.05-memo-exercises

## A pure grid

Below, you'll find a customizable two-dimensional grid. In the same application, we're tracking the user's mouse position, and displaying it above the grid.

Your task is to optimize the grid so that it doesn't have to re-render when the user's mouse position changes.

**Acceptance Criteria:**

- Grid
  
  should only re-render when either
  
  numRows
  
  or
  
  numCols
  
  changes. Moving the mouse across the viewport should not re-render the
  
  Grid
  
  component.

**Solution:**

> Video skipped.

> Solution code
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
