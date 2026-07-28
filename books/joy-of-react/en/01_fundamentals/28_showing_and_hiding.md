# Showing and Hiding

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/07.04-vs-hiding

In the examples we've seen so far, our strategy has been to selectively add or remove a chunk of markup to the page.

There *is* another way to solve this problem, however. Depending on your background, you might be much more familiar/comfortable with this method.

Instead of adding and removing whole HTML elements, we can toggle their visibility using CSS.

Here's what this looks like in React:

```jsx
function Friend({ name, isOnline }) {
  const style = isOnline
    ? undefined
    : { display: 'none' };

  return (
    <li>
      <div
        className="green-dot"
        style={style}
      />
      {name}
    </li>
  );
}
```

If the friend is online, `style` will be `undefined`, and will have no effect. The green dot will be shown.

If the friend is offline, the green dot will have `display: none` applied, effectively removing it from the UI.

> Inline styles?
>
> I'm using an inline style here to set `display: none` because it's the most straightforward way to demonstrate the concept.
>
> There are lots of different ways to apply this CSS declaration, including using a CSS class or using a CSS-in-JS solution. Ultimately, all of these options are just different roads to the same place, and can be used interchangeably in this situation.
>
> We'll talk more about CSS soon!

## Comparing approaches

Alright, so we can either conditionally render the element, using the JS operators we've seen, or we can apply some CSS to show/hide the element. Which approach is best?

Well, from a usability perspective, it doesn't make any difference. Elements hidden with `display: none` are functionally removed from the page. This is true visually, and it's also true in terms of keyboard navigation and screen-reader support.

There are some interesting performance differences, though.

DOM nodes consume memory just by existing, and that memory will be consumed whether or not they're visible to the user. In a large application with lots of DOM nodes, it can be beneficial to use conditional rendering, to reduce the number of DOM nodes at any given time, and lower the amount of memory consumed.

On the other hand, adding a brand-new DOM node to the page is a much slower task than toggling a CSS property. If the user is toggling the content on and off (eg. expanding an accordion menu), it *could* be faster to use the `display` property.

That said, in most cases, the differences are so small that it doesn't really matter.

**Here's what I suggest:** use conditional rendering by default. Test your applications on low-end devices. If you notice that a particular transition feels laggy, experiment with alternative approaches to see if you can improve the experience.

This is one of those situations where it's very easy to fall into the “premature optimization” trap. Watch out for it!
