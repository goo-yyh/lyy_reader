# Solution

Source: https://courses.joshwcomeau.com/joy-of-react/project-blog/03.01-solution

> Updated for Next 15
>
> As we’ve seen throughout this module, Next 15 made several APIs asynchronous, including `params`, `searchParams`, and `cookies`. The solution videos below were recorded on an earlier version of Next, and so they did not use the `await` keyword for these values.
>
> Also, in the time since these videos were filmed, Framer Motion has rebranded to Motion. Fortunately, the API is the same, but any component that imports something from the library should import from `motion/react` rather than `framer-motion`.
>
> These issues have been fixed on GitHub, so please check out the “View solution code” links to see the fully-up-to-date solutions.

## Exercise 1: Homepage list of posts

> Video skipped.

- View solution code on Github

## Exercise 2: Displaying MDX

> Video skipped.

- View solution code on Github

> Optimizing with Suspense?
>
> You might be wondering: should we be optimizing this page load experience with Suspense?
>
> The answer is a bit complicated. We'll address this in-depth [in a special bonus lesson](https://courses.joshwcomeau.com/joy-of-react/project-blog/04-suspense-investigations).

## Exercise 3: Adding metadata

> Video skipped.

- View solution code on Github

## Exercise 4: Code snippets with Bright

> Video skipped.

- View solution code on Github

> Recommendations for code snippet tools
>
> When I rebuilt my [personal blog](https://joshwcomeau.com/) in 2024, I had initially planned on using Bright, but I ran into some issues. Specifically, I needed a code snippet tool that could *also* run on the client, because some of my code snippets are dynamically updated on the client (eg. the snippet at the bottom of my [Gradient Generator tool](https://www.joshwcomeau.com/gradient-generator/)).
>
> I wound up using [Shiki](https://shiki.style/) instead, which is a lower-level tool which offers more control and customization. It’s also a lot harder to use, and significantly slower; I had to switch from dynamic rendering to static rendering on my blog because running Shiki on-demand made the server-side-render significantly slower.
>
> If you don’t need dynamic code snippets and aren’t looking to build something super-custom, I thinK Bright is still the best choice I’ve seen. If you’re not sure which tool to use in your own project, I’d suggest starting with Bright; you can always migrate to something else if you hit a roadblock.

## Exercise 5: Animated division widget

### 5A: Rendering embedded components

> Video skipped.

> Currently buggy
>
> In the solution above, I made a mistake: I forgot to include `"use client"` in the file that does the dynamic import:
>
> ```diff
> // /src/components/DivisionGroupsDemo/index.js
> +"use client";
>
>
> import dynamic from 'next/dynamic';
>
> const DivisionGroupsDemo = dynamic(() =>
>   import('./DivisionGroupsDemo')
> );
>
> export default DivisionGroupsDemo;
> ```
>
> Unfortunately, adding this line adds a “Flash of Unstyled Content”:
>
> I've opened [an issue on Github](https://github.com/vercel/next.js/issues/62940), and my hope is that this bug will be fixed in future versions of Next.js.
>
> Depending on which CSS solution you use, this may or may not be an issue for you. But if you use CSS Modules, I'd probably suggest disabling lazy-loading for now, until this issue is addressed.

- View solution code on Github

### 5B: Animations with Motion

> Video skipped.

- View solution code on Github

### 5C: Wiring up the “Remainder”

> Video skipped.

- View solution code on Github

> Bikeshedding?
>
> In this video, I use the term “bikeshedding”. This term refers to the tendency for developers to focus on shallow / unimportant details.
>
> Cyril Parkinson coined this term all the way back in 1957. From [Wikipedia](https://en.wikipedia.org/wiki/Law_of_triviality):
>
> > Parkinson provides the example of a fictional committee whose job was to approve the plans for a nuclear power plant spending the majority of its time on discussions about relatively minor but easy-to-grasp issues, such as what materials to use for the staff bicycle shed, while neglecting the proposed design of the plant itself, which is far more important and a far more difficult and complex task.

> Alternative solution
>
> Several students have discovered another way to solve this problem:
>
> ```js
> {range(remainder).map((index) => {
>   // get layout index from the end, minus 1 to account for 0 indexing
>   const finalIndex = numOfItems - 1
>   const layoutIndex = finalIndex - index;
>   const layoutId = `${id}-${layoutIndex}`;
>
>   // Rest unchanged
> })}
> ```
>
> Instead of calculating the items in previous groups, we're instead counting from the end.
>
> I think this is a clever approach. 👍

> Using CSS instead of JS
>
> Towards the end of the solution video, we address the fact that the items appear to be "crossing over", stacking at the front of the “Remainder Area”. We address this using `.reverse()`:
>
> ```jsx
> <div className={styles.remainderArea}>
>   <p className={styles.remainderHeading}>
>     Remainder Area
>   </p>
>
>   {range(totalNumInGroups, numOfItems)
>     .reverse()
>     .map((index) => {
>       const layoutId = `${id}-${index}`;
>
>       return (
>         <motion.div
>           key={layoutId}
>           layoutId={layoutId}
>           className={styles.item}
>         />
>       );
>     })}
> </div>
> ```
>
> Discord user *Northerner_V1* realized that we can solve this with CSS. Instead of reversing the array, we can flip the order that they’re rendered with `flex-direction`:
>
> ```css
> .remainderArea {
>   position: relative;
>   display: flex;
>   flex-direction: row-reverse;
>   justify-content: center;
>   align-items: center;
>   /* The rest unchanged */
> }
> ```
>
> While this alternative solution doesn’t materially affect performance or the user experience, it feels much nicer to me. In general, it's better to solve layout issues in CSS rather than JS.

## Exercise 6: Circular colors widget

> Video skipped.

- View solution code on Github

## Exercise 7: Dark mode

> Video skipped.

- View solution code on Github
