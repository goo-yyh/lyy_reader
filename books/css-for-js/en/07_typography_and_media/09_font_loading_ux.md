# Font Loading UX

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/09-font-display

When a person visits our site for the first time, they'll need to download all of the web font files we're using*.

This doesn't happen instantaneously. In most cases, our HTML will be ready-to-go while the font files are still zipping around the internet.

What should we do?

There are two main options:

1. Wait until the web font has been downloaded before showing any text.
2. Render the text in a "fallback" font, one that is locally installed on the user's device.

Both of these options introduce problems. With Option 1, we're depriving the user of the text they care about. With Option 2, the experience can be quite jarring, flipping between fonts and causing layout shifts.

Option 1 is colloquially known as **FOIT** — Flash Of Invisible Text. Option 2 has been called **FOUT** — Flash Of Unstyled Text.

As long as users need to download web fonts when they visit our page, this problem will exist. Fortunately, however, we can improve things a bit with some modern CSS.

> Works on my machine
>
> It may surprise you to learn that this is a problem. It's likely that you've never experienced any flashes of unstyled/invisible text, when viewing your application on your machine!
>
> There are some things to keep in mind:
>
> - On localhost, the font can be downloaded instantly, so you won't encounter this problem.
> - In production, you'll only notice this the first time you visit the page, since the browser will cache it for your site.
> - You might already have the font installed locally on your machine.
> - Your internet connection might be significantly faster than the worldwide average.
>
> For a more realistic picture of how your users see your application, you should [throttle your network speeds](https://developer.chrome.com/docs/devtools/network/#throttle) and [disable local fonts](https://developer.chrome.com/blog/new-in-devtools-86/#emulate-local-fonts).

## The font-display property

To control how a font should be rendered before it's available, we can take advantage of the `font-display` property.

It's included in our `@font-face` statement:

```css
@font-face {
  font-family: 'Great Vibes';
  src: url('/fonts/great-vibes.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap; /* 👈👈👈 */
}
```

When we add the Google Font snippet, it includes a query parameter that sets this property:

![Code snippet showing the Google Fonts stylesheet link, with “display=swap” highlighted](../../images/07_typography_and_media_09_01_code_snippet_showing_the_google_fonts_stylesheet_link_with_display_swap_highlighted.png)

In order to understand this property, we need to talk about the *font-display timeline*.

The moment an HTML element tries to render text in our web font, a timer starts. Like a hockey game, there are 3 periods:

- The block period
  
  . During this time, the text will be painted in an invisible ink, so that no text is visible. It'll render the font ASAP if it becomes available during this period.
- The swap period
  
  . During this time, a fallback font is rendered (the first available font in the font stack). If the web font becomes available during this period, it gets swapped in immediately.
- The failure period
  
  . If the font isn't loaded during the block or swap periods, it stops trying, and will keep showing the fallback font no matter what happens with the web font.

How long are each of these periods? It depends on the `font-display` property. Essentially, **`font-display` is a way to control the length of each window**.

Let's go through the options:

### Block

Legend:

- Block
  
  Period
- Swap
  
  Period

0 Seconds

`font-display: block` prioritizes the availability of the font over everything else. It has a relatively-long block period, and an infinite swap period.

The specification doesn't provide explicit time durations for these periods, but it does provide recommended maximums. For `font-display: block`, the block period should be no more than 3 seconds.

This value should only be used when the font is absolutely critical. For example, if you use an icon font, we really do want the font to be loaded before the "text" is shown, otherwise we might see random letters instead of the icons. As we'll learn later in this module, though, icon fonts in general should be avoided.

### Swap

Legend:

- Block
  
  Period
- Swap
  
  Period

0 Seconds

With `font-display: swap`, there is little to no block period*, and an infinitely-long swap period. The goal is to get text rendering as quickly as possible.

This is the value that Google Fonts uses. It's a good option, but I think there's a better one for most cases.

### Fallback

Legend:

- Block
  
  Period
- Swap
  
  Period
- Failure
  
  Period

0 Seconds

`font-display: fallback` is the most intricate value, and I think it strikes the perfect balance.

It features a very-short block period (about 100ms), and a moderate swap period (about 3s).

**This is my preferred value.** I use it in all of my projects. It prioritizes a smooth user experience above all else:

- On speedy connections, it's likely that the font can be downloaded within the block period, preventing an uncomfortable flash between font families
- On very slow or intermittent connections, the fallback font is used forever, preventing a random flash between fonts seconds/minutes after the page has loaded.

> Ransom note effect
>
> For `font-display` values that have a failure period (`fallback` and `optional`, discussed next), there is a small chance that certain fonts in the family won't be loaded.
>
> Let's imagine that we use 3 different font weights with our web font, and the user is on a slow connection. Here's how long they take to load:
>
> | Font Name | Load Time |
> | --- | --- |
> | `font-regular.woff2` | 2.1 seconds |
> | `font-medium.woff2` | 2.8 seconds |
> | `font-bold.woff2` | 3.4 seconds |
>
> *Regular* and *medium* load quickly enough that they're swapped in, but *bold* takes too long; by the time it loads, we're in the failure period, and so the fallback font is kept.
>
> This means that bold text (eg. headings, `<strong>` elements) will use a different font family, leading to what the CSS specification charmingly calls a “ransom note” effect.
>
> To be clear, the odds of this happening are very low. In my experience, web fonts tend to come in around the same time. But if you want to guarantee it doesn't happen, you can use `font-display: swap`, or use a variable font (discussed in the next lesson).

### Optional

Legend:

- Block
  
  Period
- Failure
  
  Period

0 Seconds

Finally, `font-display: optional` is a great choice when the font is a subtle improvement, but not really very important. It features a short block period (100ms or less), and no swap period at all. If the font doesn't load immediately, it won't be used at all.

Generally, this value means that users will see the fallback font for their first page, but the web font for all subsequent pages. The first page view loads the font in the background, to be applied on the *next* page view.

It means that almost everyone will see the fallback font on their first visit, but there won't be any flashes of unstyled text, and no layout shifts caused by a slow-loading font.

**So, which value should you use?** Ultimately, there's no “right” answer. I prefer `font-display: fallback` because I think it strikes the right balance for *my* projects, but you may have different priorities.

## Font matching

If you use a font-display with a swap period (everything except *optional*), there's a good chance that the rendered text will flip from one font to another. If the fonts are very different in size/shape, this can cause a pretty unpleasant layout shift:

Browsers have recently begun implementing a new feature called "font descriptors" (also known as f-mods). These let us tweak the characteristics of our fallback font to match the web font, for a much-less-jarring swap.

Here's what it looks like:

```css
@font-face {
  font-family: "Great Vibes";
  src: url('/fonts/great-vibes.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Fallback";
  size-adjust: 95%;
  ascent-override: 90%;
  descent-override: 20%;
  src: local("Arial");
}

body {
  font-family: "Great Vibes", "Fallback", sans-serif;
}
```

`size-adjust`, `ascent-override`, and `descent-override` all control the vertical size/position of the text. `size-adjust` is similar to `font-size`, `ascent-override`/`descent-override` are similar to `line-height`.

As I write this in January 2023, Chrome/Firefox/Edge have implemented the first category, and several tools have popped up to take advantage of it:

- Fallback Font Generator
  
  , a tool to help you come up with appropriate
  
  size-adjust
  
  ,
  
  ascent-override
  
  , and
  
  descent-override
  
  values.
- Fontaine
  
  , a plugin that automatically calculates and applies
  
  size-adjust
  
  ,
  
  ascent-override
  
  , and
  
  descent-override
  
  .
- next/font
  
  applies these same optimizations, for folks using Next.js.

I did some experimentation on my blog, and found I had best results using the “Fallback Font Generator” tool to manually tweak things. I chose Verdana as my fallback font, since it looked the most-similar to Wotfard, the web font I use.

Here's the result:

It's not perfect, but it's a heck of a lot better than it was before!

In terms of browser support, `size-adjust` has been available across all modern browsers since 2023. `ascent-override`/`descent-override` have [not yet been added to Safari](https://caniuse.com/wf-font-metric-overrides) as of March 2026, but that shouldn’t stop you from experimenting with this stuff! Even if the properties have no effect for ~20% of users, the remaining 80% will still benefit from this optimization.

You can learn more about f-mods here:

- Intro to f-mods from Simon Hearne
