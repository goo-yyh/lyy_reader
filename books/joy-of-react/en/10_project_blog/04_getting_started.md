# Project Requirements and Build Order

This project assumes a current App Router application with local MDX files in `content/`, reusable UI in `src/components/`, and server-only content helpers in `src/helpers/`.

Before implementation, confirm the runtime and scripts declared by the repository:

```bash
node --version
npm install
npm run dev
```

Current Next.js releases require a modern Node.js runtime; use the exact minimum listed by the installed version rather than relying on an old project note. Run the production commands defined in `package.json` before considering the project complete.

## Milestone 1: build the content index

Read every `.mdx` file, parse and validate its frontmatter, derive the slug from the filename, and sort posts newest first. The homepage should render one summary card per post with a stable `slug` key.

## Milestone 2: render one article

Create the `[postSlug]` route, validate the route parameter, load the corresponding file, and render its body through the selected MDX integration. Missing or invalid slugs must call `notFound()` rather than leak a raw file-system error.

## Milestone 3: generate metadata

Use the same validated frontmatter for the page title and description. Add a title template in the root layout so article pages do not manually duplicate the site name.

## Milestone 4: customize code blocks

Map the MDX `pre` element to a server-compatible highlighted-code component. Preserve the language class emitted by fenced code, accessible text, horizontal overflow, and sufficient contrast in both themes.

## Milestone 5: embed the division model

Register `DivisionGroupsDemo` in the MDX component map. Its controls should:

- update the number of items and group size;
- show complete groups and the remainder;
- animate spatial changes without making animation necessary for comprehension;
- namespace shared-layout identifiers so multiple demos can coexist;
- respect the operating system's reduced-motion preference.

## Milestone 6: embed the circular-colors model

Build a controllable interval-driven demonstration of modulo wrapping. It needs play, pause, and reset controls; effect cleanup; functional state updates; and an accessible indication of the selected color.

## Milestone 7: implement dark mode

Define both themes with CSS custom properties. Initialize the theme before the first paint, let the user toggle it, persist the choice, and keep the DOM state used by CSS aligned with React state.

## Optional production extensions

- Generate `rss.xml` from the same content index, using an absolute canonical origin and escaped XML.
- Add `generateStaticParams` so known local posts can be prerendered.
- Provide a custom not-found page and ensure the existence check happens before streaming when a real HTTP 404 status matters.

## Validation checklist

Test the behavior, not only the appearance:

1. Run lint, type checking, unit tests, and `next build`.
2. Visit every generated slug and one invalid slug in a production server.
3. Disable JavaScript and confirm that prose, headings, and code remain readable.
4. Operate interactive controls with a keyboard and a screen reader.
5. Enable reduced motion and verify that the explanation remains understandable.
6. Reload both themes and watch the first frame for a flash or hydration warning.
7. Validate the RSS response as XML and inspect its canonical URLs.
8. Measure initial load and client navigation with realistic cache and network settings.
