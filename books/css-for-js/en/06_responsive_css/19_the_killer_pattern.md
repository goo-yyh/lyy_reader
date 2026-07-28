# The Killer Pattern

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/18.01-container-query-patterns

The most exciting thing about container queries, in my opinion, is that they expand what’s possible in terms of user interface design. They give us new options when it comes to responsive design, creating UIs that would be impractical or impossible using traditional media queries.

There’s one pattern in particular that I find myself using over and over again. Let’s look at an example, from my blog:

![Web copy of an email. The first column, taking up roughly one third of the available space, shows the “metadata” like the sender, the subject line, and the date. The second column, filling the remaining space, shows the body of an email](../../images/06_responsive_css_19_01_web_copy_of_an_email_the_first_column_taking_up_roughly_one_third_of_the_available_space_shows_the_metadata_like_the_sender_the_subject_line_and_the_date_the_second_column_filling_the_remaining_space_shows_the_body_of_an_email.png)

This layout is used to display newsletter issues. If you’re not aware, my newsletter is used to tell y’all about new blog posts and courses, and to share special bonus content that doesn’t quite fit here on the blog. You can [view this newsletter issue](https://www.joshwcomeau.com/email/2024-07-13-deadmau5) to see it live.

On desktop, it’s a two-column layout. The email metadata on the left, the content on the right. On smaller screens, it collapses to a single column:

![Same email as before, except on a narrower screen. The layout shifts to a single column, with the metadata stacked above the main content.](../../images/06_responsive_css_19_02_same_email_as_before_except_on_a_narrower_screen_the_layout_shifts_to_a_single_column_with_the_metadata_stacked_above_the_main_content.png)

This is a pretty common design pattern, and it’s easily solved using media queries, but it leads to a curious side-effect: the width of each column actually *increases* when the viewport shrinks below the mobile threshold.

Keep your eye on the width of the left-hand column as you shrink the (virtual) window, using the slider:

Window Width

21.9rem

Subject line here

From:

Josh Comeau

Reply:

Josh@email.com

Date:

January 1

Hi, screen-reader users! This is a scribble intended to represent text in an email.

You can ignore all text in this container.

When we reach the mobile threshold, our two-column layout becomes a one-column layout, which means the *metadata* column actually gets bigger, expanding to fill the entire container. It doesn’t have to share any horizontal space with the main content anymore.

**Now, here’s where it gets tricky.** I have two different layouts for the *metadata* column, depending on the available space:

Layout Type

:

Sparse

Condensed

Some thoughts about passion…

From

Josh W. Comeau

Reply-To

support@joshwcomeau.com

Sent

July 9, 2026

When there’s enough room, I want to show the key/value pairs in a single row. Otherwise, the values should move to a new line.

**But we want to do this based on the *container’s* size, not the viewport’s size!** There isn’t a clear linear relationship between the two.

Here’s the ideal behaviour. Notice how the *metadata* layout changes back-and-forth as the window changes size:

Window Width

Sparse

Condensed

Subject line here

From:

Josh Comeau

Reply:

Josh@email.com

Date:

January 1

Hi, screen-reader users! This is a scribble intended to represent text in an email.

You can ignore all text in this container.

We’re using media queries to control the “top-level” layout, flipping from two columns to one column, but we can’t really use media queries to describe how the stuff *within* those columns should respond dynamically.

Or, well, technically we *can*, but it’s messy and fragile. We *could* do something like this:

```css
.metadata-column {
  /* Condensed styles here */
}

@media (min-width: 35rem) and (max-width: 42rem),
       (min-width: 60rem) {
  .metadata-column {
    /* Sparse styles here */
  }
}
```

This approach combines multiple media conditions using a comma, which acts like an OR operator. We apply the “Sparse” styles if our viewport is between 35rem to 42rem, or at least 60rem.

**But where did these numbers come from?** 35rem, 42rem, and 60rem aren’t traditional site-wide breakpoints, they’re the magic numbers that happen to work given the current set of styles. When I’ve gone with this approach in the past, I literally measured the width of the viewport at the points where I wanted it to flip.

*This is extremely fragile.* It’ll work as long as none of the styles change, but even minor tweaks like adjusting the padding on one of the columns can cause problems.

It’s easy to imagine another developer coming along in a few months, tweaking the `gap` between the columns, and introducing an overflow issue because the layout isn’t flipping at the right point anymore. They probably won’t even notice, since the issue only happens at a narrow range of viewport widths, but some unlucky users will definitely notice!

**Check out how much nicer the solution is with container queries:**

```html
<style>
  .metadata-column {
    container-type: inline-size;
  }

  .metadata {
    /* Condensed styles here */
  }

  @container (min-width: 19rem) {
    .metadata {
      /* Sparse styles here */
    }
  }
</style>

<div class="metadata-column">
  <div class="metadata">
    <!-- Stuff here -->
  </div>
</div>
```

If you use a CSS preprocessor that supports nesting (or are happy with the [browser support for native CSS nesting](https://caniuse.com/css-nesting)), we can make this even nicer:

```css
.metadata-column {
  container-type: inline-size;
}

.metadata {
  /* Condensed styles here */

  @container (min-width: 19rem) {
    /* Sparse styles here */
  }
}
```

As we covered in the previous lesson, the `@container` at-rule works just like `@media`, except it uses the size of a defined container element. We specify which element should act as the container with the new `container-type` property.

Instead of 3 arbitrary numbers, we have 1 *intentional* number; 19rem, in this example, is the actual size that we’ve chosen for the flip, because the “sparse” layout would feel too cramped below that threshold.

> Responsive vs. fluid design
>
> You might feel like it’s still a bit of a code smell that we have to define any breakpoints at all. Shouldn’t the ideal solution flip *automatically* between layouts based on whether the text can comfortably fit on 1 line or not?
>
> We saw examples of “breakpoint-free” responsiveness when we talked about [fluid design](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/17-fluid-design). Fluid design is awesome, but it only really works in a narrow set of circumstances. In cases like this, where we have *multiple* children that all need to flip at the same point, I don’t believe it’s possible to solve this problem with a fluid approach.
>
> And honestly, I’m not bothered about having an explicit breakpoint in this sort of situation. It doesn’t feel fragile to me at all; it won’t break if we change unrelated things, like the other column or the parent row, since we’re measuring the metadata column itself.

> Progressive enhancement
>
> You might be wondering: what happens when someone visits using an older browser, one which doesn’t support container queries?
>
> **The great thing about this strategy is that it fails gracefully.** For folks on older browsers, the CSS within our `@container` at-rule will never get applied. The “condensed” styles will never get overwritten, no matter what the container size is.
>
> This means that our UI won’t stretch out to take advantage of the extra real estate in larger containers, which isn’t *ideal*, but it also isn’t really a problem. By using `min-width` container queries, we avoid the real problem of trying to cram too much stuff into a tiny container, leading to overflows and broken UI.

## Named containers

Containers are defined using the `container-type` CSS property. This is how we create the boxes that our container queries will measure.

One of the lesser-known features of this API is that we can *choose which container to use*, if multiple ancestors establish themselves as containers.

By default, the nearest ancestor will be used. Try to resize the “Result” pane below:

> This demo doesn’t work properly on smaller screens
>
> The “Result” pane can only be resized on larger screens. If you’re on a desktop device, please increase the window size until the “Result” pane sits beside the code editor.

```html
<style>
  main, section {
    container-type: inline-size;
  }

  @container (min-width: 12rem) {
    .child {
      color: red;
      font-weight: bold;
    }
  }
</style>

<main>
  <section>
    <div class="child">
      Child
    </div>
  </section>
</main>
```

The setup here is that our `.child` element has two container ancestors, its parent `<section>` and grandparent `<main>`. By default, the nearest ancestor will be used, and indeed, we can see that the element’s parent `<section>` is currently being used.

We can manually select a *different* container, though! Check this out:

```html
<style>
  main {
    container-name: outer;
    container-type: inline-size;
  }
  section {
    container-name: inner;
    container-type: inline-size;
  }

  @container outer (min-width: 12rem) {
    .locked-to-main {
      color: red;
      font-weight: bold;
    }
  }
  @container inner (min-width: 12rem) {
    .locked-to-section {
      color: red;
      font-weight: bold;
    }
  }
</style>

<main>
  <section>
    <div class="locked-to-main">
      Locked to <i>main</i>
    </div>
    <div class="locked-to-section">
      Locked to <i>section</i>
    </div>
  </section>
</main>
```

When we define our container query with `@container`, we can optionally specify a `container-name`, which allows us to override the default behaviour and specify a different container!

We can simplify our code a bit by using the `container` shorthand property:

```css
main {
  container: outer / inline-size;

  /* Equivalent to: */
  container-name: outer;
  container-type: inline-size;
}
```

The slash character (`/`) is a modern convention in CSS as a way to separate groups of values, like we saw when we learned about [color formats](https://courses.joshwcomeau.com/css-for-js/00-recap/05-color#whats-the-deal-with-the-slash). It has nothing to do with division.

## The dawn of a new era

So, I’ve been using container queries in my own work for a few months now, and it still feels to me like we’re just scratching the surface of what’s possible. ✨

In this lesson, we explored the killer use case I’ve discovered so far: responding *within* media query breakpoints, when columns get wider on smaller viewports. I’ve used this technique all over my blog, from the [Gradient Generator](https://www.joshwcomeau.com/gradient-generator?from=platform) to my [About page](https://www.joshwcomeau.com/about-josh?from=platform).

And with named containers, this pattern could theoretically be taken even further; we could create multi-layered UIs that respond dynamically to different containers, layouts within layouts.

I’m getting a bit ahead of myself, though. Most developers haven’t even *used* container queries yet. And most designers aren’t even *aware* that we have this new capability.

As developers, we implement the mockups that designers prepare for us. This has always been a back-and-forth, a negotiation between what the designers want and what the developers can implement. And for almost 20 years now, we’ve made it clear that “responsive design” was limited to the viewport.

If you’re currently working as a developer, **you should let your designer teammates know about container queries.** They rely on us to keep them apprised of technological changes.

My hope is that over the next few years, container queries become a standard part of the “product development” toolkit, and the UIs we build get more sophisticated as a result. I’m going to keep experimenting with container queries, and I hope you will too!
