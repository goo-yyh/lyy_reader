# Mutation Bugs

Consider a minimal version of a gradient generator:

![Screenshot of a gradient that fades from yellow to red. Underneath, there are color inputs for the two colors.](../../images/02_state_18_01_screenshot_of_a_gradient_that_fades_from_yellow_to_red_underneath_there_are_colo.png)

Unfortunately, the code we start with doesn’t work. We can change the colors, but the gradient doesn’t update.

Here’s the code:

```jsx
function App() {
  const [colors, setColors] = React.useState([
    '#FFD500',
    '#FF0040',
  ]);

  const colorStops = colors.join(', ');
  const backgroundImage = `linear-gradient(${colorStops})`;

  return (
    <>
      <div
        className="gradient-preview"
        style={{
          backgroundImage,
        }}
      />

      <form>
        {colors.map((color, index) => {
          const colorId = `color-${index}`;

          return (
            <div key={colorId} className="color-row">
              <label htmlFor={colorId}>
                Color {index + 1}:
              </label>
              <input
                id={colorId}
                type="color"
                value={color}
                onChange={event => {
                  colors[index] = event.target.value;

                  setColors(colors);
                }}
              />
            </div>
          );
        })}
      </form>
    </>
  );
}
```

The problem is that we’re *mutating* the `colors` array.

Assignment makes a variable refer to a value. Mutation changes an existing object or array in place. React state must be updated with a new value so that React can detect the change; the [Assignment vs. Mutation reference](../12_javascript_primer/14_assignment_vs_mutation.md) explores this distinction in more depth.

The solution to this problem is to update our `onChange` function so that we’re always generating a new array:

```jsx
<input
  id={colorId}
  type="color"
  value={color}
  onChange={event => {
    const nextColors = [...colors];
    nextColors[index] = event.target.value;

    setColors(nextColors);
  }}
/>
```

## Complete solution

> ```jsx
> import React from 'react';
>
> function App() {
>   const [colors, setColors] = React.useState([
>     '#FFD500',
>     '#FF0040',
>   ]);
>
>   const colorStops = colors.join(', ');
>   const backgroundImage = `linear-gradient(${colorStops})`;
>
>   return (
>     <>
>       <div
>         className="gradient-preview"
>         style={{
>           backgroundImage,
>         }}
>       />
>
>       <form>
>         {colors.map((color, index) => {
>           const colorId = `color-${index}`;
>
>           return (
>             <div key={colorId} className="color-row">
>               <label htmlFor={colorId}>
>                 Color {index + 1}:
>               </label>
>               <input
>                 id={colorId}
>                 type="color"
>                 value={color}
>                 onChange={event => {
>                   const nextColors = [...colors];
>                   nextColors[index] = event.target.value;
>
>                   setColors(nextColors);
>                 }}
>               />
>             </div>
>           );
>         })}
>       </form>
>     </>
>   );
> }
>
> export default App;
> ```

> Tricky business
>
> This section covers advanced topics involving mutation and object references. The key distinction is between assigning a new value and mutating an existing object in place.
>
> For another visual explanation, see Dave Ceddia's [A Visual Guide to References in JavaScript](https://daveceddia.com/javascript-references/).
>
> [Immer](https://www.npmjs.com/package/immer), introduced later, provides a draft-based API that lets us write mutation-style code while still producing immutable updates.

## Never mutate React state (even when it seems to work)

In the solution above, the order of operations was:

1. Create a new array
2. Modify that new array
3. Set the new array into state

You might be wondering: is it OK to flip the order of the first two steps? What if we modify the array, then clone it? Like this:

```jsx
<input
  onChange={event => {
    // Mutate the array:
    colors[index] = event.target.value;

    // Create a new copy, and set it into state:
    setColors([...colors]);
  }}
/>
```

This may appear to work: mutate the existing array, then copy it immediately before calling `setColors` so React receives a new outer reference.

**Here's the problem:** By doing it this way, we're modifying the values held in React state. React *really* doesn't expect us to do this, and there are no guardrails in place to warn us if we try.

You might get away doing this once, but if you make a habit of it, you'll likely start encountering weird / glitchy behaviour. Maybe a random part of the page won't update when it's supposed to. Or maybe the DOM structure will get shuffled, teleporting an element so that it sits in a totally different DOM container.

**These bugs are really hard to diagnose and fix.** You'll save yourself a whole lot of trouble if you do your best to avoid mutating React state.

## But isn't this inefficient?

Some students have asked: isn't it inefficient to be creating brand-new arrays on every single change? Wouldn't it be much more performant to mutate the existing array instead?

When it comes to React state, there is no choice; we *need* to produce a new array whenever the state changes.

**Fortunately, though, this isn't an issue.** Cloning an array is an *incredibly* quick operation.

I decided to time it, to see how long it actually takes:

```jsx
<input
  id={colorId}
  type="color"
  value={color}
  onChange={event => {
    console.time('perf-check')

    const nextColors = [...colors];
    nextColors[index] = event.target.value;

    console.timeEnd('perf-check')

    setColors(nextColors);
  }}
/>
```

`console.time` is a utility built into browsers which allows us to measure the amount of time that passes between the initial `console.time` call and the `console.timeEnd` call. The value we’re passing (`'perf-check'`) is a name we provide for this particular timer (this allows us to run multiple timers simultaneously).

**And what are the results?** When I test this code on my Macbook Pro, it takes approximately 0.02 milliseconds (1/50,000th of a second).

Let's make it worse. What if we do the same work *a thousand times*?

```jsx
<input
  id={colorId}
  type="color"
  value={color}
  onChange={event => {
    console.time('perf-check')

    let nextColors;
    for (let i = 0; i < 1000; i++) {
      nextColors = [...colors];
      nextColors[index] = event.target.value;
    }

    console.timeEnd('perf-check')

    setColors(nextColors);
  }}
/>
```

This work takes between 0.2ms and 0.3ms. It’s not 1000 times slower, presumably because the browser has ways to optimize this sort of work.

**Hang on, though:** my expensive Apple laptop is significantly more powerful than a typical computer. How does it perform on lower-end hardware?

I repeated the test on my Acer NX TravelMate laptop, an Intel Celeron device which costs less than US$150 when I purchased it new, several years ago. On this machine, this work takes around 2 milliseconds.

To put these numbers into perspective, an average human blink lasts ~100 milliseconds. If something takes less than 100 milliseconds, we generally perceive it as instantaneous. And so, even when we do 1000x more work than is actually necessary, we’re still nowhere near a perceptible amount of time.

To be fair, it does depend on the size of the array. If we had a million items in the array, that might be a different story. But we generally don't work with enormous data sets on the front-end, since it would take too long to transfer that much data over the network, and low-end devices wouldn't have the memory to hold it all. Iteration speed is rarely the limiting factor on the front-end.

It's a good idea to test our intuition with this stuff. If you ever find yourself wondering whether a chunk of code is slow or not, **give it a quick test and see for yourself!**

I've done these sorts of tests a lot, and I've really come to appreciate how ⚡️ blazing fast ⚡️ modern JS engines are, even on lower-end devices. When it comes to front-end performance, we have bigger things to worry about than this stuff. We'll talk more about performance later in this course.
