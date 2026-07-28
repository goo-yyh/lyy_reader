# An Exciting New World

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/09.01-exciting-new-world

Video Summary

In this lesson, we explore a few different loading strategies for an e-commerce app.

On the left, we have several different categories. By clicking different categories, we load a different subset of shoes. We get the category from the URL, which uses a [dynamic segment](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/04.03-dynamic-segments), `/shop/[categorySlug]`.

In a real app, this would involve a database query, but we're once again faking it in JS. This is unrealistically speedy, so I added an artificial delay:

```jsx
export async function getShoesForCategory(category) {
  await delay(2000);

  return SHOES.filter((shoe) =>
    shoe.categories.includes(category.toLowerCase())
  );
}

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));
```

With this 2-second delay, the user experience is terrible; the user stares at a blank white screen while we wait for the shoes to load:

In this video, we explore two separate solutions in depth:

1. The “classic” approach, using SWR
2. A fancy new approach, using modern Next features and React Suspense

**This isn't really the sort of video I know how to transcribe effectively.** I strongly encourage you to watch the whole thing, to see how I implement the two different approaches, and to see the results!

> Video skipped.

Phew, we covered a lot of ground in that one! As I mentioned in the video, don't worry if you're feeling overwhelmed: we'll learn more about how all this stuff works in the lessons ahead.

(I also recognize that I have yet to actually *define* “Suspense” for you; I thought it would be helpful to start with the practical implications, but rest assured, we'll get to the theory shortly!)

You can see all of the code for this project [on Github](https://github.com/joy-of-react/next-sole-and-ankle). I've committed the final solution, using Suspense via `loading.js`, but you can see the alternative implementations in [the `/alternatives` directory](https://github.com/joy-of-react/next-sole-and-ankle/tree/main/alternatives).

We touch on a few different Next concepts in this project. You can learn more in the Next docs:

- Nested layouts
- Route handlers
  
  (for API routes)
- Using loading.js

> Is SWR still useful?
>
> In the lesson above, we see that modern React, with Server Components and Suspense and Streaming SSR, offers exciting new ways to fetch data. You might be wondering: is there still a place for libraries like SWR / React Query in this strange new world?
>
> Honestly, I think the jury's still out.
>
> The stuff we saw in this video is *super new*. SWR is a battle-tested library that can handle a wide set of different scenarios, and it remains to be seen if all this new stuff is as flexible.
>
> In the meantime, I definitely think it's worth understanding how to use libraries like SWR. If you're looking to get a job as a React developer, the odds are very very good that you'll be working with a client-side data-fetching library like SWR.
