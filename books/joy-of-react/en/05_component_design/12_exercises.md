# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/05.01-polymorphism-exercises

## A List component

Let's suppose we're building a `List` component.

There are two types of lists in HTML: unordered lists (`<ul>`) and ordered lists (`<ol>`). Our `List` component should be able to render either.

**Acceptance Criteria:**

- The consumer should be able to specify whether they want to render an
  
  ol
  
  or a
  
  ul
  
  , by passing a prop to
  
  List
  
  .
- The component should restrict the user so that it can only render
  
  ul
  
  and
  
  ol
  
  (and not, for example,
  
  p
  
  or
  
  button
  
  ).

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> // List.js
> import React from 'react';
>
> import styles from './List.module.css';
>
> const VALID_TAGS = ['ul', 'ol'];
>
> function List({
>   // ol | ul
>   as: Tag = 'ul',
>   className = '',
>   children,
>   ...delegated
> }) {
>   if (!VALID_TAGS.includes(Tag)) {
>     throw new Error(
>       `Unrecognized tag: ${Tag}. Expected: ${VALID_TAGS}`
>     );
>   }
>
>   return (
>     <Tag
>       {...delegated}
>       className={`${styles.wrapper} ${className}`}
>     >
>       {children}
>     </Tag>
>   );
> }
>
> export default List;
> ```
>
> ```jsx
> // App.js
> import React from 'react';
>
> import List from './List'
>
> function App() {
>   return (
>     <main>
>       <List>
>         <li>Item 1</li>
>         <li>Item 2</li>
>         <li>Item 3</li>
>       </List>
>       <List as="ol">
>         <li>Item 1</li>
>         <li>Item 2</li>
>         <li>Item 3</li>
>       </List>
>     </main>
>   );
> }
>
> export default App;
> ```

In this solution, we use object destructuring to extract the `as` prop, and rename it to `Tag`. You can learn more about this syntax in the [“Object Destructuring” reference lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/05-object-destructuring).

> A simpler approach?
>
> Several students have taken an alternative approach:
>
> ```js
> function List({
>   ordered,
>   className = '',
>   children,
>   ...delegated
> }) {
>   const Tag = ordered ? 'ol' : 'ul'
>
>   return (
>     <Tag
>       {...delegated}
>       className={`${styles.wrapper} ${className}`}
>     >
>       {children}
>     </Tag>
>   );
> }
> ```
>
> Instead of having an `as` prop that could be any string, the `ordered` prop is a boolean value. If it's true, we'll render an `<ol>`. Otherwise, it'll be a `<ul>`.
>
> **I think this is a perfectly valid approach.** I opted to use the `as` prop in my solution because I wanted to teach a broadly-applicable pattern, something that can be used in many different situations. The `ordered` prop makes a lot of sense for this particular exercise, but it can only be used when there are exactly 2 valid options.
>
> If your solution uses a boolean prop like this, I think that's great! You don't have to change anything. But I do hope you'll keep this `as` alternative in mind, since it's handy in all sorts of situations.
