# Optical Alignment

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/09-optical-alignment

Let's suppose we have a heading inside a container with 32px of padding:

This box has even padding, 32px on each side. But if we actually measure it, we'll discover that the padding is far from symmetrical:

![The results above showing the measurements](../../images/10_little_big_details_33_01_the_results_above_showing_the_measurements.png)

Why is there so much extra padding on top??

It's because we're not measuring from the container to the characters themselves. We're measuring to the *text selection box*:

![The results above showing the measurements](../../images/10_little_big_details_33_02_the_results_above_showing_the_measurements.png)

This is unfortunate, because it means that if we use symmetrical padding, our element will *appear* misaligned!

Instead of aligning things based on the mathematical values, we should align things based on their *perceived symmetry*. This is known as **optical alignment.**

We've touched on optical alignment a bit in this course already. In this lesson, we're going to go deeper, learn why this is an issue, and see how to solve for it.

## Translating designs

To understand why this is an issue, we need to consider how typography is rendered in design software like Figma.

Here's the same text, at the same size, rendered in Figma:

![](../../images/10_little_big_details_33_03_figma_leading.png)

In design software, text nodes will have a *tiny* amount of space around them (the reason there's more space along the bottom is for letters that descend, like `j` or `p`).

This is why our implementation won't quite look right even if we use the *exact same values* that we see listed in Figma! The numbers can't be trusted, because typography is handled differently between design software and the web.

We'll explore in this video:

> Video skipped.

Learn more about measuring distances on-screen with my Treasure Trove entry, [“Measuring Pixels”](https://courses.joshwcomeau.com/css-for-js/treasure-trove/008-pixel-measurement).

## Reconciling optical alignment and design tokens

It's common in modern design systems to use space tokens which correspond to specific pixel/rem values.

To use Tailwind as an example: Instead of applying a pixel value for padding, you typically use utility classes:

- p-1
  
  : 0.25rem
- p-2
  
  : 0.5rem
- p-3
  
  : 0.75rem
- p-4
  
  : 1rem
- p-5
  
  : 1.25rem
- …And so on

The goal with these spacing systems is to ensure consistent spacing across an application, so that every possible space is selected from a finite scale. This would be great *if* spacing on the web was internally consistent. But as we've seen, it isn't.

Ironically, by exclusively selecting values from a spacing system like this, you're ensuring that your app will have inconsistent spacing.

If spacing is important to you, your only real choice is to step outside the scale and apply bespoke spacing when necessary.

> Future solutions
>
> This is a Known Problem, one that is currently being worked on.
>
> The drafted `text-box-trim` and `text-box-edge` properties will allow us to remove this extra vertical space, to more closely approximate how text is laid out in design software (and, frankly, everywhere that isn't the web).
>
> Unfortunately, it's still very early days; it [hasn't been implemented in any browsers](https://caniuse.com/css-text-box-trim).
>
> For now, we'll need to tackle this the hard way.

## Utility components

For shifting individual elements around, like the number in the notification badge, I created a utility component:

```jsx
function ShiftBy({
  x = 0,
  y = 0,
  children,
  as = "div",
  style = {},
  ...delegated
}) {
  const Element = as;

  return (
    <Element
      style={{
        ...style,
        transform: `translate(${x}px, ${y}px)`,
      }}
      {...delegated}
    >
      {children}
    </Element>
  );
}
```

This component is used like this:

```jsx
<Notifications>
  <ShiftBy y={1}>
    {numOfNotifications}
  </ShiftBy>
</Notifications>
```

Having a utility component makes it easy to make quick adjustments for optical alignment.

In cases where we need to cancel some padding, like the "Hello World" heading example, we should use negative margin instead of `transform: translate`. This component could be updated to support either transforms or negative margins to make it even more useful!*

## Pixel perfection

I published a blog post all about optical alignment and pixel-perfect implementations. It builds on the ideas discussed in this lesson.

Read it here: “[Chasing the Pixel-Perfect Dream](https://www.joshwcomeau.com/css/pixel-perfection/)”.
