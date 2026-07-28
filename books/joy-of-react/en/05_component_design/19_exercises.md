# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.03-syntax-exercises

## Passing a user object

Let's update the “Prop Drilling” sandbox from [a couple lessons ago](https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.01-prop-drilling) so that it uses context!

**Acceptance Criteria:**

- A new context should be created in App.js, making the
  
  user
  
  state variable available to all other components
- The
  
  ModuleLessons
  
  component should pluck
  
  user
  
  from context, instead of receiving it through props.
- No need to update
  
  AccountDropdown
  
  , it can continue to receive
  
  user
  
  via props.

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> // App.js
> import React from 'react';
>
> import useUser from './use-user.hook';
> import AccountDropdown from './AccountDropdown';
> import CourseIndexLayout from './CourseIndexLayout';
>
> export const UserContext = React.createContext();
>
> function App() {
>   const user = useUser();
>
>   return (
>     <UserContext.Provider value={user}>
>       <AccountDropdown user={user} />
>       <CourseIndexLayout />
>     </UserContext.Provider>
>   );
> }
>
> export default App;
> ```
>
> ```jsx
> // ModuleLessons.js
> import React from 'react';
>
> import { UserContext } from './App'
>
> function ModuleLessons() {
>   const user = React.useContext(UserContext);
>
>   return (
>     <>
>       User email: {user?.email || 'Not provided'}
>     </>
>   );
> }
>
> export default ModuleLessons;
> ```

> Why not use context for `AccountDropdown`?
>
> A couple of students have asked: now that we've set up a `UserContext`, shouldn't we update that `AccountDropdown` component, so that it pulls the user from context as well?
>
> We certainly *could* do this, but from my perspective, this would make the code a bit more complicated without offering any real benefit.
>
> Either way, `AccountDropdown` will receive the exact same `user` object. The only difference is whether it's handed down directly, or whether it's funneled through our secret tunnel system. In situations where the data isn't being drilled through several layers of components, I prefer to pass it through props, even if that same data is already being made available through context.
