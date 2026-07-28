# The “flex” Shorthand

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/05-flex-shorthand

> Video skipped.

Here's the Flex demo from the video:

Hello World!

Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.

Primary axis

Cross axis

flex-direction: row

flex-direction: column

flex-direction: row

Show axis labels

justify-content: flex-start

justify-content: flex-end

justify-content: center

justify-content: space-between

justify-content: space-around

justify-content: space-evenly

justify-content: flex-start

align-items: stretch

align-items: flex-start

align-items: flex-end

align-items: center

align-items: baseline

align-items: stretch

To keep things straightforward, these demo units don't have controls for every possible Flex property (eg. `flex`), but you can follow my example in the video and add custom properties using the devtools!

## Takeaways

- flex
  
  takes 3 individual values:
  
  - flex-grow
    
    , as a unitless value (eg.
    
    1
    
    )
  - flex-shrink
    
    , as a unitless value (eg.
    
    5
    
    )
  - flex-basis
    
    , as a length unit (eg.
    
    200px
    
    )
- By default,
  
  flex-grow
  
  will distribute any
  
  extra
  
  space that isn't taken up by the elements.
- flex: 1
  
  will assign
  
  flex-grow: 1
  
  , but it will
  
  also
  
  set
  
  flex-basis: 0
  
  . It won't affect the default value for
  
  flex-shrink
  
  , which is
  
  1
  
  .
- Since
  
  flex-basis
  
  is a synonym for
  
  width
  
  in a flex row, we're effectively shrinking each child to have a “hypothetical width” of 0px, and then distributing all of the space between each child.

That last takeaway is summarized handily by this graphic, courtesy of the W3C:

![](../../images/05_flexbox_05_01_flex_distributions.jpg)

## Exercises

### Cat Newspaper

Let's imagine we're building a newspaper for cats.

![](../../images/05_flexbox_05_02_cat_newspaper.png)

It should consist of 3 columns of equal width and height. As the viewport shrinks, the images should scale down:

**Note:** When the viewport is *really* small, like it is in the non-fullscreened playground, you may find that the columns overflow / become asymmetrical. *You can ignore this problem for now* and focus on larger viewports; we'll talk about the really-narrow-viewport issue below.

```html
<style>
  img {
    width: 100%;
  }

  main {
    display:flex;
  }

  article {
    flex: 1 1 auto;
  }
</style>

<main>
  <article>
    <img
      src="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg"
    />
    <section>
      <h2>Study: Catnip is GOOD</h2>
      <p>
        The number-crunching mousers have good news for us
        all: catnip is as good for us as it feels!
      </p>
    </section>
  </article>
  <article>
    <img
      src="https://courses.joshwcomeau.com/cfj-mats/cat-two-300px.jpg"
    />
    <section>
      <h2>My journey from the city to the exurbs</h2>
      <p>
        When the human said we'd be moving to rural
        Wisconsin, I was indifferent; who cares where we
        live, as long as they keep the wet food coming,
        right? But I soon discovered: Wisconsin has an
        incredible bounty of mice and cheese.
      </p>
    </section>
  </article>
  <article>
    <img
      src="https://courses.joshwcomeau.com/cfj-mats/cat-three-300px.jpg"
    />
    <section>
      <h2>Their trinkets deserve to fall.</h2>
      <p>
        Fellow felines, I trust that you know my
        frustration well. Humans are constantly running
        around doing unimportant things. Going out without
        bringing us anything back. It boggles the mind!
        But I found One Neat Trick to get them to pay us
        more attention…
      </p>
    </section>
  </article>
</main>
```

**Solution:**

> Video skipped.

**Addendum:**

On smaller screens, this solution doesn't quite work… In this addendum, we'll talk about *why* it doesn't work, and learn about an important Flexbox principle:

> Video skipped.
