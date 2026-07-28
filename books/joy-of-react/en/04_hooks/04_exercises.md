# Exercises

## Fix the violation

Below, we have a search UI with a conditionally rendered text input. Clicking the search toggle reveals or hides the field.

The initial code calls `React.useId()` only while the field is visible, so the number of Hook calls changes with state. Update the structure to comply with the Rules of Hooks without changing the interaction.

**Acceptance Criteria:**

- No lint warnings should be shown.
- Clicking the search button should reveal or hide the search input.
- While the input is visible, its `id` must match the label's `htmlFor`.

**Solution:**

> There are two valid structures.
>
> **Solution 1: always generate the ID in `App`.**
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
> Every render now has the same Hook sequence. Generating an unused ID while the field is hidden has no meaningful performance cost.
>
> **Solution 2: extract a `SearchField` component.**
>
> `App` controls whether the child exists. Whenever `SearchField` renders, it calls `useId` unconditionally at the top level of its own component:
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
>
> Both solutions follow the rules. The first is compact when the parent still owns the ID; the second keeps the field's markup and identity together, which is easier to maintain or reuse.
