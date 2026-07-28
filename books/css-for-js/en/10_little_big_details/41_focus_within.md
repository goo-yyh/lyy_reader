# Focus Within

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/11.02-focus-within

Using child selectors, it's possible to style a descendant when an ancestor is focused:

This is a pattern we've seen a few times in this course; when a parent has a hover/focus/active state, apply some CSS to a child.

But what if we wanted to do the opposite? What if we wanted to apply a style to the *parent* when a *child* is focused?

Put down that JavaScript, we can solve this with CSS now, using the `:focus-within` pseudoclass!

> Browser support
>
> `:focus-within` has [very good browser support](https://caniuse.com/?search=focus-within): it's supported in all modern desktop and mobile browsers. It isn't supported in Internet Explorer.
>
> Friendly reminder: if you're using Safari or macOS Firefox, tab navigation skips links by default. You can change this behaviour in System Preferences. For more information, check out this article: [No, Tabbing Is Not Broken](https://www.scottohara.me/blog/2014/10/03/link-tabbing-firefox-osx.html).

## In practice

The most common use case for `:focus-within` is forms:

```html
<style>
  form {
    transform: translateY(0px);
    filter: drop-shadow(
      1px 2px 4px hsl(0deg 0% 0% / 0.2)
    );
    transition:
      filter 300ms, transform 300ms;
    will-change: transform;
  }
  
  form:focus-within {
    transform: translateY(-4px);
    filter: drop-shadow(
      2px 4px 16px hsl(0deg 0% 0% / 0.2)
    );
  }
</style>

<form>
  <div class="row">
    <label for="full-name">
      Name:
    </label>
    <input
      id="full-name"
      type="text"
      placeholder="Jane Doe"
    />
  </div>
  <div class="row">
    <label for="email">
      Email Address:
    </label>
    <input
      id="email"
      type="email"
      placeholder="jane@domain.com"
    />
  </div>
  <button>Submit</button>
</form>
```

In this example, we apply some CSS to the parent `<form>` tag whenever any of its descendants are focused. We're increasing the prominence of the shadow, and simulating a page lift with a vertical translate (it would be more realistic to use `transform: scale(1.1)`, but scaled text looks funky on some displays).

Unfortunately, there are no equivalents for other states (eg. `:hover-within`).
