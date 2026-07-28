# Lifting State Up

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/08-lifting-state-up

If you've spent time in React communities, there's a very good chance you've overheard the term *lift state up*. It's sorta become the *catchphrase* of the React developer!

There's a good reason for this, though. Lifting state up is an **incredibly important idea,** a vital tool in every React developer's toolbox. As a result, this is one of the most critical lessons in this entire course!

We'll explore the concept of lifting state up by seeing how it helps us in a sample application:

Video Summary

- The main way to pass state through a React application is through props
  
  *
  
  . This means that state always flows from parent to child. There's no way for siblings to share state directly.
- The solution, then, is to bring the state into the parent component, so it can distribute it to both siblings that require it.
- We can also pass the
  
  state-setter functions
  
  , allowing children to update the state.
- This is a complex idea. Let's walk through it step by step:
  
  - First, the user types in the textbox. This fires a change event.
  - Our state setter function, passed in as a prop, is invoked.
  - Because this state is owned by the
    
    App
    
    component, this triggers a re-render of
    
    App
    
    , meaning that both
    
    SearchForm
    
    and
    
    SearchResults
    
    will also be re-rendered
  - SearchForm
    
    is handed the new value of the
    
    searchTerm
    
    state, and updates the input
  - SearchResults
    
    is also handed the new value for
    
    searchTerm
    
    , so it can be displayed.
- Why not lift all state to the very top of the application?
  
  Unless your app is very tiny, it isn't practical. It would lead to big performance issues, not to mention a ton of unnecessary complexity.

> Video skipped.

> Is your head spinning?
>
> I remember when I first encountered the idea of lifting state up. It hurt my brain a bit. The idea that the parent passes down a *function* so that the child can update the parent's state is wild, the first time you see it!
>
> Take some time and play with the playgrounds provided below. Hopefully, a bit of hands-on experimentation will help the idea sink in. I'd encourage you to add lots of `console.log` calls so you can see exactly which components render, and when!

Here's the original code from the video:

```html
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

```html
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
