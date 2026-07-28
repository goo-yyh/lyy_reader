# Navigation Performance

Source: https://courses.joshwcomeau.com/joy-of-react/project-blog/05-navigation-perf

Several students have noticed something a bit curious about the performance of our blog when deployed: the *initial* load is pretty quick, but *following links* can feel a bit sluggish:

In the previous lesson, we talked a bit about how this process works. When the user clicks to read one of our blog posts on the homepage, the client makes a request to the server, to fetch the content for that page. The server renders our page component, and sends a chunk of JS that React uses to re-render. This JS includes all of the MDX content for the requested blog post.

It doesn't take the server long to do this work; as we saw, it should only take a handful of milliseconds! And so, when we run the production build on our local machine, everything feels pretty snappy, even when throttling our network speeds.

But when we deploy to a service provider like Vercel or Netlify, things get noticeably slower. I believe the issue has to do with *cold starts*.

Providers like Vercel/Netlify use a “serverless” architecture. If nobody's visited our site for a few minutes, it has to initialize our function, and that setup process can take a while. It isn't really an issue for popular sites with lots of traffic, but it's really noticeable on smaller projects.

**Fortunately, Discord user Olly found a solution.** We can tell Next to pre-fetch all of this MDX content when the user first visits the page.

We do this by applying a new prop to the `<Link>` element:

```jsx
import React from 'react';
import Link from 'next/link';

function BlogSummaryCard({
  slug,
  title,
}) {
  const href = `/${slug}`;

  return (
    <Card className={styles.wrapper}>
      <Link
        prefetch={true}
        href={href}
        className={styles.title}
      >
        {title}
      </Link>
      {/* Other content trimmed out */}
    </Card>
  );
}
```

The `prefetch` prop instructs Next to pre-emptively fetch the content for this link, and cache it. When the user goes to click on the link, the work has already been completed, and the transition is instantaneous:

## Trade-offs

You might be wondering: given that this `prefetch` prop makes the experience so much better, why isn't this the default value??

In fact, it *used* to be the default value. When I recorded the solution for this blog, `prefetch` was set to `true` by default, and things felt much snappier!

But nothing in life is free, and there are indeed some trade-offs to consider. Let's talk about them.

### Stale pages

One of the core assumptions with pre-fetching is that the user will quickly follow one of the pre-fetched links. But what if it takes them a while?

Suppose that someone visits our homepage, but then they switch tabs. They might not come back for hours, or days, or *weeks.* By then, we might have published significant changes to our blog post, but when the user clicks a link to the post, Next will use the stale cached value, and they'll see the content that was downloaded when they originally loaded the page.

**To address this issue, Next added a time limit to cached pages.** The exact time limit depends on the pre-fetch strategy used:

- The default value,
  
  null
  
  , only keeps the cache for 30 seconds.
- true
  
  keeps the cache for 5 minutes.
- false
  
  doesn't pre-fetch anything.

And so, if you're building something where fresh data is super important (eg. an app that lets users view stock prices), you'll want to explicitly disable pre-fetching, to ensure that the data is 100% up-to-date.

### Cost considerations

The blog we've been working on only has 4 separate blog posts. What if we had 100 posts listed on the homepage?

With `prefetch={true}`, the browser will make 100 separate requests for 100 chunks of JavaScript. This can eat up a lot of bandwidth, for users on limited network connections.

It can also cost *us* more money. Providers like Vercel charge in part based on the amount of time spent executing serverless functions. When we pre-fetch all of the blog posts, we have to run 100 different serverless functions.

The default pre-fetch behaviour fetches the "shell" for this route, and so it only has to make 1 request, no matter how many blog posts there are; each blog post uses the same layout / loading state, after all!*

**And so, we can pick the pre-fetching value strategically.** For example, we can check the [prefers-reduced-data media query](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-data) to see if users care more about data efficiency than speed. Or, we can choose which blog posts to pre-fetch (eg. the first 5 in the list), if we're concerned about our own hosting costs.

Personally, I plan on using `prefetch={true}` as my default strategy, since it offers the best user experience, but I'll be keeping an eye on it, to make sure I'm not pre-fetching *too* much. Think of this as another tool in your toolbelt, a lever you can pull to tweak the experience!
