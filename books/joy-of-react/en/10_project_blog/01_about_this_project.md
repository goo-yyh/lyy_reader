# Building an Interactive MDX Blog

A technical blog is a useful final integration project because it combines content modeling, server rendering, client-side interaction, accessibility, and performance in one small system.

The distinguishing feature of this blog is that an article can contain real React components. Prose can explain the modulo operator, for example, while an embedded control lets the reader change the dividend and divisor and see the quotient and remainder update immediately. The interaction is part of the explanation rather than an unrelated widget.

## The architecture

The application has four layers:

1. **Content files** contain trusted, repository-owned MDX and frontmatter.
2. **Server-only helpers** discover files, validate metadata, and load one post by slug.
3. **Server Components** render the post list, article shell, metadata, and compiled MDX.
4. **Client Components** handle only the stateful islands embedded in an article, such as sliders, animation controls, and the theme switcher.

This split keeps most of the application on the server. A page does not become a Client Component merely because one descendant is interactive; only the interactive boundary and the modules it imports enter the client bundle. See the Next.js guide to [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) for the current boundary rules.

## What the project exercises

The implementation brings together several ideas:

- reading local content with Node's file-system APIs without exposing those APIs to the browser;
- turning frontmatter into a typed, validated content index;
- compiling trusted MDX and replacing ordinary elements with custom components;
- generating titles and descriptions from the same metadata used by the page;
- rendering highlighted code without shipping the highlighter to the client;
- building accessible animated examples that respect reduced-motion preferences;
- implementing a theme before first paint so the server HTML and hydrated UI agree;
- choosing between prerendering, prefetching, and streaming based on measured behavior;
- returning correct not-found responses and generating an RSS feed from the content index.

## Quality targets

Avoid claims such as “perfect performance” without measurement. A durable implementation instead has explicit properties that can be tested:

- every content slug is unique and safe to resolve;
- malformed frontmatter fails the build with a useful error;
- unknown slugs render the not-found UI;
- keyboard and screen-reader users can operate every control;
- animation is optional rather than required for understanding;
- the first theme paint does not flash the opposite color scheme;
- article routes are prerendered when all local slugs are known;
- production navigation is measured with cache enabled and with a throttled network;
- the feed, metadata, headings, and visible post list all come from the same canonical data.

The following chapters develop this architecture from the content model through the production behavior.
