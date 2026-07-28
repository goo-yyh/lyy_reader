# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06.03-iteration-exercises

Alright, let's get some practice!

## Avatar selection

Below, we have an application which displays multiple avatars the user can select from.

The `Avatar` component is already wired up, but it's being rendered manually, copy/pasted with different data. Let's update it to use the tricks we've learned in these lessons!

**Acceptance Criteria:**

- You should create an array that holds the data needed for all avatars.
- That array should be iterated over, creating an
  
  <Avatar />
  
  element for each item in the array.
- There should be
  
  no key warnings
  
  in the console.

**Solution:**

> Video skipped.

This solution uses string interpolation with template strings. Check out the [JS Primer lesson on string interpolation 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/03-string-interpolation) if you're not familiar with this syntax.

> Solution code
>

>
> ```jsx
> import Avatar from './Avatar';
>
> const data = [
>   {
>     id: '001',
>     alt: 'person with curly hair and a black T-shirt',
>   },
>   {
>     id: '002',
>     alt: 'person wearing a hijab and glasses',
>   },
>   {
>     id: '003',
>     alt: 'person with short hair wearing a blue hoodie',
>   },
>   {
>     id: '004',
>     alt: 'person with a pink mohawk and a raised eyebrow',
>   },
> ];
>
> function App() {
>   return (
>     <div className="avatar-set">
>       {data.map(({ id, alt }) => (
>         <Avatar
>           key={id}
>           src={`https://sandpack-bundler.vercel.app/img/avatars/${id}.png`}
>           alt={alt}
>         />
>       ))}
>     </div>
>   );
> }
>
> export default App;
> ```

> Using the array index as the key
>
> You might be wondering if it's possible to do something like this:
>
> ```jsx
> <div className="avatar-set">
>   {data.map((
>     { id, alt },
>     index
>   ) => (
>     <Avatar
>       key={index}
>       src={`https://sandpack-bundler.vercel.app/img/avatars/${id}.png`}
>       alt={alt}
>     />
>   ))}
> </div>
> ```
>
> When we call `.map()`, the callback function receives the item itself as the first parameter, but also the current index as the *second* parameter.
>
> These numbers are indeed unique within the context of the array, but there's an issue: they don't *really* uniquely identify the item itself, they only identify the item's position in the array. This can lead to performance problems, as well as strange quirks.
>
> In order to understand these issues, we'll first need to become comfortable with how state works in React, and we're not there yet. So, let's put this on the back burner? for now; I promise we'll explore this stuff in depth in the next module!
