# Programmatic Routing

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/04.02-programmatic-routing

In most cases, the `<Link>` component is the best way to get folks from one page to another. Users are familiar with hyperlinks, after all!

Occasionally, however, we might wish to bring the user to a new page programmatically. For example, maybe they submit a contact form, and we want to take them back to the homepage:

For programmatic navigation, we can use the `useRouter` custom hook:

```jsx
'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

function ContactPage() {
  const router = useRouter();

  function handleSubmit(event) {
    event.preventDefault();

    // ✂️ Send data to server

    router.push('/');
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* ✂️ Form stuff here */}
    </form>
  );
}
```

We call `router.push` with a new URL — in this case, we're taking them back to the homepage. This is equivalent to them clicking a `<Link>` tag — it uses the same optimized transition, no need to download a new HTML file.

It's called “push” because it pushes the new URL onto the history stack; after the transition, the user can use the browser's “back” button to go back to the contact page.

For more information on all the cool programmatic-routing stuff we can do in Next, check out [the official docs](https://nextjs.org/docs/app/api-reference/functions/use-router).

> Not that router, *that* router!
>
> Confusingly, there are two separate routers included in Next:
>
> ```js
> // 🛑 Incorrect:
> import { useRouter } from 'next/router';
> // ✅ Correct:
> import { useRouter } from 'next/navigation';
> ```
>
> `next/router` is used in the "pages" directory, the original Next router. Everything we're learning about in this module uses the newer “App Router”, located in `next/navigation`.
>
> As I write this, most of the tutorials and guides out there are still based on the older “pages” router. If you see any references to `next/router`, it means you're reading an outdated resource!
