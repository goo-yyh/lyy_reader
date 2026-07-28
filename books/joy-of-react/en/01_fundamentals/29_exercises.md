# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/07.05-conditional-exercises

## Supporting screen readers

We've used JavaScript operators to conditionally render a green circle next to online users' names, but there's a problem: what happens when someone visits our application using a screen reader?

> What's a screen reader?
>
> A screen reader is a piece of software that parses the DOM and reads its contents aloud, using a synthetic voice. It's a vital tool used by folks who have poor or no vision (although screen readers are more broadly used by all sorts of people, including those who have dyslexia or other reading disorders).

Let's consider the following DOM structure:

```html
<ul class="friends-list">
  <li class="friend">
    Andrew
  </li>
  <li class="friend">
    <div class="green-dot"></div>
    Beatrice
  </li>
  <li class="friend">
    <div class="green-dot"></div>
    Chen
  </li>
</ul>
```

The trouble is that the `<div class="green-dot">` is semantically meaningless, and so screen readers will ignore it. If someone can't see the screen, they'll have no idea that this random div is meant to signify that someone is online!

How can we make this information available to folks who use a screen reader? Well, there are a number of valid approaches, but my personal favourite is to use some CSS to **visually hide a chunk of text**.

Here's what this looks like, using a custom `VisuallyHidden` component:

```jsx
<p>
  This text is shown normally.
  <VisuallyHidden>
    This text isn't on the screen, but is announced by screen readers.
  </VisuallyHidden>
</p>
```

Your task is to use this component to add the suffix “(Online)” after the names of online users.

**Acceptance Criteria:**

- Users who are online should have the text “(Online)” added after their names.
- The
  
  VisuallyHidden
  
  component should be used to make sure that this text isn't shown visually.
- Users who are offline should not be affected.

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> function Friend({ name, isOnline }) {
>   return (
>     <li className="friend">
>       {isOnline && <div className="green-dot" />}
>       {name}
>       {isOnline && (
>         <VisuallyHidden> (Online)</VisuallyHidden>
>       )}
>     </li>
>   );
> }
> ```

If you'd like to learn more about this component, and see a “souped up” version with the ability to toggle visibility in development mode, check out [the VisuallyHidden snippet](https://www.joshwcomeau.com/snippets/react-components/visually-hidden/) on my blog.

> VisuallyHidden vs. aria-label
>
> You might be wondering: could we solve this problem using the `aria-label` attribute instead?
>
> ```jsx
> function Friend({ name, isOnline }) {
>   return (
>     <li className="friend">
>       {isOnline && (
>         <div
>           className="green-dot"
>           aria-label="(Online)"
>         />
>       )}
>       {name}
>     </li>
>   );
> }
> ```
>
> The `aria-label` attribute is a way to add additional semantic data to our markup. It doesn't affect the visual presentation at all, but assistive tools like screen readers will read it aloud.
>
> **In this particular case, however, we can't use `aria-label`.** This is because `aria-label` only works on certain kinds of elements, like buttons and images. Screen readers will ignore `aria-label` on non-semantic elements like `div`.
>
> Using visually-hidden text also [works better with auto-translation tools](https://adrianroselli.com/2019/11/aria-label-does-not-translate.html); these tools will always translate the text on the page (whether it's hidden with CSS or not), but they don’t always translate `aria-label` values.
>
> As far as I know, there aren’t any cases where `aria-label` is preferred to visually-hidden text by accessibility experts. It’s been a long time since I’ve used `aria-label`, and I would encourage you to avoid it as well!
