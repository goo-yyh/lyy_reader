# Core React Loop

So, we've seen that when we update a state variable by calling the setter function (`setCount`), the UI gets updated. **But how does this work, exactly?**

This question cuts straight to the core of React. The library, after all, is literally named for how it *reacts* to state changes!

This is a question we're going to keep coming back to, throughout this course, as we build our mental model for how React works. But let's see if we can start answering it!

Let's keep working with our “counter” example:

```jsx
function Counter() {
  const [count, setCount] = React.useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Value: {count}
    </button>
  );
}
```

As a bit of a review, let's talk about what happens when this component is rendered for the first time.

Our `Counter` function returns a bunch of JSX. Let's rewrite it in pure JavaScript, so we can see what's really going on here:

```js
function Counter() {
  const [count, setCount] = React.useState(0);

  return React.createElement(
    'button',
    { onClick: () => setCount(count + 1) },
    'Value: ',
    count
  );
}
```

When this code runs, `React.createElement` produces a React element. Conceptually, its public information looks like this:

```js
{
  type: 'button',
  key: null,
  props: {
    onClick: () => setCount(count + 1),
    children: ['Value: ', 0],
  }
}
```

React elements are opaque descriptions of the UI we want. A real logged element may contain additional internal fields, but application code should not depend on them. This element says that we want a button containing the text “Value: 0”.

We could *visualize* this JavaScript object as the following HTML snippet:

```html
<button>
  Value: 0
</button>
```

Our React element, that JavaScript object, is describing this DOM structure. React takes that description, and turns it into the real thing. It creates a `<button>` DOM node and appends it to the page.

I didn't show the `onClick` handler in this little sketch, but it's very much a part of this process. When React creates and injects the `<button>` DOM node, it attaches our handler function.

**Now, let's think about what happens when this button is clicked.**

The click handler calls `setCount` with `1`. This does not rewrite the `count` variable captured by the current render; it queues an update so the next render can receive the new state.

**Whenever a state variable is updated, it triggers a *re-render*.** Once again, React will call the `Counter` function. This creates a brand-new React element, a new description of the UI we want.

The new React element describes this DOM structure:

```html
<button>
  Value: 1
</button>
```

(I'm showing it here as HTML since it's easier to demonstrate, but really, React deals with JavaScript objects that describe this markup.)

**Each render is like taking a snapshot.** We generate a description that shows what the UI should look like, based on the component's props/state. It's like a photo that captures what things were like at a moment in time.

And so, React has two snapshots:

```html
<button>
  Value: 0
</button>
```

```html
<button>
  Value: 1
</button>
```

The user clicked the button, and this second snapshot was generated. React now has to figure out how to *update* the DOM, so that it matches this latest snapshot.

You know those games where you're shown two slightly-different images, and you have to spot the differences?

![two cartoon images side-by-side, with several subtle differences](../../images/02_state_06_01_two_cartoon_images_side_by_side_with_several_subtle_differences.png)

React essentially has to play this sort of game, hunting for changes between the two snapshots.

This process is known as *reconciliation*. Using fancy optimized algorithms, React figures out what's changed. It sees that the button's text content has changed from "Value: 0" to "Value: 1".

Once React has solved the puzzle and worked out what's different, it will need to *commit* these changes. With surgical precision, it updates the DOM, taking care to only tweak the things that need to be tweaked.

Conceptually, the required host update is as small as changing the affected text node:

```js
textNode.nodeValue = '1';
```

**This is React's core loop:** an update is triggered, React renders a new snapshot, reconciles it with the previous snapshot, and commits the necessary DOM changes.

## Initial mount

When we render the component for the first time, there is no previous snapshot to compare to. And so, React will create all of the necessary DOM nodes from scratch, and inject them into the page.
