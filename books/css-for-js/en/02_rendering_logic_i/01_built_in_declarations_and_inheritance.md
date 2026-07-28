# Built-in Declarations and Inheritance

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/01-built-ins-and-inheritance

![Rendering Logic I cover](../../images/02_rendering_logic_i_01_cover.png)

Fundamentally, the goal of CSS is to allow you to control the appearance and layout of your app's content.

You don't quite start with a blank canvas; HTML tags do include a few minimal styles. For example, here are the built-in styles for `<a>` tags, in Chrome 86:

```css
a {
  color: -webkit-link;
  cursor: pointer;
  text-decoration: underline;
}
```

These styles are part of the *user-agent stylesheet*. Each browser includes their own stylesheet full of base styles like this. There are some hard rules in the HTML specification, but for the most part, each browser comes up with its own default styles. That's why focus rings look so different across browsers!

In the past, it was common to use a CSS reset? to strip away many of these default user-agent styles. These days, though, browsers are a bit more consistent in how they render elements, and there's a growing awareness that we shouldn't expect our sites/applications to be *identical* across browsers and devices.

> My personal Global Styles template
>
> Whenever I start a new project, I rely on a set of baseline functional CSS rules. I share these global styles over on my blog:
>
> - A Modern CSS Reset

> Chrome's source code
>
> If you're curious to learn more about the user-agent stylesheet, you can view the [full stylesheet for the Chrome browser](https://source.chromium.org/chromium/chromium/src/+/master:third_party/blink/renderer/core/html/resources/html.css), from its source code.
>
> This stylesheet includes lots of obscure CSS. It's interesting, in an academic sense, but there's not much practical benefit in studying it.

## Inheritance

Let's say we have a pink paragraph with some emphasized text:

```html
<style>
  p {
    color: deeppink;
  }
</style>

<p>
  I know <em>you</em> are, but what am I?
</p>
```

Notice that there's an `<em>` tag wrapping around the word `you`.

How come the word `you` is colored pink? If you think about it, we haven't applied any styles to the `em` element, only to paragraphs.

The answer is that *certain* CSS properties *inherit*. When I apply a `color` to an element, that value gets passed down to all children and grand-children.

Not all CSS properties are inheritable, though. Let's look at another example:

```html
<style>
  p {
    border: 1px solid hotpink;
  }
</style>

<p>
  I know <em>you</em> are, but what am I?
</p>
```

It's a similar situation, but instead of applying a pink text color, we apply a pink border.

Notice that the `border` value *doesn't* get passed down to the `em`. We still only have 1 border, and it's around the entire paragraph.

If we explicitly add the same `border` value to both paragraphs *and* emphasis tags, we see a second border within our paragraph:

```html
<style>
  p, em {
    border: 1px solid hotpink;
  }
</style>

<p>
  I know <em>you</em> are, but what am I?
</p>
```

If you've worked with CSS for a while, this behaviour probably isn't surprising to you, but it's a bit weird when you think about it!

The people who wrote the CSS spec opted to make certain properties inheritable for convenience. It's a DX? thing. It would be super annoying if we had to keep re-applying the same text color styles to every child and grand-child of a container.

Most of the properties that inherit are typography-related, like `color`, `font-size`, `text-shadow`, and so on. You can find a more-or-less complete [list of inheritable properties](https://www.sitepoint.com/css-inheritance-introduction/#list-css-properties-inherit) on SitePoint.

### It's prototypal!

> Video skipped.

Code snippets from the above video, in case you want to play around:

```js
class Main {
  color = 'black'
}

class Paragraph extends Main {
  backgroundColor = 'red'
}

class Span extends Paragraph {
}

const s = new Span();

console.log(s.color);
```

```html
<main style="color: black;">
  <p style="color: red;">
    Hello <span>World</span>
  </p>
</main>
```

### Forcing inheritance

Occasionally, you may wish to have a property inherit even when it wouldn't normally do so.

A good example is link colors. By default, anchor tags have built-in styles that give unvisited, inactive links a blue hue:

```html
<p>
  This paragraph contains <a href="#">a hyperlink</a>!
</p>
```

As we saw earlier, these are the “built-in” styles for `<a>` tags:

```css
a {
  color: -webkit-link;
  cursor: pointer;
  text-decoration: underline;
}
```

The trouble is that even though `color` is an inheritable property, **it's being overwritten by the default style**, `color: -webkit-link`?.

We can fix this by explicitly telling anchor tags to inherit their containing text color:

```html
<style>
  a {
    color: inherit;
  }
</style>

<p>
  This paragraph contains <a href="#">a hyperlink</a>!
</p>
<p style="color: red;">
  This is a red paragraph with <a href="#">another link</a>.
</p>
```
