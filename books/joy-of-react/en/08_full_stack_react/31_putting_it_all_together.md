# Putting It All Together

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/09.04-the-whole-toolkit

In the previous lesson, we learned about Suspense's origin story, and dug into the fundamental mechanism that makes it work: we create *Suspense boundaries* that wrap around slices of our React application, *suspending* rendering until all of the components within have fetched their data. Our goal was to avoid a bunch of janky layout shifts caused by “lone wolf” components, each operating on their own schedule.

This was the original vision for Suspense, back when it was exclusively used on the client. To get to the *true* potential of Suspense, we have to talk about how it works in a server-side rendering context. It turns out, **Suspense is useful for *so much more* than avoiding Spinner Hell!**

Let's take another look at the Suspense boundary we drew in the previous lesson:

![Diagram showing a box drawn around the elements within the Suspense boundary](../../images/08_full_stack_react_31_01_diagram_showing_a_box_drawn_around_the_elements_within_the_suspense_boundary.svg)

We set up this boundary in order to avoid duplicate loading states, but we've actually done something much more fundamental: **we've drawn a circle around the slowest part of our application.**

Essentially, we've split the page into two logical “chunks”:

![Diagram showing two separate chunks, drawn along the Suspense boundary](../../images/08_full_stack_react_31_02_diagram_showing_two_separate_chunks_drawn_along_the_suspense_boundary.svg)

Let's consider the implications in a server-side rendering context. In a “classic” SSR setup, without Suspense, everything happens sequentially:

0

10

20

30

Server

Client

Render App

Hydrate

Download JS

Database Query

In this setup, each step is blocking:

- We need to retrieve
  
  all
  
  of the data from the database before we can start rendering.
- We need to generate
  
  all
  
  of the HTML before we can send anything to the browser.
- In the browser, we need to download
  
  all
  
  of the JavaScript before we can start hydrating.
- We need to hydrate
  
  all
  
  of the components before anything is interactive.

**But with Suspense, our app has been broken into multiple chunks.** We can work on these chunks in parallel.

First, we'll generate and send the HTML for the first chunk. This happens quickly, since we don't have to wait on any database queries. This HTML includes the `fallback` loading state for the Suspense boundary:

![diagram showing all of the elements except the stuff in the Suspense boundary, with a spinner replacing the Suspense elements](../../images/08_full_stack_react_31_03_diagram_showing_all_of_the_elements_except_the_stuff_in_the_suspense_boundary_wi.svg)

Then, once the database query is completed, we generate and send the rest of the HTML:

![diagram showing the 2nd half of the element tree, everything inside the Suspense boundary](../../images/08_full_stack_react_31_04_diagram_showing_the_2nd_half_of_the_element_tree_everything_inside_the_suspense.svg)

This is how we achieve the incredible performance we saw with Sole&Ankle:

Streaming SSR with Suspense

SSR

SWR

Streaming SSR

0

10

20

30

40

Server

Client

Render Skeleton

Hydrate

Render Shoes

Hydrate

Download JS

Database Query

We're able to send the HTML in chunks like this thanks to a super-power that web servers have: the ability to *stream the response*.

We see this all the time with videos. When you watch a video on this course platform, for example, you don't have to wait for the *entire* video to be received before you can start watching it. Instead, the server sends it in chunks.

And so, the modern system we've been building has a few parts:

- Server Side Rendering
  
  allows us to generate HTML on the server.
- Streaming SSR
  
  allows us to break the response into chunks, for faster performance.
- Suspense
  
  lets us define what those chunks are, by drawing boundaries around parts of the React application.

There's one more part as well: *React Server Components.* We'll see how they fit into this toolkit in the next lesson.
