# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/08.01-range-exercises

## Graph Ticks

Later in this course, we'll dig into different server-based rendering strategies. To help explain how everything works, those lessons have embedded dynamic graphs like this one:

Default (no lazy loading)

Default

Lazy Load

0

10

20

30

40

Server

Client

Render App

Hydrate

Download JS

When I build stuff like this, I generally don't use data-visualization libraries. Instead, I construct them myself, using friendly every-day DOM nodes!

**In this exercise, we'll reconstruct the bottom edge of this graph:**

0

10

20

30

40

Below, you'll find a `Graph` component that has some example markup. All of the styles have been provided. Your mission is to update the code so that it renders the correct number of pegs, based on the props that the component receives.

**Acceptance Criteria:**

- The
  
  Graph
  
  component should use the provided
  
  range
  
  function to generate the correct pegs for the given
  
  from
  
  and
  
  to
  
  props.
- The pegs should always increase by 10, and be
  
  inclusive
  
  of both the
  
  from
  
  and
  
  to
  
  values.
- You can assume that
  
  from
  
  and
  
  to
  
  will always be multiples of 10.
- There shouldn't be any key-related warnings in the console.

To clarify some of these acceptance criteria, here are some examples, showing the UI we expect to produce based on different `from`/`to` values:

<

Graph

from

=

{

0

}

to

=

{

40

}

/>

0

10

20

30

40

<

Graph

from

=

{

20

}

to

=

{

70

}

/>

20

30

40

50

60

70

<

Graph

from

=

{

-

20

}

to

=

{

20

}

/>

-20

-10

0

10

20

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
