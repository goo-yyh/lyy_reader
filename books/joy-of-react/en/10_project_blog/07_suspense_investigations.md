# Suspense Investigations

Source: https://courses.joshwcomeau.com/joy-of-react/project-blog/04-suspense-investigations

Initially, I had planned to have an exercise in the project where we improve the loading experience using Suspense, showing a loading state while we open and parse the MDX content.

When I actually tried to set it up, however, I discovered that in this particular case, Suspense comes with some pretty hefty trade-offs. In this special bonus lesson, we'll dig into it. 😄

**If you'd like, spend a few minutes experimenting yourself.** As a starting point, you can create a `loading.js` file that sits beside the blog post page component, and see what the experience is like. See if you're as surprised as I was!

We'll dig in here:

Video Summary

This video is *super* visual, exploring a bunch of different loading experiences. It's not really something I can summarize.

Here are the bullet points, if you need a refresher about what's covered in this video:

- Adding a
  
  loading.js
  
  component produces a loading state, but it only shows for a brief moment when refreshing the page. This is the case even when throttling the network speed.
- This is because the async work we're doing in this function, opening and parsing the MDX file, happens very quickly. On average it's only 1-3 milliseconds. And so, the server generates both sets of HTML only a few milliseconds apart, and there isn't really time for the loading state to settle in.
- Interestingly, we actually
  
  do
  
  see the loading state for a second or two when using client-side navigation, following an internal link from the blog homepage. I believe this is because Next will “pre-load” loading states, so that they're ready to go.
- We then look at side-by-side comparisons of this experience, with and without Suspense, on a “Fast 3G” throttle, using the production build. Either way, it takes a little over a second between clicking the link and viewing the content, but the Suspense version shows the loading state for most of this time.
- Even the non-Suspense version, however, still feels acceptable. Especially for folks who are actually running on a 3G connection, I suspect this blog will feel
  
  super
  
  quick compared to the other sites they visit. Also, the experience would only get faster as the browser caches the JS bundles. These tests are done with the browser cache disabled.
- But even if it's a small improvement, surely it's still worth implementing Suspense to gain that small improvement? Why didn't we tackle this in the project?!
- The “Fast 3G” throttle doesn't tell the whole story. If we bump up the throttle to 15mbps, a typical home speed in North America, the story changes considerably. The Suspense version feels very janky, since we jump from the homepage to the loading state to the final content in well under a second. It's dizzying, and it feels buggy.
- The non-suspense version, meanwhile, feels smooth and intentional. At this network speed, the click feels almost instantaneous. It's a way smoother experience.
- And so, what do we do? Which group of internet users do we want to optimize for? As a general rule, I prefer to optimize for low-speed internet users, but in this particular case, the Suspense benefits are so minuscule. Either way, the “Fast 3G” experience feels perfectly acceptable to me. And so the benefit isn't significant enough for me to want to sacrifice the high-speed internet experience.
- The takeaway:
  
  We shouldn't try to fix what isn't broken. The blog performance is already
  
  really good
  
  . We don't need to use every bell and whistle. Suspense is a wonderful tool with lots of significant use cases, but this isn't one of them.

> Video skipped.
