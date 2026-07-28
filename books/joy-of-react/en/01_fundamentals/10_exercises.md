# Exercises

## Search Form

In this exercise, we'll build an inline search form:

![Mockup of the final product](../../images/01_fundamentals_10_01_mockup_of_the_final_product.png)

Below, you'll find the raw HTML code that produces the UI we want. Your job is to convert it to JSX, so that it can be used in React.

**Acceptance Criteria:**

- The UI should match the screenshot above.
- The page should render without runtime errors.
- The browser console should contain no React warnings.

  - Reload the page before rechecking, since earlier console messages may still be present.

**Solution:**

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
