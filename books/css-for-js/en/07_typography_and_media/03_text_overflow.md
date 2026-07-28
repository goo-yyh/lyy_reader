# Text Overflow

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/03-text-overflow

Have you ever thought about how the browser's text placement algorithm works? How does it decide when to line-break?

It turns out, the algorithm is (relatively) straightforward and intuitive. If you've ever had to manually edit a Markdown file to keep each line under 80 characters, you've likely followed a very similar process.

It goes something like this:

(Text source: [The Underground Railroad by William Still](https://www.gutenberg.org/files/15263/15263-h/15263-h.htm))

The browser groups characters into "words". A word, in this case, is a collection of characters that can't be broken up. “https://www.google.com” is a word. So is “kool_kat_99”.

Words are separated by "breaking characters". The CSS specification refers to them as [soft wrap opportunities](https://www.w3.org/TR/css-text-3/#line-breaking). Each whitespace character is a soft wrap opportunity. So is the dash character (`-`).

When content would spill outside the containing block, the browser looks for the closest soft wrap opportunity, and splits everything afterwards to the next line. This process repeats for all of the text.

> Non-breaking spaces
>
> Suppose we want to add a space to our paragraph, but in a way that *doesn't* create a soft wrap opportunity. In other words, a space that can't be used to line-break.
>
> There is a special HTML entity that can be used in this case: `&nbsp;`.
>

>
> If you've never seen HTML entities before, they're ways to embed "special" characters in HTML. For example, `&gt;` will produce the Greater Than symbol (`>`).
>
> `&nbsp;` is the code for “Non Breaking Space”. A whitespace character that connects the words on either side into a single unbreakable mega-word.
>
> Here's an example:
>
> Try resizing the result pane, and notice that “$10 USD” will never be split up.
>
> Note that `&nbsp;` is a tool designed for this very-specific situation. It shouldn't be used for other purposes (eg. creating indentation). We'll learn proper CSS-driven ways to do that in the lessons ahead!

> Balanced text
>
> Many designers are unhappy with the default text-placement algorithm. It can lead to "widows", a single word left on its own at the bottom of a paragraph:
>
> ![An example of a widow, showing a single word on its own line at the bottom of a paragraph](../../images/07_typography_and_media_03_01_an_example_of_a_widow_showing_a_single_word_on_its_own_line_at_the_bottom_of_a_paragraph.png)
>
> A more sophisticated algorithm would try and "balance" the text, to avoid lopsided text elements like this.
>
> A few years ago, Adobe made a CSS proposal to support an alternative text-placement algorithm. This has recently started landing in browsers under the [text-wrap property](https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap):
>
> ![Two paragraphs side-by-side that show the difference between the two algorithms](../../images/07_typography_and_media_03_02_two_paragraphs_side_by_side_that_show_the_difference_between_the_two_algorithms.png)
>
> As I write this in early 2024, browser support is so-so, with around [70% support](https://caniuse.com/mdn-css_properties_text-wrap). This may be sufficient for a “nice-to-have” enhancement like this, but if you'd prefer to have a consistent experience for everyone, there are polyfills / libraries you can use:
>
> - Adobe's original JavaScript polyfill
> - React Wrap Balancer
>
>   , a React component that balances the text. Created by Vercel developer Shu Ding

Here's a question: what happens if a single word is too long to fit in the container? What if there are no "soft wrap opportunities" present, to keep a word from overflowing?

You've probably been in this frustrating situation before:

```html
<div class="wrapper">
  <p>
    This is a narrow column of text, with a very long word: antidisestablishmentarianism.
  </p>
  <p>
    The same problem happens with URLs: https://www.somewebsite.com/articles/a1b2c3
  </p>
</div>
```

When we think about the algorithm, it makes sense why this is happening: the browser can only split based on "soft wrap opportunities". The line containing `antidisestablishmentarianism` has no such opportunities.

By now, overflow is a familiar antagonist, and we have some tools we can use to deal with it. We can add a scrollbar with `overflow: auto`, or we can opt for the nuclear option and truncate everything with `overflow: hidden`.

When dealing with text, though, we have some additional tools.

## Wrapping onto multiple lines

With the `overflow-wrap` property, we can linewrap longer words/strings:

```html
<style>
  p {
    overflow-wrap: break-word;
  }
</style>

<div class="wrapper">
  <p>
    This is a narrow column of text, with a very long word: antidisestablishmentarianism.
  </p>
  <p>
    The same problem happens with URLs: https://www.somewebsite.com/articles/a1b2c3
  </p>
</div>
```

`overflow-wrap: break-word` tweaks the text-placing algorithm. If the browser realizes that it can't fit the current word, *and* it doesn't have any spare soft wrap opportunities, this declaration gives the browser permission to break after any character.

This property is supported across all browsers. In Internet Explorer, the property is called `word-wrap` instead of `overflow-wrap`, so you'll need to supply both properties if targeting IE.

### Hyphenation

`overflow-wrap: break-word` splits long words across multiple lines without any visual indication that a word has been split.

In print media, where splitting words is much more common, a convention has been created for it: the hyphen.

A hyphen is a dash character (`-`) used to join two segments of the same word, like this:

```
This sentence is truncated prema-
turely with a hyphen, to indi-
cate that the word continues
on the next line.
```

Adding hyphens is not part of the text-placement algorithm, but we can add it in with the `hyphens` property:

```html
<style>
  p {
    overflow-wrap: break-word;
    hyphens: auto;
    
    /* Prefix for Safari */
    -webkit-hyphens: auto;
  }
</style>

<div class="wrapper">
  <p>
    This is a narrow column of text, with a very long word: antidisestablishmentarianism.
  </p>
</div>
```

`hyphens: auto` is more aggressive than `overflow-wrap: break-word`. `overflow-wrap` only kicks in when there are no soft wrap opportunities (spaces or dashes) earlier in the line, whereas `hyphens: auto` will prefer to hyphenate rather than push long words onto the next line.

*In theory,* we shouldn’t need `overflow-wrap: break-word` when we have `hyphens: auto`, but in practice, I've found I get the best results when I combine them. `overflow-wrap: break-word` does a better job ensuring that text *never* overflows or causes layout issues. It's tricky since there's quite a bit of variation here, between browsers and operating systems.

In terms of text selection, the hyphens will not be selectable. This is good, since it means line-broken URLs can be copy/pasted properly.

In terms of browser support, this property is supported across all browsers, including IE.

> Gotchas
>
> `hyphens: auto` only works if the `lang` attribute is set on the `<html>` tag (and it mainly only works in English, though some browsers have added hyphen support for other languages; [see a complete list](https://developer.mozilla.org/en-US/docs/Web/CSS/hyphens#browser_compatibility) on MDN).
>
> Also, `hyphens: auto` varies quite a bit between browsers and devices. Chrome will add hyphens to a long URL on macOS, but not on Windows. Firefox doesn't support [hyphenated words on proper nouns](https://bugzilla.mozilla.org/show_bug.cgi?id=1550532).

## Ellipsis

Another option is that we can trail off, leaving the sentence unfinis…

```html
<style>
  p {
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>

<div class="wrapper">
  <p>
    This is a narrow column of text, with a very long word: antidisestablishmentarianism.
  </p>
  <p>
    The same problem happens with URLs: https://www.somewebsite.com/articles/a1b2c3
  </p>
</div>
```

Weirdly, we need `overflow: hidden` in order for `text-overflow` to work. A bit odd, but it is what it is.

### Single-line ellipsis

In other cases, we may wish to prevent line-wrapping altogether, and add an ellipsis if the string can't fit on a single line.

**Sometimes, this appears not to work.** For example, in this playground, we want to add an ellipsis for student names that are too large to fit. Instead, they're line-wrapping:

```html
<style>
  /*
    This selector matches the table
    cells containing student names:
  */
  tbody th {
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 250px;
  }
</style>

<table>
  <thead>
    <tr>
      <th></th>
      <th>Trigonometric Functions</th>
      <th>The Unit Circle</th>
      <th>Non-Right Triangles</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="col">Eli Aquina</th>
      <td>89</td>
      <td>61</td>
      <td>74</td>
    </tr>
    <tr>
      <th scope="col">Zhivko Germano</th>
      <td>78</td>
      <td>96</td>
      <td>77</td>
    </tr>
    <tr>
      <th scope="col">George Julius Edward Bradley-Coulson</th>
      <td>84</td>
      <td>89</td>
      <td>92</td>
    </tr>
    <tr>
      <th scope="col">Nessa Wilfrith</th>
      <td>97</td>
      <td>83</td>
      <td>91</td>
    </tr>
    <tr>
      <th scope="col">Shafaqat Kohinoor Sadi Vsevolod</th>
      <td>93</td>
      <td>88</td>
      <td>79</td>
    </tr>
  </tbody>
</table>
```

Notice that certain student names, like George and Shafaqat, are line-wrapping instead of being truncated.

There's a subtle but important thing here: overflow management kicks in *after* the line-breaking algorithm. First, the browser figures out where to put the line-breaks. Then, it figures out what to do about the overflow.

In order to truncate the content, we need to disable line-wrapping altogether. We can do that with `white-space: nowrap`:

```diff
tbody th {
+ white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 250px;
}
```

Try copying this into the playground above!

> Use with caution
>
> Before we add these properties, we should stop and think about the usability implications. Will the user still be able to use our product if they can't see the rest of the text?
>
> In the example above, we can conceal part of the student's name because, presumably, the teacher is familiar enough with their students' names that they don't need the complete value.*
>
> Ellipses are also useful when showing previews/abstracts.
>
> If the user isn't already familiar with the values, or the text can't be expanded to view the full thing, we should pick an alternative solution that doesn't conceal the text.

### Multi-line ellipsis

What if we want to show a few lines, and add the ellipsis afterwards?

For a long time, this was a very hard problem that required some very complicated JavaScript. Fortunately, there is a modern way to solve this problem: the `-webkit-line-clamp` property.

Despite the vendor prefix, this property works in [all major browsers](https://caniuse.com/css-line-clamp), though it does require a couple of companion declarations:

```html
<style>
  main {
    border: solid;
    margin: 0 auto;
    padding: 16px;
  }
  p {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
    margin-bottom: 1em;
  }
</style>

<main>
  <p>
    No matter how long this paragraph is, only 3 lines will be shown, the rest concealed, and an ellipsis character will be added to demonstrate that there is more text that is not shown here.
  </p>
  <p>
    Short paragraphs don't get an ellipsis.
  </p>
</main>
```

We need `overflow: hidden` to hide the lines that will be clamped off.

If you're thinking that this is an awful lot of ceremony, with `-webkit-box-orient` and `display: -webkit-box`, you're not alone: browsers are working on a new version of this property, called `line-clamp`. Unfortunately, at the time of writing, it's still early days.

> Watch out for Flexbox/Grid!
>
> Every now and then, I’ll run into a situation where `-webkit-line-clamp` appears not to work. Here’s a basic reproduction of the issue:
>
> ```html
> <style>
>   main {
>     display: flex;
>     height: 10rem;
>     padding: 16px;
>     border: solid;
>   }
>
>   p {
>     display: -webkit-box;
>     -webkit-box-orient: vertical;
>     -webkit-line-clamp: 3;
>     overflow: hidden;
>   }
> </style>
>
> <main>
>   <p>
>     Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
>   </p>
> </main>
> ```
>
> In this playground, I’m trying to limit the text to three lines. At the end of the third line, I do see the ellipsis (`...`), but curiously, the rest of the text remains visible. 🤔
>
> **Here’s the issue:** `-webkit-line-clamp` doesn’t *actually* delete the extra characters. Instead, it reduces the height of the element so that only three lines are visible. We then hide the overflow with `overflow: hidden`.
>
> **But with Flexbox, elements are stretched to fill their container.** In this case, the container has a `height` of `10rem`, and by default, the paragraph will be stretched to fill its container. This causes the excess lines to become visible, since they’re no longer overflowing.
>
> We can solve this problem by changing the alignment of the paragraph, within Flexbox:
>
> ```html
> <style>
>   main {
>     display: flex;
>     height: 10rem;
>     padding: 16px;
>     border: solid;
>   }
>
>   p {
>     /*
>       👇 This is the important change:
>     */
>     align-self: flex-start;
>
>     display: -webkit-box;
>     -webkit-box-orient: vertical;
>     -webkit-line-clamp: 3;
>     overflow: hidden;
>   }
> </style>
>
> <main>
>   <p>
>     Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
>   </p>
> </main>
> ```
