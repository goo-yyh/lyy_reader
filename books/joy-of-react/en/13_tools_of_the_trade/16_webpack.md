# Webpack

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/07-webpack

Webpack is a “bundler”. It's the main tool we run to produce a production build of our application.

It's rare these days for developers to configure Webpack directly. Typically, we'll use a tool like Parcel or Next.js to manage it for us. But it's worth understanding how the puzzle fits together.

For example, you might be wondering: if we use Babel to transform our JSX into browser-friendly JavaScript, why do we need Webpack? Where are the boundaries between these two tools?

In this lesson, we'll answer these questions, and build a mental model for how builds actually work.

## Transpiling vs. Bundling

Video Summary

- Transpilers like Babel are meant to process files in a 1:1 manner. If I were to point Babel at the codebase for this course platform, it would convert 800 JSX/TS files into 800 browser-friendly JavaScript files.
- This is an untenable number of files. It would take forever to download each individual JS file, especially because it happens in a cascading waterfall.
- Bundlers like Browserify or Webpack exist to solve this problem. They follow all of the import/export statements and package them up into a much smaller number of JavaScript files.
- Webpack is the conductor of the orchestra. It uses the tools we've seen, like Babel and Prettier, to process the files as it bundles.
- Webpack does lots of other smart stuff under-the-hood, like distinguishing between "common" code needed in multiple bundles vs. "single-use" files needed only in a single bundle.
- It might seem as though modern JavaScript tooling is wildly overengineered / overcomplicated, but I actually don't think that's true. The
  
  problem
  
  is ridiculously complex, which limits how simple the solution can be.

> Video skipped.

> Doesn't HTTP/2 solve the performance stuff?
>
> HTTP/2 is a newer version of the HTTP protocol, and one of the purported benefits is that it speeds up "parallel" file transfers. In theory, we ought to be able to load dozens or hundreds of JS files all at once without a performance penalty.
>
> Unfortunately, it's not that straightforward. I worked for an organization which tried disabling their bundler, and it [didn’t work out so well](https://blog.khanacademy.org/forgo-js-packaging-not-so-fast/). It should work in *theory*, but reality is a bit different.
>
> It’s tempting to imagine a future without bundlers where the JavaScript we write is shipped “as-is” to the browser, but honestly, I don’t think we’ll ever reach this point. Like I briefly mentioned in the video above, we’d run into a cascade / waterfall issue, where the "entry" module has to be fully downloaded before we can figure out what it imports, and what else has to be downloaded.
>
> This problem could theoretically be solved by a program that parses our entire dependency tree and figures out the full set of modules necessary for every route, but at that point, why not bundle them together?

## Importing assets

So, here's a peculiar thing you might see in some React codebases:

```js
import catSrc from '../../assets/cat.jpg';

function CatAvatar() {
  return (
    <img
      alt="Cute cat sitting in a chair like a person"
      src={catSrc}
    />
  );
}
```

This isn't *actually* valid JavaScript. If you try and run this in-browser, you'll get a syntax error!

Because Webpack is orchestrating our entire build, however, it can take some liberties. In this case, it's allowing us to treat images as if they were JavaScript modules.

If we were to inspect the bundled output, it might look something like this:

```js
const catSrc = '/public/assets/cat-a1b2c3.jpg';

function CatAvatar() {
  return (
    React.createElement(
      'img',
      {
        alt: 'Cute cat sitting in a chair like a person',
        src: catSrc,
      }
    );
  );
}
```

Webpack will transform the image import into a standard variable that points to where the image lives in production. By letting Webpack do this, we're able to let it perform certain optimizations, improving performance.

Similarly, Webpack lets us import CSS files, SVG files, all sorts of stuff!

The exact mechanisms and optimizations used are beyond the scope of this lesson. For the most part, these days, we can let Webpack do its thing without worrying about it too much.

> Other bundlers
>
> In this lesson, we're using Webpack as the example, because it's historically been the most widely-used bundler. This is starting to change:
>
> - Next.js uses
>
>   Turbopack
>
>   .
> - Vite uses
>
>   esbuild
>
>   .
>
> **Fundamentally, though, all bundlers do the same thing.** Everything in this lesson still applies to these modern bundlers, aside from the fact that different bundlers might use different syntax for non-JS assets.
>
> The main differentiator between Webpack and these modern alternatives is speed. Turbopack, for example, calls itself a “successor” to Webpack, offering the same feature set, but doing it much more quickly thanks to its Rust-based implementation. Similarly, esbuild was started because its creators thought that bundlers could be 10-100x faster.
>
> **Ultimately, it shouldn't really matter which bundler we use.** This is a low-level “implementation detail” thing. These days, we generally use higher-level tools that abstract the bundler away. It's still helpful to understand how this stuff works at a high level, but the high-level stuff is the same no matter which bundler is being used.
