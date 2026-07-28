# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/02.01-rule-exercises

## Fix the violation

Below, we have a "Search" UI with a conditionally-rendered text input. Clicking the “” icon slides a text input into place:

The code below is violating the Rules of Hooks! Your mission is to update the code to comply with the rules.

**Acceptance Criteria:**

- No lint warnings should be shown.
- Clicking the search button should reveal a search input.

**Solution:**

> Video skipped.

> Solution code
>

>
> There are two possible solutions here.
>
> The first is to always generate a `searchId` within the `App` component:
>
> ```jsx
> // Change this code:
> let searchId;
> if (showSearchField) {
>   searchId = React.useId();
> }
>
> // ...to this code:
> const searchId = React.useId();
> ```
>
> The second is to extract a `SearchField` component:
>
> ```jsx
> import React from 'react';
> import { X, Search } from 'react-feather';
>
> import VisuallyHidden from './VisuallyHidden';
>
> function App() {
>   const [
>     showSearchField,
>     setShowSearchField,
>   ] = React.useState(false);
>
>   function handleToggleSearch(event) {
>     event.preventDefault();
>     setShowSearchField(!showSearchField);
>   }
>
>   return (
>     <>
>       <form>
>         {showSearchField && <SearchField />}
>         <button
>           className="search-toggle-button"
>           onClick={handleToggleSearch}
>         >
>           {showSearchField ? <X /> : <Search />}
>           <VisuallyHidden>
>             Toggle search field
>           </VisuallyHidden>
>         </button>
>       </form>
>     </>
>   );
> }
>
> function SearchField() {
>   const searchId = React.useId();
>
>   return (
>     <div className="search-field-wrapper">
>       <label htmlFor={searchId}>
>         <VisuallyHidden>Search</VisuallyHidden>
>       </label>
>       <input
>         id={searchId}
>         className="search-field"
>       />
>     </div>
>   );
> }
>
> export default App;
> ```
