# Images and Flexbox

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/15-flexbox-interactions

Because the image tag is fundamentally weird, it doesn't always behave the way we expect when it interacts with certain layout modes. This is *especially* true when it comes to Flexbox.

For example, here we have an image in a flex container. Try resizing the result window, and see if anything curious happens:

We've set `flex: 1`, which sets `flex-basis` to `0`. So why is it overflowing the container on smaller window sizes?

Here's another curiosity: we have two images, and one is set to consume twice as much space as the others. Check out what happens when the window grows, though:

Most developers assume that setting `flex: 2` will cause the image to scale up twice as quickly, for a layout like this:

Can you make sense of *why* the images are behaving the way they are? Take a couple minutes and think about the rules of Flexbox and how they may or may not be applied here.

We'll explore in this video:

> Video skipped.

## Exercises

### The Whispering Owl

You've been tasked with building a marketing page for the release of a new novel, showing off some of the glowing reviews. We're building it module-by-module, and we've made it to the "reviews" section.

Update the code sample below so that it's laid out like this:

The main challenge is in the Flexbox layout, but there's one more nice-to-have: *the book should be truncated*. Notice that we can't see the top-left corner of the book in the GIF.

**Solution:**

> Video skipped.

> Solution code
>

>
> ```css
> main {
>   display: flex;
>   gap: 32px 0;
>   flex-wrap: wrap;
> }
>
> .image-wrapper, .reviews {
>   flex: 1;
> }
>
> .image-wrapper img {
>   width: 100%;
>   min-width: 300px;
>   object-position: -32px 0;
> }
>
> /* Everything else unchanged */
> ```
>
> ```html
> <main>
>   <div class="image-wrapper">
>     <img
>       alt=""
>       class="book-img"
>       src="https://courses.joshwcomeau.com/cfj-mats/whispering-owl.png"
>     />
>   </div>
>   <div class="reviews">
>     <!-- Reviews unchanged -->
>   </div>
> </main>
> ```
