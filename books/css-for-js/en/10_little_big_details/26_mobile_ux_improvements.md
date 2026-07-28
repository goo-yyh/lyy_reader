# Mobile UX Improvements

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/06-mobile-ux

Mobile browsers are remarkably similar to their desktop counterparts, considering they’re running in totally different contexts. But there are some differences that we need to be aware of.

In this lesson, we'll look at some specific usability improvements for mobile devices.

## Tap rectangles and text selection

When tapping an interactive element on mobile devices, the browser will flash a "tap rectangle" briefly.

For example, here's what happens when we tap the 3D button explored [earlier in the course](https://courses.joshwcomeau.com/css-for-js/08-animations/10-action-driven-animation#pushable-button):

Notice the grey rectangle that flashes quickly? The color varies between iOS and Android, but the effect is constant.

Why does it do this? Well, the box can serve as helpful feedback, to confirm that you've successfully tapped an interactive element. But our button offers plenty of feedback as-is, so we don't need it in this case.

We can remove it with this declaration:

```css
.pushable {
  -webkit-tap-highlight-color: transparent;
}
```

One more thing: on iOS, if the button is held down for a second, the phone will try and select the text within the button:

The `user-select` property allows us to set an element to be unselectable:

```css
.pushable {
  user-select: none;
}
```

**With great power comes great responsibility.** We should exercise great caution when disabling browser features meant to improve usability! In this case, I feel pretty confident that we are *improving* the experience, not degrading it, but these properties should be used extremely conservatively.

## Increasing target sizes

As we talked about in [Module 5](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/06-other-queries), there are several categories of input devices:

- “fine” pointers, like a mouse or trackpad
- “coarse” pointers, like a finger on a touchscreen or a gesture in front of a Kinect
- non-pointer devices, like the keyboard

It's hard to be precise with a coarse pointer. Given that mobile users typically use a touchscreen with a finger, we need to ensure that our interactive elements have a large tappable area.

Apple recommends a minimum tap target size of 44 pixels by 44 pixels. This is a minimum, though; it's better to overshoot this target.

Here's a little trade secret, though: **this doesn't mean that we have to make everything visually bigger.**

Consider this example:

Our button has a pseudo-element that extends outwards by 8px in every direction. Our button may only be 32px tall, but the tap target size is 48px:

![Highlighted button showing tap target](../../images/10_little_big_details_26_01_highlighted_button_showing_tap_target.png)

Here's how this works:

1. Make sure the link/button is a containing block for positioned elements by setting
  
  position: relative
  
  (assuming it's not already being set!)
2. Add a child pseudo-element, and make it absolutely-positioned.
3. Set
  
  top
  
  /
  
  left
  
  /
  
  right
  
  /
  
  bottom
  
  to a negative value, so that it extends outwards.

This trick allows us to increase the size of the tap target without affecting the design, which can be indispensable in some situations.

> Automatically calculating tap targets
>
> Is there a way to abstract away this calculation, so that our pseudoelements automatically become at least 44px by 44px?
>
> Discord user Kevin (@third774) came up with a rather clever way to do this, using `calc`:
>

>
> That's one heck of a `calc` equation! Let's explain it by working through an example.
>
> Suppose our button is 60px by 24px.
>
> For `left`, the width is 60px, so the `calc` equation becomes `(60px - 44px) / 2`, which equals 8px. We then plug that value into the `min` function, `min(0px, 8px)`, and it gets clamped to 0. We're left with `left: 0px`.
>
> For `top`, however, the height is only 24px, so the `calc` equation fills in like this: `(24px - 44px) / 2`, resolving to `-10px`. The `min` function chooses -10px, since it's smaller than 0. So the final value is `top: -10px`.
>
> Essentially, we're figuring out the difference between our minimum size (44px) and the element's actual size. If that value is negative, we apply half of that amount to both sides (top and bottom, or left and right).
>
> This solution is very clever. Maybe a bit *too* clever, depending on how comfortable/enthusiastic your team is about CSS! It goes to show how powerful modern CSS can be.
>
> [Check out Kevin's original Codepen](https://codepen.io/third774/pen/XWgXZRY)
