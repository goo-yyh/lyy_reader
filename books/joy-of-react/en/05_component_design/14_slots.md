# Slots

Suppose we are building a `CaptionedImage` component:

```jsx
function CaptionedImage({ alt, src, caption }) {
  return (
    <figure>
      <img alt={alt} src={src} />
      <div className="divider" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
```

This API works for a single `<img>`, but real image markup can vary considerably.

A responsive image may provide multiple formats and pixel densities. AVIF is broadly supported in current browsers, but a JPEG fallback can still help older clients and other image-processing environments:

```jsx
<picture>
  <source
    type="image/avif"
    srcSet={`
      https://sandpack-bundler.vercel.app/img/meerkat.avif 1x,
      https://sandpack-bundler.vercel.app/img/meerkat@2x.avif 2x
    `}
  />
  <source
    type="image/jpeg"
    srcSet={`
      https://sandpack-bundler.vercel.app/img/meerkat.jpg 1x,
      https://sandpack-bundler.vercel.app/img/meerkat@2x.jpg 2x
    `}
  />
  <img
    alt="A meerkat looking curiously at the camera"
    src="https://sandpack-bundler.vercel.app/img/meerkat.jpg"
  />
</picture>
```

Another caller may need a simple PNG:

```jsx
<img
  alt="A punk-rock cat illustration"
  src="https://sandpack-bundler.vercel.app/img/punk-cat.png"
/>
```

Or the visual may be an inline SVG rather than a raster image:

```jsx
<svg
  aria-label="Completed"
  role="img"
  width="67"
  height="70"
  viewBox="0 0 67 70"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <circle cx="33.5" cy="35" r="32" fill="#0AB852" />
  <path
    d="M21 34L30.36 43L47 27"
    stroke="white"
    strokeWidth="8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>
```

Trying to represent every valid structure with flags such as `format`, `density`, and `isSvg` would create a large, brittle prop API. A slot is a better fit when the component owns the surrounding layout but the caller needs to own a region of markup.

## Passing an element as a named slot

React props can hold any JavaScript value, including a React element. Instead of accepting `alt` and `src`, `CaptionedImage` can accept the complete image element:

```jsx
function CaptionedImage({ image, caption }) {
  return (
    <figure>
      {image}
      <div className="divider" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

<CaptionedImage
  image={
    <img
      alt="A punk-rock cat illustration"
      src="https://sandpack-bundler.vercel.app/img/punk-cat.png"
    />
  }
  caption="Illustration by the design team"
/>
```

The `image` prop creates a named slot inside the `<figure>`. The component controls the figure, divider, and caption placement; the caller controls the image markup.

The familiar `children` prop is the same idea with a conventional name:

```jsx
<CaptionedImage caption="Illustration by the design team">
  <img
    alt="A punk-rock cat illustration"
    src="https://sandpack-bundler.vercel.app/img/punk-cat.png"
  />
</CaptionedImage>
```

`children` is not limited to text, and it is not the only prop that can receive JSX. Named slots are useful when a component has multiple independently configurable regions.

For example, `caption` can also accept JSX:

```jsx
<CaptionedImage
  image={
    <img
      alt="A meerkat looking curiously at the camera"
      src="https://sandpack-bundler.vercel.app/img/meerkat.jpg"
    />
  }
  caption={
    <>
      Photo by <a href="/photographers/manuel">Manuel Capellari</a>,
      published on <strong>Unsplash</strong>.
    </>
  }
/>
```

The component now exposes two slots:

```jsx
function CaptionedImage({ image, caption }) {
  return (
    <figure>
      {image}         {/* Slot 1 */}
      <div className="divider" />
      <figcaption>
        {caption}     {/* Slot 2 */}
      </figcaption>
    </figure>
  );
}
```

## Choosing the right amount of control

Different component patterns expose different degrees of control:

- Delegated props let callers add or override props on an element the component owns.
- Polymorphic components let callers choose the element or component being rendered.
- Slots let callers supply an entire region of markup.

More control makes a component more flexible, but it also makes consistency and validation harder. Prefer a narrow prop API when the valid variants are known. Use a slot when the valid markup is genuinely open-ended or when callers need to compose richer content.

For responsive images, framework components can sometimes provide a smaller API while still generating appropriate markup. For example, see the current [Next.js Image documentation](https://nextjs.org/docs/app/api-reference/components/image). The underlying accessibility requirement remains the same: every meaningful image needs useful alternative text, regardless of who generates the final markup.

## Complete example

```jsx
import React from 'react';

function App() {
  return (
    <CaptionedImage
      image={
        <picture>
          <source
            type="image/avif"
            srcSet={`
              https://sandpack-bundler.vercel.app/img/meerkat.avif 1x,
              https://sandpack-bundler.vercel.app/img/meerkat@2x.avif 2x
            `}
          />
          <source
            type="image/jpeg"
            srcSet={`
              https://sandpack-bundler.vercel.app/img/meerkat.jpg 1x,
              https://sandpack-bundler.vercel.app/img/meerkat@2x.jpg 2x
            `}
          />
          <img
            alt="A meerkat looking curiously at the camera"
            src="https://sandpack-bundler.vercel.app/img/meerkat.jpg"
          />
        </picture>
      }
      caption={
        <>
          Photo by <a href="/photographers/manuel">Manuel Capellari</a>,
          published on <strong>Unsplash</strong>.
        </>
      }
    />
  );
}

function CaptionedImage({ image, caption }) {
  return (
    <figure>
      {image}
      <div className="divider" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default App;
```
