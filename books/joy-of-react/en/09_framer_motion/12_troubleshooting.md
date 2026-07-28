# Troubleshooting

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/06-troubleshooting

When working with layout animations, there are tons of little gotchas and common issues. This lesson is essentially a big list of things you can try, if your layout animation isn't doing what you expect.

## Stretched/warped text

To prevent text from stretching or warping, wrap nested elements in their own Motion component, setting `layout` to `"position"`:

```jsx
<motion.div layout={true}>
  <motion.p layout="position">
    Hello world!
  </motion.p>
</motion.div>
```

## Text snapping on start

If the text “snaps” to a new position at the start of the transition, it's likely because the characters themselves are shifting around in their DOM rectangle. Use CSS to shrinkwrap the DOM node around the characters:

```jsx
<div
  style={{
    display: 'flex',
    justifyContent: 'center',
  }}
>
  <motion.p>
    Centered text
  </motion.p>
</div>
```

(I'm using an inline style here so that it all fits in the same snippet. You can apply these styles however you typically write CSS!)

## Jiggling elements

If elements appear to dance or jiggle, make sure that any nested motion components use the same `transition` settings:

```jsx
<motion.div
  transition={CUSTOM_SPRING}
>
  <motion.p
    transition={CUSTOM_SPRING}
  >
    Centered text
  </motion.p>
</motion.div>

const CUSTOM_SPRING = {
  type: 'spring',
  stiffness: 300,
  damping: 45,
}
```

## Twitchy corners

If the corners appear to twitch during an animation, make sure you're specifying the `borderRadius` explicitly, using `initial`:

```jsx
<motion.div
  initial={{
    borderRadius: 32,
  }}
/>
```

You can also do the same thing with `boxShadow`, though it only works with a single shadow.

## Teleporting elements

For shared layout animations that seem to teleport around, try wrapping all related elements in a `LayoutGroup` element:

```jsx
<LayoutGroup>
  <div>
    {someCondition && <motion.div layoutId="some-val" />}
  </div>
  {!someCondition && <motion.div layoutId="some-val" />}
</LayoutGroup>
```

## Disappearing elements

If elements appear to blink out of existence during a shared layout animation, make sure you're using the *same value* for `layoutId` and `key`:

```jsx
<motion.div
  layoutId={layoutId}
  key={layoutId} // Not `index` or something else!
/>
```

## Invalid layout IDs

When setting the `layoutId` prop, make sure it's a truthy value (and not `0` or `''`):

```jsx
<motion.div
  layoutId={`${uniqueId}-${index}`}
/>
```

## Other issues

In addition to these gotchas that we've covered, here are some more you might wish to research further, in your own endeavours with Motion:

- If the element doesn't seem to be animating at all, make sure the element isn't set to
  
  display: inline
  
  . If you're animating a
  
  <span>
  
  ,
  
  <a>
  
  , or other inline element, you'll need to set
  
  display: block
  
  so that it can be transformed.
- If a layout animation is happening when it
  
  shouldn't
  
  be (eg. when a different part of the DOM changes), you can use
  
  layoutRoot
  
  to ignore certain changes.

Check out the full [Troubleshooting Guide](https://motion.dev/docs/react-layout-animations#troubleshooting) in the Motion docs.
