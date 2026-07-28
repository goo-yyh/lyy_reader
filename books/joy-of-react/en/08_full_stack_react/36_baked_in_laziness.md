# Baked-in Laziness

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/10.02-lazy-by-default

Earlier in this course, we talked about [producers and consumers](https://courses.joshwcomeau.com/joy-of-react/04-component-design/00-introduction#producers-and-consumers). As a quick refresher, this is a mental model that distinguishes between two different kinds of work:

- Producing
  
  is the act of
  
  building
  
  something that developers will use to build products. For example, we might build a generic
  
  Button
  
  component.
- Consuming
  
  is the act of
  
  using
  
  that thing. For example, sprinkling the
  
  Button
  
  component all over the application, creating the actual UI that users will use.

Over the past couple of lessons, we've been looking at how to implement lazy-loading, and we've been thinking about it *exclusively from the consumer perspective*. When we want to use a component — whether it's a third-party component like `react-latex-next` or a custom component we produced — we swap out the import:

```js
// From this...
import HeavyComponent from '@/components/HeavyComponent';

// ...to this:
const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'));
```

**This places the burden on the consumer.** If we use `HeavyComponent` 10 different times in our app, we have to remember to use the alternative `import()` syntax each and every time.

Instead, I prefer to “bake in” the lazy loading on the producer side. That way, we guarantee that the component will always be lazy-loaded, without the consumer needing to do anything special.

Let's talk about how to do this, for our `react-latex-next` package.

## Creating a component wrapper

So, the immediate problem is that we aren't actually the producer of the `react-latex-next` package. We didn't create it, it's not our code.

We'll solve for that by building our own thin wrapper around this package:

```jsx
// src/components/Latex.js
import Spinner from '@/components/Spinner';

const LazyLatex = dynamic(
  () => import('react-latex-next'),
  { loading: Spinner }
);

function Latex({ children, ...delegated }) {
  return (
    <LazyLatex {...delegated}>
      {children}
    </LazyLatex>
  );
}

export default Latex;
```

This new `Latex` component is a thin wrapper around `react-latex-next`. We forward all of the props along, so that it can be used exactly the same as the underlying third-party component.

When we need to format some LaTeX, we'll import this new component, using a standard import:

```js
import Latex from '@/components/Latex';
```

By creating this thin wrapper around the `react-latex-next` package, **we've taken on the mantle of “producer”.** This new `Latex` component is our own creation, and we can use it to lock in whatever we want. In this case, we've implemented a full lazy-loading setup, including the loading indicator.

**We've removed the burden from the consumer.** When we're in “consumer mode”, we don't have to do anything special to get all the benefits of lazy loading. It's baked in.

Pretty cool, right? 😄

> The facade pattern
>
> There's a name for what we've done here: it's called the **facade pattern.**
>
> The word “facade” typically refers to the face of a building, the part you actually see as a pedestrian from the street. The building itself is much larger and more complex, but we see a nice friendly exterior.
>
> Similarly, our `Latex` component is a very thin abstraction. It doesn't really *do* anything; all of the complexity is handled by the `react-latex-next` package.
>
> We've actually seen this pattern before. In Module 4, we [migrated our `Modal` component](https://courses.joshwcomeau.com/joy-of-react/04-component-design/10.01-leveraged-modal) to use an unstyled component library. We were deferring all the hard accessibility stuff to Radix Primitives, but creating a facade to bake in all of the styles and structure.
>
> There's one other *huge* benefit to using the facade pattern: **we can swap one NPM package out for another.**
>
> For example, let's imagine that in 6 months, a new LaTeX formatter is released, `fancy-new-latex`. It's smaller and lighter and better in every way.
>
> If we were using `react-latex-next` directly, we'd need to sweep the entire codebase, manually swapping the package out. Unless we get *very* lucky, these two packages won't share the same API, and so it's not something we can find-and-replace. It might be very tedious to do this migration!
>
> **But, if we had created a facade, we'd only have to change a single file!** We'd swap out the `react-latex-next` dynamic import for `fancy-new-latex`, and do any work within the `Latex` component to “translate” the props so that they're compatible with the new package. The entire migration might only take 5 minutes.
>
> I ran into this exact situation on my course platform. In my CSS course, I had 500+ individual code playgrounds that all used a small open-source library. In 2023, I migrated to Sandpack, a wonderful tool that didn't exist when I first started my course platform. And because I had a thin `<Playground>` wrapper, I didn't have to change 500+ different files. I edited my facade instead.
>
> You can learn more about this pattern, and other design patterns, on [refactoring.guru](https://refactoring.guru/design-patterns/facade).
