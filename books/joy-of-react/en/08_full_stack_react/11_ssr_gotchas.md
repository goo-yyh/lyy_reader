# SSR Gotchas

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/03.05-ssr-gotchas

Alright, let's talk about one of the biggest gotchas with server-side rendering.

Earlier in the course, we saw how we can [persist state in localStorage](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.02-initial-effect-exercises). For example:

```js
'use client';

function Counter() {
  const [count, setCount] = React.useState(() => {
    return Number(
      window.localStorage.getItem('saved-count') ||
      0
    );
  });

  React.useEffect(() => {
    window.localStorage.setItem('saved-count', count);
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

This works fine in a client-side-rendered app (eg. with Parcel), but it blows up when we do this sort of thing in a Client Component in Next, or any other SSR framework.

**Do you see the problem?** If not, spend a moment or two thinking about it. Why might this break if we try to run this code on the server?

> A hint?
>
> If you're not sure what the problem is, I'll give you a hint, by showing you what the error message would be.
>
> Here it is:
>

>
> ReferenceError: window is not defined

In order to initialize the `count` state variable during the first render, we run the following code:

```js
window.localStorage.getItem('saved-count');
```

**Here's the problem:** There is no `window` object on the server.

It's a bit weird to think about, but when we server-side-render a React component, that first render happens in a “headless” environment. In Node.js, there is no browser window. There is no DOM.

And even if Node.js did have a fake `window` object, `window.localStorage` is designed to read/write data *on the user's device.* Our Node.js server can't possibly know which value is saved locally on the user's phone or computer!

As a result, Node.js won't be able to complete the server-side render, and it'll serve up a blank HTML file. We've lost all the benefits of SSR!

This is one of two very common footguns? with Server Side Rendering:

1. Trying to access “browser stuff” on the server.
2. Hydration mismatches.

Let's get some hands-on practice with this stuff. I've created a Next project with this problematic code:

- Download from Github
- Work on CodeSandbox

When you try to run a development server, you should see an error in the terminal:

![Screenshot of a terminal showing a Reference Error: window is not defined](../../images/08_full_stack_react_11_01_screenshot_of_a_terminal_showing_a_reference_error_window_is_not_defined.png)

**Spend a few moments seeing if you can fix this problem.** You may run into additional confusing errors. That's OK! I'll explain everything in the video below, but my explanation will be clearer and more memorable if you take 5-10 minutes to experiment first.

After you've taken a few moments to experiment, check out this video, where we'll explore the issue in depth:

Video Summary

We see the `window is not defined` error in the console. In the browser, however, everything seems fine. We can interact with the button, and the saved `count` variable even persists across page refreshes.

If we disable JS, though, we see the problem: the initial HTML file is empty! An error on the server means that the SSR failed, and so we lose all the benefits of server-side rendering.

How can we fix the problem? It's intuitive to think that the solution should look something like this:

```jsx
function Counter() {
  const [count, setCount] = React.useState(() => {
    if (typeof window === 'undefined') {
      return 0;
    }

    return Number(
      window.localStorage.getItem('saved-count') || 0
    );
  });

  // ✂️ The rest unchanged
}
```

On the server, `window` is undefined, while on the client, `window` is a JavaScript object. If the server is tripping over that `window.localStorage.getItem` call, it seems logical that we could solve the problem by skipping that chunk of work on the server.

Unfortunately, this leads to a new error, this time in the browser:

Error: Text content does not match server-rendered HTML.

Warning: Text content did not match. Server: "0" Client: "4"

(There's also a second error, but it's a more generic version of the same thing. We can ignore it.)

This is known as a *hydration mismatch*, and it's one of the most common stumbling blocks with server-side rendering.

**Here's the problem:** when this code runs on the server, we generate the following markup:

```html
<button>
  Count: 0
</button>
```

On the client, we generate a sketch during hydration, and that sketch looks like this:

```html
<button>
  Count: 4
</button>
```

(It's `4` here because that was the value stored in my localStorage. It could be any number, depending on the saved value.)

During hydration, React creates a sketch of the DOM structure, and then tries to “fit” it onto the real DOM:

Static

Interactive

Hydration is different from a typical re-render. In a re-render, React does a reconciliation, trying to find any differences between the before/after sketches. With hydration, however, React assumes that the sketch *perfectly matches* the server-generated DOM. It's not looking to find and fix any discrepancies.

Now, somewhat miraculously, it can *sometimes* bend the DOM into the shape of the hydration sketch. Here's a new visualization demonstrating this:

Static

Interactive

This is far from fool-proof, however. Every now and then, React gets it wrong, and *totally breaks the layout*.

This happened to me a few years ago on my blog:

![Screenshot of my blog, with the elements all jumbled up like a Picasso painting](../../images/08_full_stack_react_11_02_screenshot_of_my_blog_with_the_elements_all_jumbled_up_like_a_picasso_painting.png)

By default, hydration mismatches are really hard to troubleshoot and fix. To prevent this from being a major headache, React will explicitly throw an error when a hydration mismatch occurs.

**Here's the golden rule:** The first render needs to produce the *exact same markup* on the server and on the client. The SSR'ed HTML should be the same as the hydration sketch.

Alright, let's consider how to fix this for our `Counter` example.

We can't access `localStorage` on the server, and so we can't possibly know what the saved value is. As a result, the first render needs to assume that the `count` should be `0`:

```js
// Always initialize `count` to 0:
const [count, setCount] = React.useState(0);
```

When we do this, we solve the original ReferenceError as well as the hydration mismatch, but we've broken the core functionality: we aren't restoring from localStorage!

Let's add an effect that takes care of this:

```jsx
React.useEffect(() => {
  const savedValue =
    window.localStorage.getItem('saved-count');

  if (savedValue === null) {
    return;
  }

  setCount(Number(savedValue));
}, []);
```

This effect has no dependencies, and so it only runs after the first render.

If `saved-count` exists, we'll convert it to a number (all `localStorage` values are strings, like `"4"`), and set it into state.

This works because **effects only run on the client.** During SSR, none of the code inside `useEffect` runs.

There's still some work to do in terms of UX, but this is the fundamental strategy when it comes to hydration mismatches:

- Ensure that the server-generated HTML is identical to the hydration sketch
- Immediately after the first render, perform whatever work is required on the client to update the UI (eg. read from localStorage).

> Video skipped.

Here's the new “Hydration visualization” showing what happens when there's a mismatch:

Static

Interactive

(This visualization shows the best-case scenario, where React is able to bend the DOM into the right shape; this isn't always the case, however!)

> We're not done yet!
>
> In this video, we solve the most-immediate problem, **but our solution isn't yet ready for prime-time!**
>
> Be sure to continue on with this lesson, where we explore a “two-pass” approach that is much more robust and production-ready.
