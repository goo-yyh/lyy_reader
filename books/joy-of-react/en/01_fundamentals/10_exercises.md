# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.05-jsx-exercises

## Search Form

In this exercise, we'll build an inline search form:

![Mockup of the final product](../../images/01_fundamentals_10_01_mockup_of_the_final_product.png)

Below, you'll find the raw HTML code that produces the UI we want. Your job is to convert it to JSX, so that it can be used in React.

**Acceptance Criteria:**

- The UI should match the screenshot above.
- No errors should be shown in the
  
  Result
  
  pane.
- No warnings should be logged in the
  
  Console
  
  pane.
  
  - Note:
    
    the console isn't cleared automatically when the warnings are fixed. You can refresh the Preview pane with the
    
    icon.

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> import React from 'react';
> import { createRoot } from 'react-dom/client';
>
> const element = (
>   <form>
>     <label htmlFor="search-input">Search:</label>
>     <input id="search-input" />
>     <button
>       aria-label="Submit"
>       className="submit-btn"
>     >
>       <img
>         alt=""
>         src="https://sandpack-bundler.vercel.app/img/arrow-right.svg"
>       />
>     </button>
>   </form>
> );
>
> const container = document.querySelector('#root');
> const root = createRoot(container);
> root.render(element);
> ```
