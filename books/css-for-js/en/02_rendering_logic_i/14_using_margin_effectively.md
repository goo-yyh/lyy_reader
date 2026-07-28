# Using Margin Effectively

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/14-best-practices

Now that you've seen how hairy margin collapse can get, you may wonder: why use margin at all, if it has so many footguns??

In fact, a growing trend amongst JavaScript developers is to forego margin altogether, and use a combination of padding and layout components instead. Max Stoiber, co-creator of styled-components, has written about how [margin is harmful](https://mxstbr.com/thoughts/margin/).

I personally really like this idea, but I also want to acknowledge that it isn't possible for most folks. Unless you're starting a brand-new project, and the entire team is onboard, you'll be stuck with margin. You need to learn how to use it effectively because most of the front-end world relies on it.

![Cute illustration of a gluestick](../../images/02_rendering_logic_i_14_01_cute_illustration_of_a_gluestick.png)

## Margin is like glue

I really like this quote by Heydon Pickering:

> Margin is like putting glue on something before you’ve decided what to stick it to, or if it should be stuck to anything.

I try and avoid putting margin on something at the component boundary. For example, let's say we have a `VideoClip` component:

```jsx
function VideoClip({ src }) {
  return (
    <video
      src={src}
      style={{ margin: 32 }}
    />
  );
}
```

You might be imagining embedding this video in a blog post, and you know you'll want some space around it... but applying margin in this way is gluing the component without knowing where you'll stick it.

You might be saying “But no, I know where I want to stick it! In the blog post!”. And that's fine for bespoke, one-off components… but `VideoClip` sounds generic and reusable. I might want to use it in lots of different places, and those places might have different spacing requirements.

For reusable components, we want them to be as *unopinionated* as possible. Because next week, you may want to create a `VideoStrip` component that lines up several video clips without any gap, and now you have a problem, because the same component needs different amounts of margin in different situations.

**There are a couple of solutions to this.** One option is to allow components like `VideoClip` to accept a `className` prop, so that we can supply the correct amount of `margin` whenever we use this component. We’ll talk more about this strategy [in Module 3](https://courses.joshwcomeau.com/css-for-js/03-components/14-escape-hatches).

Another option is to use *layout components.* These are components that are intended to wrap around a group of elements to provide some sort of shared layout. For example, the [Braid design system](https://seek-oss.github.io/braid-design-system/components/Stack) has a `Stack` component that applies vertical spacing between its children:

```jsx
function BlogPost() {
  return (
    <Stack>
      <p>Hello world!</p>
      <VideoClip />
      <p>Yadda yadda yadda</p>
      <SomeEmbeddedThing />
    </Stack>
  )
}
```
