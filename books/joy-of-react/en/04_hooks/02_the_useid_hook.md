# The useId Hook

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/01-use-id

Video Summary

- A core idea with React is that components are
  
  reusable
  
  . We should be able to render multiple instances of just about any component without anything blowing up.
- However, certain aspects of the web platform aren't built with reusability in mind. For example,
  
  id
  
  attributes need to be globally unique! How can we create reusable components without accidentally violating this rule?
- Well, we
  
  could
  
  add a new prop to the component, like
  
  id
  
  . That way, the developer can specify a unique value for each instance.
- This works, but it depends on the developer
  
  remembering
  
  to supply a value, and making sure that it's globally unique. This is easier said than done!
- Fortunately, the React team has created a new tool to help us out: the
  
  useId
  
  hook.
- Inside our component, we can type:

```js
function LoginForm() {
  const id = React.useId();
}
```

- Each instance of this component will receive a different value. For example, if we render 2 instances, we'll notice that the
  
  id
  
  variable is equal to
  
  :r0:
  
  in the first one and
  
  :r1:
  
  in the second.
- React hooks “hook into” the component instance.
  
  And so this ID lives on the instance, and can be plucked out during render.
- This means that the value
  
  persists across renders.
  
  id
  
  will always be equal to
  
  :r0:
  
  , in that first instance, on every single render.

> Video skipped.

Here's the playground from the video:

> Another benefit
>
> The `useId` hook is special in one more way: **It produces the same value across server and client renders.** This is a very special property, and something that would be very difficult to reproduce without a special React-provided solution.
>
> Later in this course, we'll learn more about [server-side rendering](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/01-server-vs-client-rendering), and the complexities it introduces.
