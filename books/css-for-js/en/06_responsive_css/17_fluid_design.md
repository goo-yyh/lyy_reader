# Fluid Design

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/17-fluid-design

In the last lesson, we saw how we have two choices when it comes to scaling text based on the viewport:

1. We can define specific sizes at specific breakpoints using media queries (“responsive”).
2. We can proportionally grow/shrink text based on the viewport width using the
  
  vw
  
  unit (“fluid”).

Here are the two strategies side-by-side:

This *responsive vs. fluid* dynamic isn't just a typography thing; it's becoming increasingly common to use Flexbox/Grid to build “fluid layouts” instead of defining concrete breakpoints.

That said, fluid isn't inherently *better* than responsive. They are different approaches with different tradeoffs. Generally, they solve separate problems, though there is some overlap. They're two different tools, and I use them in different situations.

Let's look at an example.

> Video skipped.

Here's the playground from the video:

```html
<style>
  /* RESPONSIVE APPROACH */
  .wrapper {
    display: flex;
  }
  .description {
    flex: 1;
  }
  .bibliography {
    flex: 1;
  }
  
  @media (max-width: 32rem) {
    .wrapper {
      flex-direction: column;
    }
    .bibliography {
      border-radius: 0 0 4px 4px;
    }
  }
  
  /* FLUID APPROACH */
  /*
  .wrapper {
    display: flex;
    flex-wrap: wrap;
  }
  .description {
    flex: 1;
    min-width: 15rem;
  }
  .bibliography {
    flex: 1;
    min-width: 20rem;
  }
  */
</style>

<div class="wrapper">
  <div class="description">
    <h2>Becky Chambers</h2>
    <p>
      Becky Chambers is an American science fiction writer, and the author of the Hugo-award winning Wayfarers series. She is known for her imaginative world-building and character-driven stories.
    </p>
  </div>
  <nav class="bibliography">
    <ul>
      <li>
        <a href="/">
          A Psalm For The Wild-Built
        </a>
      </li>
      <li>
        <a href="/">
          The Galaxy, And The Ground Within
        </a>
      </li>
      <li>
        <a href="/">
          To Be Taught, If Fortunate
        </a>
      </li>
    </ul>
  </nav>
</div>
<div class="wrapper">
  <div class="description">
    <h2>John Scalzi</h2>
    <p>
      John Michael Scalzi II is an American science fiction author and former president of the Science Fiction and Fantasy Writers of America. He is best known for his Old Man's War series, three novels of which have been nominated for the Hugo Award.
    </p>
  </div>
  <nav class="bibliography">
    <ul>
      <li>
        <a href="/">
          Old Man's War
        </a>
      </li>
      <li>
        <a href="/">
          Questions For A Soldier
        </a>
      </li>
      <li>
        <a href="/">
          The Ghost Brigades
        </a>
      </li>
    </ul>
  </nav>
</div>
```

## Advanced Flex techniques

The fluid approach, using Flexbox, can pull off some pretty impressive tricks.

Here's the most extreme version I've found. This snippet is by Adam Argyle. Try resizing the *Result* pane: there are **4 different layouts supported:**

```html
<!-- CREDIT: Adam Argyle -->
<style>
  form {
    display: flex;
    flex-wrap: wrap;
  }
  form > input {
    flex: 1 1 10ch;
    margin: .5rem;
  }
  form > input[type="email"] {
    flex: 3 1 30ch;
  }
</style>

<form>
  <input type="text" placeholder="Name">
  <input type="email" placeholder="Email Address">
  <input type="submit" value="Subscribe">
</form>
```

This demo works by taking advantage of the fact that text inputs and submit buttons have different default minimum widths. It leverages the flex wrapping algorithm to create these 4 different layouts.

This is an undeniably impressive demo. Adam is incredibly talented, and it's clear he possesses a deep intuition of Flexbox mechanics. But honestly, **I'm not a fan of this approach in real-world contexts.** I think it's a bit too clever for its own good.

Have you ever solved problems on sites like Codewars or Project Euler? These sites let you practice your programming skills by answering tough questions. A question might be something like “Write a function that returns all the prime numbers that are also part of the fibonacci sequence under 1 million”.

When you submit a solution, you're able to see the solutions that other folks have submitted. The most popular solutions are terse and clever and *impossible to understand*.

The types of clever impress-your-friends "code golf"* code that does well on these sites is in many ways *the opposite* of real-world code that we write for our day jobs.

When I write code, I want my code to be as easy-to-understand as possible. Next week, when the junior dev on my team has to update this code, I want it to be as accessible for them as possible. It's not about "dumbing down" our solutions, it's about optimizing for clarity. The clearer the code is, the quicker we'll be able to fix bugs and ship new features.

I wrote more about this idea in a blog post a few years back, [“Clever Code Considered Harmful”](https://medium.com/@joshuawcomeau/clever-code-considered-harmful-a1fb1054e8a1).

Adam's constraint-driven Flexbox form is an incredibly elegant piece of CSS, but it takes *a while* to figure out. I suspect Adam himself would agree: this is a fancy demo, but it's probably not the clearest way to create a responsive form.

Sometimes, responsive solutions are simpler. Other times, fluid solutions are simpler. Sometimes, the fluid solution is *slightly* more complex, but it offers better user experience, so we pick it anyway. There are lots of factors to consider. “Understandability” isn't the only thing that matters, but it's a significant variable in the equation for me.

> Form best practices
>
> In the form demo above, the “placeholder” field is used to label the form field:
>
> ![Screenshot of the form above, with an annotation showing that “name” is a placeholder](../../images/06_responsive_css_17_01_screenshot_of_the_form_above_with_an_annotation_showing_that_name_is_a_placeholder.png)
>
> This isn't a very good practice.
>
> Placeholders and labels are two different things, with two different purposes. Labels explain what the field is, and placeholders provide an example input, to give users a hint about what's expected and show how to format the data. For example:
>

>
> The trouble with using a placeholder as a label is that the placeholder disappears when something is entered into the input. We've all had the frustrating experience of our browser auto-filling a form, and then not being able to tell which fields are which, and having to empty out the fields to make sure the browser put the right data in the right fields.
>
> For folks who use screen-readers, this process is even more painful.
>
> Certain designs call for "floating" labels that are overlaid over the text input, and shift up above when the field is selected. Famously, Google's Material Design does this:
>
> Personally, I don't love this pattern, since it deprives us of the ability to use a *real* placeholder, and confuses the convention of "label above, placeholder within".
>
> That said, it's fine to build inputs this way so long as the right markup is used. You can check out how Google does it by inspecting the [example text input](https://material.io/components/text-fields) in the Material Design docs.
