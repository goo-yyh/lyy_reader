# Print-style Layouts

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/04-print-style-text

In the early days of the web, it was imagined that websites would be styled similarly to print media like books and magazines. It was all about documents, not applications.

As the web has matured, it's developed its own style, and that style can be followed using tools like Flexbox and Grid.

But what if we *want* to create a print-style layout on the web?

In this lesson, we'll revisit some of CSS' forgotten gems to see how we can create a book-style layout:

![Screenshot of a book-style layout, with 2 columns on separate bound pages](../../images/07_typography_and_media_04_01_screenshot_of_a_book_style_layout_with_2_columns_on_separate_bound_pages.png)

## Column layout

So far, we've seen a few layout modes:

- Flow layout, the “OG” layout algorithm.
- Positioned layout, letting us position elements based on an anchor (either its in-flow position, a containing block, or the viewport).
- Flexible Box (“Flexbox”) layout, for arranging elements in a row or column.

To accomplish this goal, we'll need 1 more layout mode: **Multi-Column Layout**.

This layout mode is fairly niche, but it does something that no other layout mode can do: automatically split content across multiple columns, in a manner that allows the parent container to grow and shrink accordingly.

Here's an example:

Try tweaking `columns: 2` to `columns: 3` to change the number of columns.

This layout mode is really pretty incredible. Notice that it can even spread paragraphs across multiple columns:

![Screenshot of the text above, with squares over each paragraph, showing how the third one is spread across multiple columns](../../images/07_typography_and_media_04_02_screenshot_of_the_text_above_with_squares_over_each_paragraph_showing_how_the_third_one_is_spread_across_multiple_columns.png)

If we want to make sure that a particular child isn't broken across columns, like that third paragraph, we can do so with the following declaration:

```css
p {
  break-inside: avoid;
}
```

This will stop the algorithm from splitting a paragraph across multiple columns:

![Screenshot of the text above, with squares over each paragraph: three in the first column, two in the second](../../images/07_typography_and_media_04_03_screenshot_of_the_text_above_with_squares_over_each_paragraph_three_in_the_first_column_two_in_the_second.png)

The algorithm's chief concern is distributing content evenly so that all columns are the same height. It's very good at its job; it re-evaluates whenever new content is added, to find the ideal distribution. This obscure layout mode can accomplish things that no other layout mode can.

## Floats

Let's look at yet another layout algorithm!

Floats were a fundamental building block of the pre-Flexbox toolkit. In the late '00s / early '10s, floats were all the rage. They allowed us to build common UI elements like sidebars.

Their reign was short-lived, as Flexbox offered a much-more elegant solution to these types of problems. And now that CSS Grid has widespread browser support, Floats are often thought of as a relic of the past, a tool from a bygone era.

So why are we talking about it? Well, it turns out that there are some things that *only* floats can accomplish. And the CSSWG? hasn't forgotten about it, either—they've continued to beef up float capabilities. It can do some wild stuff nowadays!

Floats allow text to "wrap around" an embedded element. Check out how text wraps around this image:

```html
<style>
  img {
    float: left;
    margin-right: 16px;
  }
</style>

<p>
  Lorem Ipsum is simply dummy text of the printing and typesetting industry.
  Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
  scrambled it to make a type specimen book.
</p>
<img src="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg" />
<p>
  It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
</p>
<p>
  Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.
</p>
```

A floated element is like a boulder in a stream; the other content flows smoothly around it. In this case, text wraps seamlessly around an image, but we can use this trick for *any* embedded element, not just images!

We can choose which side the element should be floated by passing either `left` or `right` to the `float` property. Try switching the above code snippet to float the image on the opposite side!

Floated items don't come with any default margin. This means that the surrounding text will run *right up* to the floated element, which often feels claustrophobic. By adding `margin-right` to a left-floated element, we create a bit of buffer around it.

## Indentation

On the web, it's conventional for paragraphs to be differentiated through spacing; we can tell where the paragraphs are because there's a bunch of space between them.

This isn't the only way to differentiate paragraphs, though. Books generally use *indentation* instead.

The first line of each paragraph is inset, and this is how our eyes can distinguish one paragraph from another. There isn't any additional space between them.

How might we accomplish this on the web? There are a couple options.

We can select the first letter in a paragraph with the `:first-letter` pseudo-element. A bit of margin can accomplish this effect:

```html
<style>
  p::first-letter {
    margin-left: 2rem;
    font-size: 32px;
    initial-letter: 2; 
  }

  p {
    max-width: 500px;
    margin: 0 auto;
  }
</style>

<p>
  This is a paragraph that has been indented, using the
  <em>first-letter</em> pseudo-element. Normally, we can't
  apply CSS directly to text, but this pseudo-element acts
  as an invisible "span" that wraps around the first
  character.
</p>
<p>
  Indentation isn't super common on the web, but it's
  everywhere in print media! Most published books will use
  indentation like this, and will only add space between
  paragraphs at the end of a "section" or sub-chapter.
</p>
```

This method works, but there's an even-more-explicit way we can do it: using the `text-indent` CSS property:

```html
<style>
  p::first-letter {
    margin-left: 2rem;
    font-size: 32px;
    initial-letter: 2; 
  }

  p {
    max-width: 500px;
    margin: 0 auto;
  }
</style>

<p>
  This is a paragraph that has been indented, using the
  <em>first-letter</em> pseudo-element. Normally, we can't
  apply CSS directly to text, but this pseudo-element acts
  as an invisible "span" that wraps around the first
  character.
</p>
<p>
  Indentation isn't super common on the web, but it's
  everywhere in print media! Most published books will use
  indentation like this, and will only add space between
  paragraphs at the end of a "section" or sub-chapter.
</p>
```

`text-indent` is not a new property: it is supported in all browsers, all the way back to IE 6!

`::first-letter` is still useful for certain typographical effects, like "drop caps" (a larger first letter, typically on the first paragraph in a page/chapter).

## Justified alignment

In print, it's common for text to be "justified" — this means that the spacing between each word is tweaked so that each line fills the available horizontal space:

```html
<style>
  p {
    text-indent: 2em;
    padding: 16px;
  }
</style>

<p>
  This paragraph has been justify-aligned. The goal with
  justify-aligned text is to create a sharp block of text
  that aligns both on the left and right edges. It
  accomplishes this goal by tweaking the spacing between
  each word. Historically, this process was painstakingly
  done by typographers, using their intuition and a hearty
  amount of hyphens to create well-formatted text.
</p>
```

Try resizing the pane above to see how the text adapts as its width grows and shrinks!

> More info on justification
>
> It's interesting to read about how print designers think about typography. In [The Elements of Typographic Style](https://www.goodreads.com/book/show/44735.The_Elements_of_Typographic_Style), author Robert Bringhurst explains that text should be "ragged" (fancy typographic word for left-aligned) when using a sans-serif or monospace font, or when there isn't much horizontal space.
>
> If the column of text is too narrow, justified alignment will either produce awkward spacing or way too much hyphenation.

## Exercises

### Build a book

Using the techniques described in this lesson, apply some print styles to the playground below.

You can use this image as reference:

![Screenshot of a book-style layout, with 2 columns on separate bound pages](../../images/07_typography_and_media_04_04_screenshot_of_a_book_style_layout_with_2_columns_on_separate_bound_pages.png)

This image is provided as an example, not a mockup. Don't worry about matching it exactly. You can use HSL to come up with a similar color.

The font used is *Merriweather*. It's been applied automatically. We'll learn more about web fonts later in this module.

**Note:** The crease down the middle is done using linear gradients. It's not the main focus for this lesson, and we'll learn much more about gradients later on, but you're welcome to give it a shot!

```html
<main class="wrapper">
  <h2>Chapter 1</h2>
  <p>
    Outside the space-warp chamber, Rizal's great green sun had already set. Thick olive dusk eddied through the interplanetary transit center. I swore under my breath and slammed shut the warp-hatch switch.
  </p>
  <p>
    Locking bars whispered back. The hatch revolved on its axis, slow as an asteroid eroding. I threw another quick glance at my chrono. It still read the same as before: six Earth hours more… six hours to ferret out the truth or be forever reconditioned.
  </p>
  <p>
    —Six hours, that is, if Controller Alfred Kruze didn't cut it shorter.
  </p>
  <p>
    And if he did, Rizal might very well change status. Today, it was billed as the FedGov's outermost bastion against the Kel. Tomorrow, it could prove man's fatal flaw, the Achilles heel in our whole system of defenses.
  </p>
  <p>
    In which case—
  </p>
  <p>
    Involuntarily, I shivered.
  </p>
  <p>
    “Agent Traynor—?”
  </p>
  <p>
    The voice came from the shadows. A dull, phlegmatic, tranquilized, conditioned voice. I stopped short; turned fast. “Who's asking?”
  </p>
  <p>
    The man shrugged stolidly, not even picking up my tension. “I'm a port rep, Agent Traynor. Port rep second, that is—”
  <p>
    “So who told you to come out here? Who said you should meet me?”
  </p>
  <p>
    “Oh…” A pause. “Well, you see, there's this sigman, Agent Traynor. Up in the Interworld Communications section. He had a regular 7-D clearance report that a FedGov Security investigation agent was warping in—you have to file a 7-D on all warpings, you know, Agent Traynor, on account of restrictives. So—well, the rep first was out to eat, so I just notified Rizal Security, just a routine report, and the unit controller there, an Agent Gaylord, he said for me to meet you, and—”
  </p>
  <p>
    I bit down hard and shifted my weight, both at once, wondering if a broken jaw would interfere with the work of a port rep second.
  </p>
  <p>
    Only then, all at once, I caught the unmistakable whish of a grav-car sweeping in.
  </p>
  <p>
    The lights hit us almost in the same instant. Two seconds later a man who said he was Agent Gaylord was jumping down and locking wrists with me in Rizal's traditional greeting.
  </p>
  <p>
    Even that wrist-lock set my teeth on edge. It was too solid, too stolid, too thorough a job of conditioning.
  </p>
  <p>
    Or was it maybe, just a trifle over-done?
  </p>
</main>

<link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&display=swap" rel="stylesheet">
```

This excerpt taken from The Friendly Killers, by S. M. Tenneshaw.

**Solution:**

> Video skipped.

> Solution code
>

>
> ```css
> .wrapper {
>   column-count: 2;
>   column-gap: 150px;
>   max-width: 64rem;
>   margin: 32px auto;
>   border: 2px solid hsl(35deg 10% 40%);
>   padding: 50px;
>   background: linear-gradient(
>     to right,
>     hsl(35deg, 30%, 90%),
>     hsl(35deg, 30%, 90%) 47%,
>     hsl(35deg, 30%, 70%) 49.5%,
>     hsl(35deg, 20%, 50%) 50%,
>     hsl(35deg, 30%, 70%) 50.5%,
>     hsl(35deg, 30%, 90%) 53%,
>     hsl(35deg, 30%, 90%)
>   );
> }
>
> h2 {
>   font-size: 2rem;
>   margin-bottom: 2em;
> }
>
> p {
>   text-align: justify;
> }
>
> p:first-of-type::first-letter {
>   font-size: 3em;
>   float: left;
>   line-height: 1em;
>   margin-right: 0.2em;
> }
>
> p:not(:first-of-type) {
>   text-indent: 2em;
> }
>
> * {
>   font-family: 'Merriweather', serif;
> }
> ```

> Initial Letter
>
> In the future, doing "drop caps" will be as simple as using a single CSS property:
>
> ```css
> p:first-of-type::first-letter {
>   initial-letter: 2; /* Number of lines to span */
> }
> ```
>
> At the time of writing, this property is [not yet supported in Firefox](https://caniuse.com/css-initial-letter). Given that this is a purely cosmetic effect, it may be alright to use it anyway, depending on the circumstances.
