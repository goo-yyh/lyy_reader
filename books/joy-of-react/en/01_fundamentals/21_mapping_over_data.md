# Mapping Over Data

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06.01-mapping

Alright, so let's suppose that the data for our CRM is held in an array, like this:

We want to create a `<ContactCard>` element for each of the contacts in the `data` array, passing in their name/job/email.

In other frameworks like Vue and Angular, special syntax is provided for doing iteration. In React, however, we rely purely on JavaScript. There is no “React syntax” for doing this sort of iteration.

If you're feeling adventurous, spend a few minutes and see if you can figure out how to solve this problem! It's OK if you're not sure. Experiment, and see what happens! This is the best way to start building an intuition.

I'll share my approach below.

> Hint
>
> You can render an array inside the JSX, React will unpack it for you.
>
> You can learn about some handy array methods in the [“Array Iteration Methods” 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/08-array-iteration-methods) bonus lessons!

## My approach

Video Summary

- Unlike in other template languages, there is no directive like
  
  v-for
  
  or
  
  #each
  
  to help with iteration.
- There is one thing React does provide for us: we can pass an array, and React will unpack and render each item for us. For example, we can render
  
  {['hello', 'world']}
  
  and we'll see the content “helloworld” included in the DOM.
- So, the solution is to create an array of React elements, and then to pass that array to React in the JSX.
- There are lots of ways we can create an array of elements: we could use a
  
  for
  
  loop, for example. But by far the most common method is to use the
  
  .map
  
  method.
- We can call
  
  data.map
  
  and render a
  
  <ContactCard>
  
  element for each one. Then, we can create an expression slot inside the
  
  <ul>
  
  to receive that array.
  
  - We do get a warning in the developer console about missing keys. We'll address this warning in the next lesson.
- This is the beautiful thing about React. We don't have to learn a “magical” new syntax, we can use the JavaScript we know and love! For example,
  
  slice
  
  lets us render a subset of the array.

> Video skipped.

The JavaScript Primer bonus module has some relevant lessons for this approach:

- Arrow Functions
  
  👀
- Array Iteration Methods
  
  👀
  
  (specifically the
  
  map
  
  method)

> Solution code
>

>
> ```jsx
> import ContactCard from './ContactCard';
>
> const data = [
>   {
>     id: 'sunita-abc123',
>     name: 'Sunita Kumar',
>     job: 'Electrical Engineer',
>     email: 'sunita.kumar@acme.co',
>   },
>   {
>     id: 'henderson-def456',
>     name: 'Henderson G. Sterling II',
>     job: 'Receptionist',
>     email: 'henderson-the-second@acme.co',
>   },
>   {
>     id: 'aio-ghi789',
>     name: 'Aoi Kobayashi',
>     job: 'President',
>     email: 'kobayashi.aoi@acme.co',
>   },
> ];
>
> function App() {
>   return (
>     <ul>
>       {data.map((contact) => (
>         <ContactCard
>           name={contact.name}
>           job={contact.job}
>           email={contact.email}
>         />
>       ))}
>     </ul>
>   );
> }
>
> export default App;
> ```

> Parentheses vs. squigglies?
>
> There's a pretty common syntactical gotcha here. Consider the following code:
>
> ```jsx
> return (
>   <ul>
>     {data.map((contact) => {
>       <ContactCard
>         name={contact.name}
>         job={contact.job}
>         email={contact.email}
>       />
>     })}
>   </ul>
> );
> ```
>
> Instead of using parentheses, `(` and `)`, we're using squiggly brackets, `{` and `}`. It seems like a pretty innocuous change, but it causes big problems here: none of the contact cards will show up!
>
> **Here's what's going on:** in order for the `<ContactCard>` elements to be rendered, *they need to be returned* from the `.map()` callback.
>
> We can fix this by adding the `return` keyword:
>
> ```jsx
> return (
>   <ul>
>     {data.map((contact) => {
>       return <ContactCard
>         name={contact.name}
>         job={contact.job}
>         email={contact.email}
>       />
>     })}
>   </ul>
> );
> ```
>
> This is the “long-form” way of writing arrow functions. The squiggly brackets give us the space to add 1 or more JavaScript statements. We need to use the `return` keyword, to control what gets returned.
>
> There's also a “short-form” syntax for arrow functions. In this alternative format, we omit the squiggly brackets. We can only pass a single expression, and it gets returned automatically. The parentheses are added for formatting purposes.
>
> We dig deeper into this in the [“Arrow Functions” 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/04-arrow-functions) lesson in the JavaScript Primer.

## JSX inside JS inside JSX

When iterating in React, it's not uncommon to wind up with structures like this:

```jsx
<ul>
  {items.map(item => (
    <li>{item}</li>
  ))}
</ul>
```

On the second line, we use curly brackets to add some "vanilla JS" to our JSX. But then we're using JSX inside those curly brackets! Some developers are caught off guard by the fact that this is "legal".

The JSX compiler is able to resolve "nested" JSX calls without issue. The end result is something like this:

```js
React.createElement(
  'ul',
  {},
  items.map(item => (
    React.createElement(
      'li',
      {},
      item
    )
  ))
);
```
