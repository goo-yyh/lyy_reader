# More To Discover

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/09-additional-hooks

Throughout this module, we've learned how to use a handful of built-in hooks, including `useId`, `useRef`, and `useEffect`. We've also learned how to combine these hooks to create our own abstractions with custom hooks.

When it comes to hooks, the rabbit hole goes deep. There are more official hooks for us to discover, and we'll continue to learn about them throughout this course. We'll cover `useContext` in Module 4, and `useReducer` in Module 5.

## Leveraging the ecosystem

When the React team released hooks, they unlocked a new abstraction — custom hooks — that could be used to bundle up and reuse a chunk of React logic. In the years since, the community has built *a ton* of amazing libraries and resources that leverage custom hooks.

We've already seen one example, in the [“Fetching on Mount” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/07.02-fetching-on-mount). We saw how the SWR library exposes a custom hook, `useSWR`, that abstracts away all of the surprisingly-tricky challenges when it comes to data-fetching in a React application.

There are also third-party collections of “utility hooks”. For example, [react-hookz](https://github.com/react-hookz/web) is an NPM package that includes a few dozen hooks:

![Screenshot of the react-hookz github readme](../../images/04_hooks_35_01_screenshot_of_the_react_hookz_github_readme.png)

Some of these hooks will look familiar; their [useIntersectionObserver hook](https://react-hookz.github.io/web/?path=/docs/sensor-useintersectionobserver--example), for example, is quite a bit like the [useIsOnscreen hook](https://courses.joshwcomeau.com/joy-of-react/03-hooks/06.01-custom-hook-exercises#useisonscreen) we built earlier in this module.

**Why did we build our own IntersectionObserver hook, when libraries like this exist??** There is tremendous value in building and maintaining our own custom hooks. Every application is unique, and no matter how expansive a library is, there will always be situations where we have to build something from scratch.

For example, I built a [custom hook called useBoop](https://www.joshwcomeau.com/react/boop/), which allows me to trigger a very specific kind of animation on an element. You won't find this hook in any utility libraries!

But what if we need a generic utility, something like [useWindowSize](https://react-hookz.github.io/web/?path=/docs/dom-usewindowsize--example)? Should we build it from scratch, or use the library?

**Here's my suggestion:** you should build it yourself if you think you'd learn something from the process. That's a solid investment of your time and energy.

As you get more experience, you may find yourself creating the same utilities over and over again, across different projects. In this situation, you won't learn much by doing it again, and so a library is a nifty time-saver.

If you try to build it yourself, you might discover that certain hooks are beyond your reach. This rabbit hole goes deep, and some hooks require expert-level skills to create. In these cases, it can also make sense to use a library. Though I'd suggest giving it a solid attempt first! You might surprise yourself with how much you can do.

**I do think there's a danger in becoming *too* dependent on these libraries.** If you automatically reach for a library whenever you encounter a new problem, *your skills will atrophy.* Sooner or later, you'll run into a problem that *can't* be solved with a library, and you won't have the skills to be able to solve it yourself!

As we go through this course, we'll use a combination approach, building our own custom hooks most of the time, and using libraries in special cases.
