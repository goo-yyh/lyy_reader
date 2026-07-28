# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/09.02-styling-exercises

## Sidenote types

On this course platform, I have 4 different “types” of Sidenote components, depending on the status of the thing happening:

> This is type=“notice”
>
> It's blue!

> This is type=“warning”
>
> It's yellow!

> This is type=“error”
>
> It's red!

> This is type=“success”
>
> It's green!

In this exercise, we'll update our simplified Sidenote component to support a new `type` prop. This prop will be used to apply a dynamic CSS class.

Here's the markup we want to wind up with:

```html
<aside class="wrapper notice">
  <h3>This is an informational sidenote.</h3>
</aside>

<aside class="wrapper success">
  <h3>This is a success sidenote!</h3>
</aside>
```

The `wrapper` class contains "shared" styles, things like the amount of padding, or the thickness of the border. The `type` classes like `notice` and `success` contain the category-specific styles (eg. background color).

In this exercise, you'll implement this pattern using CSS Modules. **All of the styles have been provided.** Your task is to apply the correct class name based on the `type` prop.

**Acceptance Criteria:**

- All sidenotes should have the
  
  wrapper
  
  class applied.
- The
  
  type
  
  property of the Sidenote should apply an additional class, which changes the color of the background and border.

> Never rely on color alone
>
> In this exercise, we're using color to distinguish between the different types. **This is insufficient,** because folks who are colorblind can't always differentiate between the colors. In a real application, we'd want a secondary indicator.
>
> On my course platform, I use different icons, like the ⚠ icon in this warning. We're skipping it in this exercise to keep things focused on the lesson at hand.

**Solution:**

Video Summary

To keep things simple, I like to structure things so that the name of the `type` (eg. “notice”) is identical to its corresponding CSS class (eg. `.notice`). That way, I don't have to map the type onto a particular class, I can use the raw value.

In a pure CSS context, we could solve this with string interpolation, like this:

```js
const className = `wrapper ${type}`;
```

Because we're using CSS Modules, though, we need to read those names off of the `styles` object:

```js
import styles from './Sidenote.module.css';

const className = `${styles.wrapper} ${styles[type]}`;
```

Be sure to use the square brackets for `styles[type]` and not `styles.type`.

**Important thing to realize:** The order of the classes doesn't matter, in terms of the `className` prop. These two strings will always produce an identical result:

```js
const className1 = `${styles.wrapper} ${styles[type]}`;
const className2 = `${styles[type]} ${styles.wrapper}`;
```

The thing that matters is the order of the **definitions in the stylesheet.** The `.wrapper` rule has to come above the 4 variants for the styles to be applied in the correct order.

This isn't a weird “CSS Modules” thing, this is how it works in CSS.

> Video skipped.

> Solution code
>

>
> ```jsx
> import styles from './Sidenote.module.css';
>
> function Sidenote({ type, title, children }) {
>   const className = `${styles.wrapper} ${styles[type]}`;
>
>   return (
>     <aside className={className}>
>       <h3 className={styles.title}>{title}</h3>
>       <p>{children}</p>
>     </aside>
>   )
> }
> ```

> When to use square brackets?
>
> In the video above, I mention that we need to make sure to write `styles[type]` and not `styles.type`. But what exactly is the difference? When do we use the dot, and when do we use square brackets?
>

>
> When we use the square brackets, we create an “expression slot”. We can put any JS expression we want in there, and it'll resolve that expression to a key.
>
> Let's look at an example, using plain JS (no CSS modules):
>
> ```js
> const messages = {
>   warning: 'Watch out!',
>   error: 'Something went wrong!',
>   success: 'Yay!',
> };
>
> console.log(messages['warning']); // 'Watch out!'
> console.log(messages['success']); // 'Yay'
> console.log(messages['err' + 'or']); // 'Something went wrong!'
>
> console.log(messages['type']); // undefined
> ```
>
> In the first 3 examples, we provide a string that corresponds to one of the keys in the `messages` object.
>
> In the last example, though, we pass a string that *isn't* a key, and we wind up with `undefined`.
>
> Now, let's suppose we have a `type` variable:
>
> ```js
> const type = 'success';
>
> console.log(messages['type']); // undefined
> console.log(messages[type]); // 'Yay!'
> ```
>
> We need the `type` variable to be resolved to its string, `'success'`, in order for the lookup to succeed.
>
> Alright, so how does the dot notation work?
>
> Essentially, these two form factors are identical:
>
> ```js
> messages.warning === messages['warning']; // 'Watch out!'
> messages.type === messages['type'];       // undefined
> ```
>
> When we use dot notation, we specify the key *literally*.
>
> Dot notation has become the de facto way of doing things *if* we know the exact name of the key we want to look up. It's less typing. 👍
>
> But, often, we *don't* know the exact key; it's tucked in a variable:
>
> ```js
> function getMessage(type) {
>   return messages[type];
> }
> ```
>
> What is the value of `type`? We don't know! We could find out, by writing `console.log(type)` and running the code, but we can't tell from looking at the code alone. We need to *resolve* the variable, since the variable itself (`type`) doesn't tell us anything.
>
> The square brackets allow us to resolve the variable. And that's the big difference.
