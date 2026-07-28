# React Compiler

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.07-react-forget

Over the previous lessons, we’ve learned a lot about how to optimize React by skipping unnecessary work, using `React.memo()` to memoize entire components, and the `React.useMemo()`/`React.useCallback()` hooks to memoize calculations *within* components.

For many years, developers have been wondering: couldn’t this stuff be done automatically? Instead of writing these optimizations ourselves, couldn’t React analyze the code and add these optimizations for us, when they would be useful?

This is something that the React team has been working on for *years.* They’ve known that it’s possible *in theory,* but there were so many complicating factors. In March 2023, they began [testing their solution in production](https://react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023#react-optimizing-compiler). Their solution is called the *React Compiler*.

**Here’s the basic idea:** the React compiler is a new process that is integrated with the bundler (eg. Webpack). As the bundler does its work, packaging all of your modules together into bundles and compiling JSX/TypeScript to plain JavaScript, the new React Compiler will *also* manually add `React.memo()`, `React.useMemo()`, and `React.useCallback()`. This effectively means that *all* components become pure components, and many functions will become memoized.

## Current status

I remember testing it back in 2023, and I ran into *a ton* of problems. Every non-trivial React application becomes its own unique collection of dependencies, build tools, configurations, and workarounds. The React Compiler worked for basic “hello world” React apps, but it seemed like it would be a while until this new tool would actually work in complex real-world codebases.

**Well, I gave it another shot in October 2025, and it works way better!** I installed it on this course platform, and after a bit of configuration/cleanup, everything seems to work perfectly. 😄

The React team has said that they’re using the React Compiler in production extensively at Meta, and they’re confident that this tool is safe to use in production environments. So I think it’s worth trying in your own projects, to see if it works for you!

> What about my existing memoizations?
>
> The React Compiler is smart enough to spot any existing `React.memo()` / `React.useMemo()` / `React.useCallback()` calls, so it won’t “double-memoize” anything. This means that you shouldn’t need to make any changes to your existing code. Don’t worry about removing your manual memoization calls!

## Getting started

You can learn more about the React Compiler in the React docs:

- React Compiler docs

If you use Next.js, you can learn how to integrate it in the [Next.js docs](https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler)

Unfortunately, the bulk of this course was created before the React Compiler was a thing, and so it’s not something you’ll see in this course, going forward. That said, the React Compiler is intended to be a “set it and forget it” kind of thing; once it’s installed, you shouldn’t really need to do anything else.

> Why did we spend all that time learning about memoization?!
>
> Given that the React Compiler is now stable, you may wonder why we spent the past few lessons learning about `React.memo()` and the memoization hooks.
>
> There are a few reasons I’ve decided not to remove these lessons from the course:
>
> - Most real-world React codebases don’t use the React Compiler yet. There are plenty of legacy projects that either can’t use it because of their tech stack or don’t use it because they’re wary of adding such a complicated tool.
> - Memoization still comes up very frequently in technical job interviews, so you’ll be at a disadvantage if you don’t know how to set up memoization by hand.
> - It’s still super important to understand how all of this stuff works, since memoization
>
>   is
>
>   still being applied. Whether or not you add memoization explicitly or it gets added implicitly by the React compiler, it’s the same code running in-browser.
>
> To expand on that final point: it’s a little bit like how CSS frameworks like Tailwind compile to CSS. The browser only understands raw CSS, so whether you write vanilla CSS by hand or use a super-abstracted tool like Material UI, it’s still super important to understand how CSS works; when you’re trying to debug some weird UI quirk in-browser, it doesn’t matter what tool you used to *write* your CSS, it only matters what the *resulting* CSS is. If you don’t understand the output, you’ll have a hard time fixing your problem.
>
> Similarly, the React Compiler will add things like `React.useCallback()` for us, but we still need to understand how these functions work! Otherwise, we won’t understand how to debug our applications when things go awry.

If you’d like to learn more about the philosophy and rationale behind the React Compiler, you can check out this conference talk: [“React without memo”](https://www.youtube.com/watch?v=lGEMwh32soc). It’s from Meta developer Xuan Huang. It’s a few years old, but it does a great job exploring the purpose of the compiler, and sharing the fundamental strategies that they’re using.

The [React Compiler docs](https://react.dev/learn/react-compiler) are also a terrific resource for learning more about it.
