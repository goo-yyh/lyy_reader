# Pointer Events

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/07-pointer-events

When you send a tweet on Twitter, a little toast notification lets you know that it was successful. It also creates an invisible barrier:

If we dig into the code, we'll discover the problem: that small blue toast notification is housed in a much larger container:

![annotated diagram of Twitter's 'tweet success' message](../../images/10_little_big_details_27_01_annotated_diagram_of_twitter_s_tweet_success_message.png)

Now, we *could* solve this problem by updating the structure to not *need* a big honking parent container. Using fixed positioning and the [auto-margin trick](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/03-centering-trick), we could add the toast element without a larger invisible parent:

But what if we couldn't? What if we *needed* a parent, so that we could use CSS Grid to set up a complex layout of floating elements?

That's where the magic of pointer events comes in.

> Browser support
>
> `pointer-events` has [magnificent browser support](https://caniuse.com/pointer-events) — all modern browsers, plus IE11.

## Disabling pointer events

The `pointer-events` property allows us to set an element to be a hologram: you can see it, but you can't touch it.

Try clicking this button to see what I mean:

```html
<style>
  button {
    pointer-events: none;
  }
</style>

<button>
  Try clicking me!
</button>
```

We can still focus the button using the keyboard, and we can still select the text in some browsers. But we can't trigger a click event on it. Clicks pass right through.

Here's the really wild thing, though: **we can ‘undo’ pointer-events in descendants!**

We can set a parent to ignore pointer-events, but then restore the default value (`auto`) to a child. The child will support clicks/taps, but the parent won't.

Let's use this delightful behavior to our advantage in our toast-notification problem:

```html
<style>
  .toast-wrapper {
    pointer-events: none;
  }
  
  .toast {
    pointer-events: auto;
  }
</style>

<button class="random">
  Random button
</button>

<div class="toast-wrapper">
  <div class="toast">
    Your tweet was sent.
  </div>
</div>
```

The `.toast-wrapper` will ignore clicks, so that we can click the `.random` button behind it. But its child, `.toast` will happily accept pointer interactions.

Being able to selectively ignore clicks *without* locking anything in for the element's descendants is a pretty wild super-power. This trick has gotten me out of a few jams now.
