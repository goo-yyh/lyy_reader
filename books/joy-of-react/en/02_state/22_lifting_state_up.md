# Lifting State Up

If you've spent time in React communities, there's a very good chance you've overheard the term *lift state up*. It's sorta become the *catchphrase* of the React developer!

There is a good reason for its prominence: lifting state is the standard way to give sibling components one shared source of truth.

We'll explore the concept of lifting state up by seeing how it helps us in a sample application:

- The main way to pass state through a React application is through props. This means that state always flows from parent to child. There's no way for siblings to share state directly.
- The solution, then, is to bring the state into the parent component, so it can distribute it to both siblings that require it.
- We can also pass the state-setter functions, allowing children to update the state.
- This is a complex idea. Let's walk through it step by step:

  - First, the user types in the textbox. This fires a change event.
  - Our state setter function, passed in as a prop, is invoked.
  - Because this state is owned by the `App` component, this triggers a re-render of `App`, meaning that both SearchForm and SearchResults will also be re-rendered
  - SearchForm is handed the new value of the `searchTerm` state, and updates the input
  - SearchResults is also handed the new value for `searchTerm`, so it can be displayed.
- Why not lift every state value to the application root? Ownership would become unclear, prop paths would grow, and unrelated updates could broaden the amount of work React schedules. Keep each value in the nearest common owner that needs to coordinate it.

> Is your head spinning?
>
> On first encounter, it can feel counterintuitive that a parent passes down a *function* so a child can request an update to the parent's state.
>
> Reproduce the examples below and add `console.log` calls to each component. Tracing which component owns the state, which child invokes the setter, and which components render after an update makes the data flow concrete.

Here's the original code:

```jsx
import React from 'react';

import SearchForm from './SearchForm';
import SearchResults from './SearchResults';

function App() {
  return (
    <>
      <header>
        <a className="logo" href="/">
          Wanda’s Fruits
        </a>
        <SearchForm />
      </header>
      <main>
        <SearchResults />
      </main>
    </>
  );
}

export default App;
```

And here's the final code, with the state lifted up:

```jsx
import React from 'react';

import SearchForm from './SearchForm';
import SearchResults from './SearchResults';

function App() {
  const [searchTerm, setSearchTerm] = React.useState('');

  return (
    <>
      <header>
        <a className="logo" href="/">
          Wanda’s Fruits
        </a>
        <SearchForm
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </header>
      <main>
        <SearchResults searchTerm={searchTerm} />
      </main>
    </>
  );
}

export default App;
```
