# Typography

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/07-typography

When web designers are learning how to design for the web, they're taught that text is the most important aspect. Remove the text from the page, and it becomes totally unusable. The same might not be true for images or colors or styles.

CSS gives us many levers we can pull to tweak the text on our page, and we'll go deep into them later on. For now, let's cover the fundamentals of styling text.

> **Just the beginning!**
>
> Hey there! Just a friendly reminder, this module is meant as a quick recap. We'll go *much deeper* into many of these ideas later in the course!
>
> For example, [Module 6](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/01-introduction) is all about typography and images, and we'll learn way more about how to style text on the web.

## Font families

We can change which font is used with the `font-family` property:

```css
font-family: Arial;
```

It's called a “family” because each font consists of multiple character sets: for example, “Roboto” includes 12 individual sets: 6 font weights, with 2 variants (normal and italic):

![Several different font weights and styles, shown stacked](../../images/01_fundamentals_recap_07_font_examples.png)

There are a handful of “web safe fonts”. These are fonts that come pre-installed on all major operating systems, like Arial, Times New Roman, Tahoma.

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

By passing a *category* instead of a specific font, the operating system will use its default system font from this category. For example, when specifying `sans-serif`, Windows 11 will use “Segoe UI”, while macOS Ventura uses [SF Pro](https://developer.apple.com/fonts/).

This can be useful if you want your site/app to feel “native” to its platform, but in general, we want to have our own branding! We can do this with a *web font*.

### Web fonts

A web font is a custom font that we load in our CSS, allowing us to use any font we like. For example, Airbnb developed its own font in-house called “Cereal”. They use it across their web and native applications.

We'll explore this concept in depth [later in the course](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/08-web-fonts). **For now, here's what we need to know:** we can drop a snippet into our HTML which will download this custom font onto the user's device, when they visit our site/app.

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

Note that in production settings, you will likely wish to self-host your web fonts, for optimal performance and GDPR compliance. We'll look at how to do this later in the course.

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

There's also a numbering system, from 1 to 1000, which lets us control the font weight more precisely:

```css
/* Light, thin text*/
font-weight: 300;

/* Normal text */
font-weight: 400;

/* Heavy, bold text */
font-weight: 700;
```

The default value for font weight is `400`, and the `bold` keyword maps to `700`.

If we only supply a single font weight, the browser will do its best to represent bold text by thickening the characters. It generally doesn't do a *great* job at this. We'll learn more in [Module 6](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/08-web-fonts#faux-bolds-and-italics).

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

**Semantics are important because not everyone can see the cosmetic styles.** For a variety of reasons, some people use assistive technologies like screen readers (software that reads the text using a synthesized voice) to help them navigate the web. When we use the `<em>` tag, for example, the synthesized voice will stress the syllable much like a human would!

That said, this applies specifically to “copy”, the text content on our websites. We don't need to follow the same rules when it comes to UI elements. For example, we might want to make an input's `<label>` bold, and we can do this purely in CSS, without using a `<strong>` tag.

> **<b> and <i>?**
>
> Before we had `<strong>` and `<em>`, we had `<b>` (for *bold*) and `<i>` (for *italic*). When HTML5 came around and introduced semantic markup, these two tags were deprecated.
>
> In the years since, however, these tags have been un-deprecated, and given new semantic meaning:
>
> - `<b>` is used to draw attention to text *without* implying that it's urgent or important.
> - `<i>` is used to highlight “out of place” content, like a foreign word, or the internal thoughts that a character is having in fiction.
>
> **Now, I'll be honest:** I rarely use `<b>` and `<i>` myself. I don't know why you'd want to draw attention to something that *isn't* important. And it isn't clear to me what the semantic benefits are of the `<i>` tag.
>
> It *is* important to use semantic HTML, and we'll see plenty of examples throughout this course. My personal opinion is that I'd rather focus on higher-impact things.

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

`text-align` is also capable of aligning other elements, like images. In general, though, we'll use other tools for those kinds of jobs. We should reserve `text-align` for text.

> **Language directions**
>
> This example assumes that we're rendering a left-to-right language like English. We should exercise caution when applying alignment in international products that support right-to-left languages like Arabic or Hebrew.
>
> We'll learn more about this in [the next module](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/03-cardinality).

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

By default, browsers come with a surprisingly small amount of line height. In Chrome, the default value is `1.15`. In Firefox, it's `1.2`.

These default values produce densely-packed lines of text which can be hard to read for people who are dyslexic or have poor vision. **To comply with accessibility guidelines, our body text should have a minimum line-height of 1.5.** This is according to [WCAG 1.4.12, Text Spacing guidelines](https://www.w3.org/WAI/WCAG21/Understanding/text-spacing.html).

```css
p {
  line-height: 1.5;
}
```

It's possible to pass other unit types (eg. pixels, rems), but I recommend always using this unitless number, so that the line-height always scales with the element's font-size.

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
> In this example, the lines aren't 24px tall, they're *24 times taller than normal*:
>
> ```jsx
> export default function SomeComponent() {
>  return (
>  <p style={{ lineHeight: 24 }}>
>       Hello World
>  </p>
>  );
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
>
> You can learn more about why pixels are a bad idea with `line-height` in my blog post, [“The Surprising Truth about Pixels and Accessibility”](https://www.joshwcomeau.com/css/surprising-truth-about-pixels-and-accessibility/).
