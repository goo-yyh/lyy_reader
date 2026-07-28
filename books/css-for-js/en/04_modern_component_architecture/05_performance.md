# Performance

Source: https://courses.joshwcomeau.com/css-for-js/03-components/05-tooling-performance

## (Optional lesson)

When it comes to CSS-in-JS tools like styled-components, a lot of focus has been placed on the performance of these tools, and whether they can be detrimental to the user experience.

This article looks at the current-day performance of styled-components, compared to other solutions. **This is an optional lesson.** Feel free to skip this one if you aren't inherently interested in performance — it's an academic lesson for folks who like this stuff.

---

When we speak about performance, there are two main things we're talking about

1. There is the bundle bloat — the amount of KBs the library adds to your JS bundle.
2. There is the "mount and update speed" — this refers to how long it takes to transform the
  
  styled.whatever
  
  elements into CSS classes, and mount them into the stylesheet. Either on initial mount, or when a dynamic style changes.

Let's look at them in turn.

## Bundle size

styled-components is a pretty tiny module; [it weighs 8.4KB gzipped](https://bundlephobia.com/package/styled-components), as of version 6.3.11 in early 2026. Happily, the bundle size has been getting *smaller*, not bigger, as the tool has evolved!

In my opinion, 8KB is a *very* reasonable price to pay for a library as fully-featured as styled-components.

For context: a large hero image on a news site might be 200KB, or larger. The comparison isn't apples-to-apples, since the browser has to do more work with JS than with binary data like images, but when it comes down to it, I don't think we need to sweat a bundle bump of under 20KB for a core component of our application (after all, React on its own is over 40KB, and Angular 2 weighs in at over 100KB!).

## Mount and update speed

Consider the following code:

```jsx
const Button = styled.button`
  color: red;
`;

ReactDOM.render(
  <Button>Hello World</Button>,
  document.querySelector('#root')
);
```

When this code runs, React will render that `styled.button`, and the styled-components library will have to do a few things:

1. Generate a class name,
  
  .button-abc123
  
  , that holds the associated CSS declarations (in this case,
  
  color: red;
  
  ).
2. Insert that class into the
  
  <head>
  
  of the document, in a
  
  <style>
  
  tag
3. Render a
  
  button
  
  element with the associated class,
  
  <button className="button-abc123">

It repeats this process for every styled component in your application 😱

It sounds like it might take a while, but styled-components has gotten *ridiculously* optimized over the last couple years.

A couple of years ago, I used a benchmarking tool to compare the performance of different CSS solutions. In the main test, “Mount deep tree”, it mounts a tree with over 600 styled components, in a deeply-nested structure:

![Screenshot of a benchmarking tool, showing a very deep tree of styled-components](../../images/04_modern_component_architecture_05_01_screenshot_of_a_benchmarking_tool_showing_a_very_deep_tree_of_styled_components.png)

On my desktop computer, here are the results:

- styled-components: 16.5ms
- Emotion: 17.5ms
- Straight-up inline styles: 28.3ms

Keep in mind, this benchmark renders *600* styled-components on the page at once. That’s a lot! I use styled-components on this course platform, and the page you’re looking at right now only has ~200 styled-component instances. But even with a relatively large number of elements, this work would be done in 16.5ms (roughly 1/20th the time it takes to blink).

The benchmark tool also shows the speed to update dynamic styles, and this speed tends to be even quicker (which makes sense, since updating is usually less work than mounting).

Granted, these numbers will look worse on lower-end hardware and mobile devices. But even if we assume it takes 10 times longer, 165ms. This is still an imperceptibly small amount of time.

> Running your own benchmarks
>
> Unfortunately, the benchmarking tool I used appears to no longer be online, as of September 2025. If you’re reading it in the future, it’s possible that the bug has been fixed.
>
> - Try the benchmark
> - View the benchmark on Github

## Server-side rendering

There's one other *huge* thing we have to talk about: **server-side rendering (SSR).**

If you use a meta-framework like Next.js, Gatsby, Nuxt, or SvelteKit, you're good to go: these tools are server-side-rendered. 👍

In a standard non-SSR app, the user receives a mostly-empty `index.html` file. They'll stare at a blank white screen until the JS bundle has been downloaded, parsed, and executed.

With SSR, all of that work is done ahead of time, either when the user requests the page, or well ahead of time, when the app is compiled. The HTML file they received is fully-formed and styled.

**This means that users will see all of the styles immediately.** Before the JS bundle is downloaded. Before the styled-components runtime is executed. Before all of the mount/update work happens.

Now, there is a downside I should acknowledge. The initial HTML document the user receives, with all of the markup and styles, won't be *interactive*. This means that any custom JS (eg. an `onClick` handler) won't be available until the JS bundle has been parsed and executed.

By using styled-components, we're adding more weight to our bundle, and creating more work to do on mount. At least in theory, styled-components can increase the “time to interactive”, the amount of time the user is looking at a fully-formed HTML document that isn't actually ready-to-go.

**But how much time are we actually talking about?** Well, on a typical 3G connection, we can download 8KB in [about 30 milliseconds](https://www.calculator.net/bandwidth-calculator.html?downloadsize2=8&downloadsize2unit=KB&bandwidth2=2&bandwidth2unit=mb&ctype=2&x=Calculate#download-time). There will be some additional time spent parsing the JavaScript, and then around 16ms to create and apply all of the styles.

Let's be very conservative and say that it takes 100ms to do all this work, delaying the “Time to Interactive” by a tenth of a second. **Is this noticeable by the user?** Will they try to interact with something that requires JS within this 100ms window?

**Here's something else to consider:** if we follow semantic HTML best practices, *most* things on the page should work even without JS. We should be able to click links to visit a new page, or submit a form to search or log in. On this course platform, you can disable JS altogether and things still work! Only the videos, code playgrounds, and interactive widgets require JS.

## In conclusion

When we talk about performance, we should always focus on the actual user experience. Specifically, what is the real-world impact when using a tool?

When it comes to CSS-in-JS libraries like styled-components, I've become increasingly convinced that they don't have a *noticeable* impact on the user experience, *especially* in a server-side-rendering context (and if you care about performance, you should *absolutely* be using SSR).

And yet, so many folks in our community are convinced that tools like styled-components have a large negative impact on performance. How come?

I think there are two reasons:

1. When styled-components first launched, many years ago, it was far less optimized than it is today. It's possible that folks are relying on stale news for their information.
2. It really
  
  seems
  
  like styled-components should be slow, since it has to do all this extra work on mount.

It's an unfortunate truth that *most* of our opinions around performance come from assumptions or synthetic benchmarks, not real-world experiences. Certain "performance tips" get passed around and applied without ever running tests to see if they help or not.

Fortunately, the smart folks working on these libraries have done all the optimizations for us, so we can use these tools without guilt!
