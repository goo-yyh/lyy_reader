# Text Styling

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/06-text-styling

In the first module of this course, we covered the [fundamentals of typography](https://courses.joshwcomeau.com/css-for-js/00-recap/07-typography), things like creating bold/italic text, font sizes, and text alignment.

In this lesson, we're gonna expand on that knowledge. We'll learn a few more tricks, and see how text layout intersects with some of the stuff we've learned in the other modules.

## Line length

Have you ever tried to read Wikipedia on a very large screen? Until recently, it looked like this:

![Screenshot of a wikipedia article about Orange Shirt Day, a Canadian event raising awareness about the Indian residential school system. The text is very wide, since it was taken on a large screen.](../../images/07_typography_and_media_06_01_screenshot_of_a_wikipedia_article_about_orange_shirt_day_a_canadian_event_raising_awareness_about_the_indian_residential_school_system_the_text_is_very_wide_since_it_was_taken_on_a_large_screen.png)

Until a design refresh in 2026 (which introduced narrow/wide mode), Wikipedia didn’t constrain the maximum width. It used to grow as wide as it could.

This might seem like a good thing, since it makes use of all available space, but it makes the text much harder to read. Having to scan such wide lines tends to fatigue our eyes. And when we reach the end of a line, it's hard to figure out which line is next.

When I encounter text like this on the web, I wind up needing to use text selection in order to track where the line wraps:

Research on the ideal line length is a bit mixed, but most sources agree that the acceptable range is [between 50 and 75 characters per line](https://baymard.com/blog/line-length-readability).

Fortunately, CSS has a built-in unit for this purpose—the `ch` unit:

```html
<style>
  p {
    max-width: 50ch;
    margin-bottom: 1em;
  }
</style>

<p>
  Many poor golf courses are made in a futile attempt to eliminate the element of luck. You can no more eliminate luck in golf than in cricket, and in neither case is it possible to punish every bad shot. If you succeeded you would only make both games uninteresting.
</p>
<p>
  It is an important thing in golf to make holes look much more difficult than they really are. People get more pleasure in doing a hole which looks almost impossible, and yet is not so difficult as it appears.
</p>
<p>
  Excerpt taken from <cite>GOLF ARCHITECTURE</cite> by Dr. A Mackenzie, published 1920.
</p>
```

`1ch` is equal to the width of the `0` character, at the current font size.

Does setting a width of `50ch` mean that we'll get an average of 50 characters per line? Not exactly. Depending on your font, the `0` character might be significantly thinner or thicker than average.

On this platform, I use a font called [Wotfard](https://www.atipofoundry.com/fonts/wotfard). Wotfard's “0” is chunky: I've found that 50ch creates line lengths around 70 characters long.

Ultimately, we don't need to be *too* precise here. As long as we're somewhere near the sweet spot of 50-75 characters, our users will have a pleasant reading experience.

## Text alignment

In [Module 4](https://courses.joshwcomeau.com/css-for-js/04-flexbox/02-cardinality), we saw how Flexbox can be used to precisely control the distribution of elements, including paragraphs.

You may wonder: does `text-align` still have a role to play, in a Flexbox / Grid world?

It does seem like the two approaches can be used interchangeably, within a Flex column:

```html
<style>
  .with-text-align {
    text-align: center;
  }

  .with-flexbox {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  p {
    padding: 16px;
  }
</style>

<div class="with-text-align">
  <p>Hello there!</p>
  <p>These paragraphs are centered</p>
</div>

<hr />

<div class="with-flexbox">
  <p>Hello there!</p>
  <p>These paragraphs are centered</p>
</div>
```

In fact, though, they do very different things. Check out this example:

```html
<style>
  .with-text-align {
    text-align: center;
  }

  .with-flexbox {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  p {
    max-width: 50ch;
    padding: 16px;
  }
</style>

<div class="with-text-align">
  <p>
    It is advisable to drain golfing land much more thoroughly and efficiently than ordinary farm land, but, on the other hand, by exercising a little thought it can be done much more cheaply. For the purpose of golf it is not only unnecessary to drain as deeply as is customary for agricultural purposes, but it is much cheaper and more satisfactory to adopt a system of shallow drains.
  </p>
</div>

<hr />

<div class="with-flexbox">
  <p>
    It is advisable to drain golfing land much more thoroughly and efficiently than ordinary farm land, but, on the other hand, by exercising a little thought it can be done much more cheaply. For the purpose of golf it is not only unnecessary to drain as deeply as is customary for agricultural purposes, but it is much cheaper and more satisfactory to adopt a system of shallow drains.
  </p>
</div>
```

What's going on here? Well, `text-align: center` moves all of the individual characters to the middle of each line, the way you'd expect centering to work in a rich text editor.

`align-items`, though, is more about layout alignment. It positions *the paragraph as a block*. It doesn't affect the individual characters within that block.

We can see what's going on more clearly by adding a pink border to each paragraph:

![The code playground result from above, with a pink border around each paragraph](../../images/07_typography_and_media_06_02_the_code_playground_result_from_above_with_a_pink_border_around_each_paragraph.png)
