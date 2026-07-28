# Responsive Images

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/16-responsive-images

As we learned in Module 5, modern screens come in all sorts of configurations and densities. A new iPhone has a 3-to-1 ratio between hardware and software pixels. These are known as "high-DPI" displays.

If we render an image at its native size, it's going to be fuzzy on a high-DPI display. To keep things crisp, we need to serve different images depending on the screen's pixel ratio.

When exporting assets from the design tool, it's common to export 2 or 3 versions of the image. The ratio is generally included in the filename, like this:

- cat.jpg
  
  (300 × 300)
- cat@2x.jpg
  
  (600 × 600)
- cat@3x.jpg
  
  (900 × 900)

Let's talk about how we can use those assets properly.

> Image components
>
> Image optimization is a *huge* topic, and we're only going to scratch the surface of it in this course.
>
> If you use a meta-framework like Gatsby or Next, there's some good news: these tools come with battle-tested Image components that implement all the hard stuff for you:
>
> - next/image
> - gatsby-image
>
> These packages offer a ton of neat features out-of-the-box:
>

>
> 1. They create high-res variants and apply them automatically (the topic of this lesson)
> 2. They automatically generate and use next-gen image formats like .webp and .avif, gracefully falling back to jpg/png on unsupported browsers.
> 3. They implement lazy-loading, and some of them even support special effects, like embedding an SVG outline into the page whilst the image loads
>
> Unfortunately, to accomplish these goals, the framework needs to integrate with your build system, which is why you won't find these features built straight into React or Vue.
>
> If you're interested in learning more about image optimization, I strongly recommend Addy Osmani's insightful book, [Image Optimization](https://www.smashingmagazine.com/printed-books/image-optimization/).

## The srcset attribute

The quickest way to get up and running with responsive images is to use the `srcset` HTML attribute:

`srcset` is essentially a "plural" version of `src`. The browser will scan through the list and apply the first one that matches.

We keep a redundant `src` property strictly for older browsers: `srcset` enjoys [universal browser support](https://caniuse.com/srcset) amongst modern browsers, but the `src` attribute ensures that IE users will still see our images.

To help debug, the browser devtools will let you know which source is currently being served if you hover over the URL in the *Elements* pane:

![](../../images/07_typography_and_media_17_01_responsive_image_devtools.png)

> camelCase in JSX
>
> React expects all HTML attributes to be camelCase. This means that this attribute should be written as `srcSet`, not `srcset`.
>
> If you forget, a helpful console warning will let you know.

## The picture element

There's another way to solve the same problem: the `<picture>` element!

Here's what that looks like:

```html
<picture>
  <source
    srcset="
      https://courses.joshwcomeau.com/cfj-mats/responsive-diamond.png 1x,
      https://courses.joshwcomeau.com/cfj-mats/responsive-diamond@2x.png 2x,
      https://courses.joshwcomeau.com/cfj-mats/responsive-diamond@3x.png 3x
    "
  />
  <img
    alt=""
    src="https://courses.joshwcomeau.com/cfj-mats/responsive-diamond.png"
  />
</picture>
```

Structurally, this looks pretty similar to our `srcset` solution. We've essentially moved the `srcset` solution to a new `<source>` element, and wrapped the whole thing in a `<picture>`.

The benefit to this approach is that we can specify *multiple sources*. This allows us to supply different file formats:

If you're not familiar, AVIF is a fascinating new image format. It's based on the lessons learned in video compression, and it creates dramatically smaller images; in this example, the `.avif` version of our 3x image is 75% smaller than the `.png`!

`<picture>` allows us to use modern image formats in a safe way, by providing fallbacks for other browsers.

When the browser encounters a `<picture>` tag, it scans through the `<source>` children, and the individual paths within `srcset`. **The order matters:** When the browser finds a match, it will download the image from the server and show it to the user. We want our smallest files (AVIF) to be on top.

When I originally published this lesson, AVIF hadn’t yet made it into all modern browsers, but things have changed quite a bit. As of April 2026, AVIF is supported in all major browsers since January 2024, and it’s [sitting around 95% support](https://caniuse.com/avif). So, really, *most* people will load the optimized `.avif` image, but it’s always a good idea to have fallbacks for folks on older or more niche browsers.

Here are some resources, if you're interested in learning more about modern image formats, or using them in your applications:

- “AVIF Has Landed”
  
  , an introductory article by Jake Archibald.
- Squoosh
  
  , a webapp created by Google to allow comparison and conversion between modern image formats.

> Why so funky?
>
> The `<picture>` element has been rightly criticized for being overly complex. Why does it need to have a nested `<img>` tag? Can't it just be its own thing?
>
> In fact, there's a very good reason for the bewildering structure: backwards-compatibility.
>

>
> HTML is an incredibly forgiving language. If it sees an element that it doesn't recognize, it treats it like a `<div>` and moves on. If we were to view the above code in a legacy browser, it would be interpreted as this:
>
> ```html
> <div>
>   <div></div>
>   <div></div>
>   <img
>     alt=""
>     src="https://courses.joshwcomeau.com/cfj-mats/responsive-diamond.png"
>   />
> </div>
> ```
>
> Buried inside our modern `<picture>` element is a plain ol' `<img>` tag. It may not be the most optimal format or size, but that's way better than not having an image at all.
>
> Nowadays, `<picture>` is [widely supported across all major browsers](https://caniuse.com/picture), but that wasn’t always true.

### Styling and targeting picture elements

Because `<picture>` breaks what was a single element (`img`) into multiple elements (`picture`, `source`, `img`), it may not be clear how to style it.

First, we should ignore `<source>` tags from a styling perspective. They're essentially metadata: they aren't visible, and shouldn't be targeted.

Next, it's important to understand that no matter which source is selected, the `<img>` tag will always be used, and it acts like any other image tag. The sources exist to "swap out" the `src` attribute. We want to add additional properties, like alt text, to the `<img>` tag, and not to `<picture>` or `<source>`.

Finally, the `<picture>` element behaves like a `<span>`, an inline wrapper that wraps around the `<img>` tag*.

This `<picture>` wrapper comes in handy. For example, we can use it to our advantage inside a Flex container:

## Deciding which to use

There's no doubt about it: the `<picture>` element can do some pretty cool stuff. We've only scratched the surface!

It can also add quite a bit of friction to our work, however. If we want to support 3 media types and 3 device pixel ratios, we need to generate 9 images for every image! This can be very tedious if you don't have a process to do it automatically.

You'll need to find the right balance for you and your team.

As mentioned at the start of this article, there are projects that exist to solve these problems for you, things like [next/image](https://nextjs.org/docs/api-reference/next/image) and [gatsby-image](https://www.gatsbyjs.com/plugins/gatsby-image/). They do have some tradeoffs of their own, but they can reduce a lot of the associated friction.
