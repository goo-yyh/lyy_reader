# Text Rendering

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/02-text-rendering

Here's a question for you: if you took the *exact same* HTML and CSS and viewed it in two different browsers, would it appear identical?

I was curious about this, so I went about capturing some screenshots, controlling for variables like viewport size. Here's the results:

### Safari, macOS

![A screenshot of a Wikipedia article, taken on a macOS computer running Safari](../../images/07_typography_and_media_02_01_a_screenshot_of_a_wikipedia_article_taken_on_a_macos_computer_running_safari.png)

### Chrome, macOS

![A screenshot of a Wikipedia article, taken on a macOS computer running Chrome](../../images/07_typography_and_media_02_02_a_screenshot_of_a_wikipedia_article_taken_on_a_macos_computer_running_chrome.png)

Toggle

Expand

Overall, I'd say that things are pretty similar, but definitely not identical down to the pixel.

One thing that stands out to me is that the precise placement of each character differs between browsers. Here's a zoomed-in version:

### Chrome, macOS

![A zoomed-in screenshot, showing a chunk of text in Chrome](../../images/07_typography_and_media_02_03_a_zoomed_in_screenshot_showing_a_chunk_of_text_in_chrome.png)

### Safari, macOS

![A zoomed-in screenshot, showing a chunk of text in Safari](../../images/07_typography_and_media_02_04_a_zoomed_in_screenshot_showing_a_chunk_of_text_in_safari.png)

Toggle

Expand

The most substantial tweak between these two screenshots is around the commas — Chrome tucks the commas closer to the preceding word than Safari. But if you look closely, you'll notice that *most of the letters* shift very slightly between browsers.

## Kerning

To the best of my understanding, the reason that the letter placement is slightly different between browsers is that the browsers implement different **kerning algorithms**.

Kerning refers to the spacing between individual characters. Characters are nudged left or right so that they "feel" right. This process is half art, half science.

Naturally, the browser doesn't do any kerning for `monospaced` fonts, since those characters need to align neatly into columns.

Using CSS, we can opt to disable kerning altogether with `font-kerning: none`, but we aren't offered any fine-grained control. `letter-spacing`, the property that allows us to increase/decrease the space between individual characters, acts as a "kerning multiplier" — it amplifies whatever kerning the browser decides on.

Say Hello To Our Special Guest, HANK GREEN!!

font-kerning

normal

none

letter-spacing

> Custom kerning?
>
> Over the course of my career, I can think of a few times when designers asked me to tweak the kerning for a particularly important heading.
>
> We can do this with a few steps:
>
> 1. Disable the built-in kerning with
>
>   font-kerning: none
>
>   .
> 2. Wrap each letter in a span.
> 3. Shift letters closer/further using
>
>   letter-spacing
>
>   , picking custom values for each span.
>
> If you don't have a designer by your side guiding these adjustments, you should proceed with caution. It takes a long time to develop an instinct for kerning, and if you're not careful, you might wind up making things look worse!
>
> If you're interested in improving your kerning skills, [a super-neat kerning minigame](https://type.method.ac/) can help you practice.

## Text Rasterization

In addition to the role that browsers play, the browser's *operating system* also affects how typography is rendered. Here's the same website in the same browser, but across two different operating systems:

### Chrome, Windows 10

![A screenshot of a blog post, taken on a Windows 10 PC running Chrome](../../images/07_typography_and_media_02_05_a_screenshot_of_a_blog_post_taken_on_a_windows_10_pc_running_chrome.png)

### Chrome, macOS

![A screenshot of a blog post, taken on a macOS computer running Chrome](../../images/07_typography_and_media_02_06_a_screenshot_of_a_blog_post_taken_on_a_macos_computer_running_chrome.png)

Toggle

Expand

These screenshots were taken [from my blog](https://www.joshwcomeau.com/blog/the-post-developer-era/). Despite using the exact same CSS and the same webfont ([Wotfard](https://www.atipofoundry.com/fonts/wotfard)), the text winds up looking quite different!

To understand what’s going on here, we need to learn about **rasterization and anti-aliasing**.

In the very early days of computing, fonts were essentially collections of images. Each character was represented by a single picture. A "font" was a big repository of images, one for each character at each font size. This is known as a "bitmap font".

Bitmap fonts are still a thing today, but they're rare. It's much more common for fonts to use *vector* formats like ttf, otf, svg, and woff/woff2. In a vector font, we store a mathematical set of instructions for each character.

The main benefit to a vector font is that it can be scaled to any size without the letters becoming pixellated and blurry.

In order to turn a vector font into characters on a screen, though, the browser has to figure out which color to make each pixel, a process known as *rasterization*.

Wikipedia has a [great article on font rasterization](https://en.wikipedia.org/wiki/Font_rasterization), which digs into the different methods that can be used to render text.

The simplest method involves filling in any pixels that the vector path crosses over. In this example, we draw the letter "A" by coloring in the relevant pixels:

It reminds me of those CAPTCHAs, where you have to click each square that includes a stop sign or a traffic light.

As you might imagine, this method of rasterization produces sharp, pixellated text:

![A grainy close-up screenshot of the word 'sample'](../../images/07_typography_and_media_02_07_a_grainy_close_up_screenshot_of_the_word_sample.png)

To make the text appear smoother, the browser can apply "anti-aliasing". Here are a couple examples, from Wikipedia:

| ![](../../images/07_typography_and_media_02_08_wiki_no_hinting.png)Basic anti-alias algorithm. | ![](../../images/07_typography_and_media_02_09_wiki_hinting.png)Anti-aliasing using hintsembedded in the font file. |
| --- | --- |

So why does our text look different across machines? I believe that both the browser and the operating system play a role in the rasterization and anti-aliasing process. Different algorithms produce different results.

For example, Windows infamously uses *colors* during their anti-aliasing, adding an orange edge on the left and a blue edge on the right. As far as I know, no other operating systems do this. I have no idea why Windows does. 😅

![A closeup of Windows tex showing weird colorful anti-aliasing](../../images/07_typography_and_media_02_10_a_closeup_of_windows_tex_showing_weird_colorful_anti_aliasing.png)

Can we change the text rasterization in CSS? Kind of… but it's complicated.

## Font Smoothing

You may have heard of the `-webkit-font-smoothing` property.

This property allows us to switch which aliasing algorithm the browser uses. But, tragically, it only works on macOS, and only in Chrome/Safari/Edge (not Firefox).

If you happen to be viewing this in a compatible browser, you can switch between these rendering algorithms here:

Say Hello To Our Special Guest, Hank Green!!

-webkit-font-smoothing

subpixel-antialiased (default)

antialiased

none

Here are close-ups that compare the 3 values:

| subpixel-antialiased (default) | antialiased | none |
| --- | --- | --- |
| ![](../../images/07_typography_and_media_02_11_fs_spa.png) | ![](../../images/07_typography_and_media_02_12_fs_aa.png) | ![](../../images/07_typography_and_media_02_13_fs_none.png) |

“Subpixel antialiasing” is a fancy technique that uses the R/G/B elements of a pixel to produce more-precise anti-aliasing. This zoomed-in photo from Wikipedia demonstrates the technique:

![](../../images/07_typography_and_media_02_14_subpixel_rendering_example.png)

Essentially, we can increase the *perceived* resolution by "borrowing" a single color from a neighboring pixel. This bit of extra thickness can be useful for anti-aliasing algorithms.

### Fool your eyes!

Try moving your head closer / further from the monitor. When close-up, you should be able to see the 3 color bands. Further away, the text should appear white.

It's a good demonstration of how monitors work! Our eyes can be tricked into seeing white by combining the 3 primary colors.

When this property was added to Apple devices over a decade ago, it helped produce crisper text.

A lot has changed since then, though.

For one thing, our pixel arrangements have gotten more complex. If you look at a modern device's screen under a microscope, you'll discover some pretty creative pixel arrangements.

For example, check out the Apple Watch and the iPhone XS Max:

![](../../images/07_typography_and_media_02_15_pixel_closeup_apple_watch.jpg)

![](../../images/07_typography_and_media_02_16_pixel_closeup_iphone.jpg)

(Sources: [Apple Watch](https://9to5mac.com/2015/07/07/apple-watch-display-pixels/) and [iPhone](https://www.displaymate.com/Diamond_45s.html))

Another big thing has changed too. Most displays are "high-DPI". As we saw in the last module, this means that every software pixel is being mapped onto multiple hardware pixels.

Modern iPhones have a 3x device pixel ratio, which means each software pixel is being represented by 9 hardware pixels.

Given how *tiny* modern pixels are, do we get any benefit from subpixel antialiasing? Apple doesn't think so.

Since macOS Mojave, released in 2018, Apple has *disabled subpixel antialiasing by default*. If you use a retina display, subpixel antialiasing appears to do more harm than good, creating muddier, less-legible text.

Confusingly, however, macOS browsers like Chrome and Safari don't "inherit" the system default. We need to explicitly flip it to use `antialiased`:

```css
*, *:before, *:after {
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}
```

> Bad for accessibility?
>
> You may have heard that changing this property is an accessibility risk, because antialiased text is less legible. A widely-shared 2012 article, [“Stop ‘Fixing’ Font Smoothing”](https://usabilitypost.com/2012/11/05/stop-fixing-font-smoothing/), made the case that subpixel-antialiasing was inherently superior, and produced crisper text than the `antialiasing` alternative.
>
> I believe that this was true in 2012, but I don't think it's the case anymore.

### Other browsers

`-webkit-font-smoothing` only works on macOS Chrome/Safari/Edge. Unless you're building an Apple fanclub site, this will almost certainly be a minority of users. What about for everyone else?

macOS Firefox comes with an alternative property, `-moz-osx-font-smoothing`, but it only lets us toggle between `grayscale` and `auto`. And, in most cases, `auto` defaults to `grayscale`. I've experimented with this property, and haven't noticed any difference whatsoever.

And on Windows, there are no properties at all. Windows does have a subpixel-antialiasing algorithm called ClearType, but it isn't exposed in CSS.

In my anecdotal experience, I've noticed that macOS Firefox has the chunky subpixel look, whilst Windows browsers have the thinner antialiased look.

Take a look for yourself:

| macOS Chrome, subpixel | macOS Chrome, antialiased | Windows Chrome | macOS Firefox |
| --- | --- | --- | --- |
| ![](../../images/07_typography_and_media_02_17_fs_blog_chrome_spa.png) | ![](../../images/07_typography_and_media_02_18_fs_blog_chrome_antialiased.png) | ![](../../images/07_typography_and_media_02_19_fs_blog_windows.png) | ![](../../images/07_typography_and_media_02_20_fs_blog_firefox.png) |

Admittedly, I haven't tested this across a wide range of Windows devices, so your mileage may vary.

> Just what is “WebKit”, anyway?
>
> WebKit is a browser rendering engine developed by Apple*, and used in Safari on macOS, and all mobile browsers on iOS (Safari, Chrome, Firefox, etc).
>
> Early versions of Chrome and Opera also used WebKit, across all platforms (Windows, macOS, Android). In 2013, Google announced that it was forking WebKit to create its own rendering engine, Blink.
>
> Nowadays, Chrome and Microsoft Edge also use Blink as their rendering engine.
>
> This means that just about every major browser has its roots in the WebKit codebase. This history helps explain why `-webkit` prefixes are supported in many non-Safari browsers!
