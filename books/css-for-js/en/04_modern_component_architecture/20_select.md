# Select

Source: https://courses.joshwcomeau.com/css-for-js/03-components/19-workshop-select

Next up in the roster, a `Select` component.

> A helpful hint
>
> The most challenging part of this exercise is that `<select>` tags have a built-in chevron. In order to use the `<Icon>` that has been provided, we need to somehow hide this default character!
>
> Read on for a hint:
>

>
> As we learned [in Module 2](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/18-hidden-content#opacity), the `opacity` property allows us to make an element invisible. Unlike `display: none`, however, the element isn't removed from the DOM. We can still focus and click the element, as if it was visible!
>
> And so: one possible solution is to make the native `<select>` element invisible with `opacity`, and stack it in front of our custom UI, so that it still receives clicks.

> Video skipped.

[View the solution code on Github](https://github.com/css-for-js/mini-component-library/blob/solution/src/components/Select/Select.js)

> An important correction
>
> In the video, I left out a pretty important declaration:
>
> ```js
> const NativeSelect = styled.select`
>   position: absolute;
>   top: 0;
>   left: 0;
>   width: 100%;
>   height: 100%;
>   opacity: 0;
>   appearance: none;
> `;
> ```
>
> In Safari, `<select>` tags have a default height, one which can't be overridden with the `height` property. The `appearance` property removes this restriction.
>
> If not using a CSS preprocessor, you may wish to use `-webkit-appearance` instead of `appearance`. The `appearance` property is [supported in Safari 15.4+](https://caniuse.com/css-appearance), but there's still lots of folks on older versions of Safari.

Some important highlights from this video:

## The sweet spot

Generally, developers pick one of two strategies when it comes to styling the `<select>` element / creating a single-select input:

1. Take the native
  
  <select>
  
  element and style it, acknowledging that certain things (eg. the icon) can't be customized and will vary by platform
2. Build it entirely from scratch, a daunting challenge when considering mobile devices and accessibility

For inputs like `<select>` and `<input type="file">`, a third option exists: we can keep the native input, but set it to be invisible. We can create whatever presentation we want, and when the user clicks the form control, the real input will become activated, preserving the great cross-platform, accessible UX that these elements bring.

## The adjacent sibling combinator

CSS offers a method to style elements based on their siblings: [the adjacent sibling combinator](https://developer.mozilla.org/en-US/docs/Web/CSS/Adjacent_sibling_combinator).

This allows us to style our presentational element when the real element is focused:

```jsx
const NativeSelect = styled.select`
  /* styles */
`;

const PresentationalBit = styled.div`
  ${NativeSelect}:focus + & {
    outline: 1px dotted #212121;
    outline: 5px auto -webkit-focus-ring-color;
  }

  ${NativeSelect}:hover + & {
    color: ${COLORS.black};
  }
`;
```

Note that we still follow the same best practices when it comes to keeping a single source of styles; all of the styles that affect `PresentationalBit` are still stored within the relevant styled element.

There is also the [*general* sibling combinator (~)](https://developer.mozilla.org/en-US/docs/Web/CSS/General_sibling_combinator), which works much the same way but doesn't require elements be directly adjacent.

(Lastly, the order matters: `div ~ p` will only affect `p` tags coming *after* `div` tags.)

> Restyling the native select
>
> Several students have written in, saying they found a way to achieve the design without hiding the native `<select>`.
>
> By applying `appearance: none`, the default chevron is stripped away. We can then include our own `<Icon>` component, and make it absolutely-positioned to sit in front of the `<select>`.
>
> This approach works, but there are some gotchas to be aware of:
>
> - Because the
>
>   <Icon>
>
>   is sitting
>
>   in front
>
>   of the
>
>   <select>
>
>   , it has the potential to block clicks, if the user happens to click right where the icon is. We can fix this by applying
>
>   pointer-events: none
>
>   . We'll learn more about this property in
>
>   Module 9
>
>   .
> - Because the
>
>   <select>
>
>   is being used for layout calculations, it will stretch based on the length of the longest option (rather than dynamically resizing based on the currently-selected option). This isn't necessarily a problem, but it's something to be aware of.
> - appearance
>
>   has pretty good browser support, though it's missing Internet Explorer. If you're not using a preprocessor, you'll want to include the
>
>   -webkit-appearance
>
>   property as well, to pull the browser support
>
>   from ~88% to ~98%
>
>   .
>
> But yeah, this is an absolutely valid solution to the problem!
