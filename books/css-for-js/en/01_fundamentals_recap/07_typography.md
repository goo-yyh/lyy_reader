# Typography

Typography carries most of an interface's information and strongly affects readability. CSS controls the font selection, weight, style, alignment, casing, and spacing, while HTML provides the content's semantic meaning.

This section establishes the fundamentals and the accessibility constraints that should guide those visual choices.

## Font families

We can change which font is used with the `font-family` property:

```css
font-family: Arial;
```

A font family groups related font faces. A family such as Roboto may provide several weights, with upright and italic faces for each weight:

![Several different font weights and styles, shown stacked](../../images/01_fundamentals_recap_07_font_examples.png)

No specific font is guaranteed on every device. A font stack lists preferred families followed by a generic fallback such as `serif`, `sans-serif`, or `monospace`.

Font families come in different styles. The two most popular:

- Serif
- Sans-serif

A “serif” is a little adornment at the edge of strokes. Serif fonts are very common in print media, but less so on the web (they tend to create a more sophisticated, aged look).

![Close-up showing a serif on a letter](../../images/01_fundamentals_recap_07_serifs.jpg)

If we want, we can tell the operating system to use its *default font* for a specific category, like so:

```html
<style>
  p {
    /* Try changing me to 'serif' or 'monospace'! */
    font-family: sans-serif;
  }
</style>

<p>I am some sample text!</p>
```

By passing a generic family instead of a specific font, the browser chooses an available system font from that category. The exact face depends on the operating system, browser, language, and installed fonts.

Generic families provide a resilient fallback and can also help an interface feel native to its platform. A product that needs a specific visual identity can load a *web font*.

### Web fonts

A web font is a font resource downloaded by the browser rather than assumed to be installed on the user's device. It can be declared with `@font-face` or loaded through a font service.

For example, this is the snippet that Google Fonts provides, if we want to use [Roboto](https://fonts.google.com/specimen/Roboto), one of their hosted web fonts:

```html
<link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
```

This HTML snippet will make the web font available for us to use in our CSS. Here's how we'd use it:

```css
font-family: 'Roboto', Arial, sans-serif;
```

When using a web font, it's customary to surround its name in quotation marks, like `'Roboto'`. This is technically only required if the font name has multiple words, but it's a worthwhile convention, to make clear that it refers to a custom web font.

I'm also specifying multiple comma-separated fonts here. This is known as a *font stack*. The idea is that the browser will use the first available font from the list. If Roboto isn't available (eg. because the download failed, or it's simply taking too long), we'll use Arial instead. And if the user's device doesn't have Arial, it'll fall back to the system-default sans-serif font.

In production, decide deliberately whether to self-host or use a font service. Self-hosting gives direct control over caching, subsetting, and third-party requests; a service may simplify delivery. Performance and privacy depend on the actual files, cache headers, request flow, and applicable requirements.

## Typical text formatting

Word processing software like Microsoft Word or Google Docs provide many ways to format text, and CSS has inherited some of these conventions.

We'll focus on the 3 most common formatting options:

- Bold
- Italic
- Underline

This section looks at how to accomplish those goals on the web.

### Bold text

We can create bold text with the `font-weight` property:

```css
font-weight: bold;
```

The property also accepts numeric values from 1 to 1000:

```css
/* Light, thin text*/
font-weight: 300;

/* Normal text */
font-weight: 400;

/* Heavy, bold text */
font-weight: 700;
```

`normal` maps to `400`, and `bold` maps to `700`. A static font exposes only its supplied faces; a variable font may support a continuous range of weights.

If the requested face is missing, the browser may synthesize a heavier appearance. Supplying the real face gives more predictable letter shapes and spacing; `font-synthesis` can control whether synthesis is allowed.

### Italic text

When we communicate in person, there are all sorts of non-verbal cues that signal what we mean. Emphasis is an important tool in this toolbox.

On the web, emphasis is generally represented by slanting the text at an angle. Angled text suggests that the words are being "leaned into".

We can apply italic text with this declaration:

```css
font-style: italic;
```

Similar to bold text, the browser can simulate italic text by rendering the characters at an angle. For best results, though, we should supply an italic character set.

### Underlined text

On the web, underlines carry a very specific meaning: they tend to be links.

We shouldn't, therefore, use underlines for visual effect, or to signify that something is important. It'll confuse users.

That said, not *all* links will need underlines. For example, navigation links in a site's header are rarely underlined, but it's clear from their presentation that they serve as links.

We can toggle an element's underline with the `text-decoration` property:

```css
/* remove underlines from navigation links: */
nav a {
  text-decoration: none;
}
```

### Styles and semantics

CSS allows us to change the cosmetic presentation of text, but it doesn't affect the semantic meaning of the markup. For that, we need to use specialized HTML tags.

The `<strong>` HTML tag is meant to convey that an element is critically important or urgent, like “**Warning: Product may explode if shaken**”.

The `<em>` HTML tag is used for emphasis, the way one might emphasize a particular word in a sentence, like “these pretzels are making me *thirsty*.”

**Semantics are important because not everyone perceives the visual styling.** Assistive technologies can expose importance and emphasis to users, although the exact spoken treatment varies by screen reader and voice settings.

That said, this applies specifically to “copy”, the text content on our websites. We don't need to follow the same rules when it comes to UI elements. For example, we might want to make an input's `<label>` bold, and we can do this purely in CSS, without using a `<strong>` tag.

> **<b> and <i>?**
>
> `<b>` and `<i>` remain valid HTML, but they do not mean “important” and “emphasized”:
>
> - `<b>` is used to draw attention to text *without* implying that it's urgent or important.
> - `<i>` is used to highlight “out of place” content, like a foreign word, or the internal thoughts that a character is having in fiction.
>
> Choose the element that matches the content's meaning. Use CSS when the change is purely visual.

## Alignment

Another word-processing concern: how do we tweak text alignment?

We can shift characters horizontally using the `text-align` property:

```html
<p class="left">
  This paragraph uses the default “left” alignment.
</p>
<p class="right">
  This one, meanwhile, pops over to the other side! It flips the default behaviour.
</p>
<p class="center">
  Finally, we end in the middle.
</p>
```

`text-align` affects inline content inside a block, including text and inline images. It does not move the block itself. For interfaces that support both left-to-right and right-to-left writing, prefer logical values such as `start` and `end` when they express the intended relationship.

> **Language directions**
>
> This example assumes a left-to-right language such as English. In international products, test alignment, punctuation, and mixed-direction content with the actual languages rather than treating `left` and `right` as universal reading directions.

## Text transforms

We can tweak the formatting of our text using the `text-transform` property:

```css
/* RENDER WITH ALL CAPS */
text-transform: uppercase;

/* Capitalize The First Letter Of Every Word */
text-transform: capitalize;
```

Why use `text-transform` when we can edit the HTML? It's advisable to use this CSS so that the “original” casing can be preserved.

In the future, we may wish to undo the ALL-CAPS treatment. If we had edited the HTML, we'd have to track down and change every single instance. But if we do it in CSS, we only have to remove a single declaration!

## Spacing

We can tweak the spacing of our characters in two ways.

1. We can tweak the horizontal gap between characters using the `letter-spacing` property.
2. We can tweak the vertical distance between lines using the `line-height` property.

```html
<style>
 /* Try tweaking these properties! */
 h3 {
 letter-spacing: 3px;
 }

 p {
 font-size: 1rem;
 line-height: 1.5;
 }
</style>

<h3>About Us</h3>
<p>
  The Lumen Group was founded in 1984 in Berlin, Germany. We create purposeful products for the next generation of leaders and executives, luminaries and visionaries of tomorrow.
</p>
```

`line-height` is a bit of an odd duck because it takes a *unitless number*. This number is multiplied by the element's `font-size` to calculate the actual line height.

As an example, suppose we have the following CSS:

```css
p {
  font-size: 2rem;
  line-height: 1.5;
}
```

We can calculate the actual height of each line by multiplying the font size (2rem) by the line-height (1.5), for a derived value of 3rem.

The initial value of `line-height` is `normal`; its used value depends on the font and browser. For body copy, a unitless value around `1.5` is a useful starting point, but typography should be tested with the actual font, measure, and language.

WCAG 1.4.12 does not require authors to set `line-height: 1.5`. It requires content to remain usable when users override text spacing to specified values, including 1.5 times the font size for line height. Unitless line heights are usually resilient because they scale with each element's own font size.

```css
p {
  line-height: 1.5;
}
```

`line-height` also accepts lengths and percentages, but a unitless value is usually the most resilient default because descendants inherit the number and multiply it by their own font size.

> **Careful with JSX!**
>
> If you use JSX and React, there's a bit of a gotcha here.
>
> If you use inline styles in React, you may be used to doing things like this:
>
> ```jsx
> function SomeComponent() {
>   return (
>     <p style={{ fontSize: 18 }}>
>       Hello World
>     </p>
>   );
> }
>
> // Turns into the HTML:
> // <p style="font-size: 18px">
> ```
>
> In this case, we're setting an element's `font-size` to `18px`. But we haven't specified the `px` unit: React supplies it for us automatically, to make our lives a little bit easier.
>
> **This won't work for line-height, though.** With line-height, unitless values are valid, and so React can't assume that you want it to use pixels.
>
> In this example, the line box is not 24px tall; it is *24 times the element's font size*:
>
> ```jsx
> export default function SomeComponent() {
>   return (
>     <p style={{ lineHeight: 24 }}>
>       Hello World
>     </p>
>   );
> }
> ```
>
> To solve this problem, you can specify the value as a string (`lineHeight: '24px'`), but the better solution is to do the math and use a unitless value:
>
> ```jsx
> export default function SomeComponent() {
>   return (
>     <p style={{ lineHeight: 1.5 }}>
>       Hello World
>     </p>
>   );
> }
> ```
