# Managing Overflow

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/16-managing-overflow

Let's suppose that we have a grid child that will hold a list of images. On smaller screens, we want to add a horizontal scrollbar:

When we implement it, however, our `overflow: auto` appears not to work:

We've given our `image-list` a max-width of `100%`, and set `overflow: auto`, so why isn't it truncating the size??

We tend to think of the `fr` unit as a way to divvy up leftover space, but there's another crucial aspect of this unit: it reacts *based on its contents*.

If we put a really-large child in this column, the `fr` unit will grow to contain it.

Here's an example showing this behaviour more clearly:

If you inspect this in the grid devtools, you'll notice that the second column has grown to be 1000px wide. It has to do this, since the column wants to contain the child, and the child is quite large.

There are two ways to solve this problem.

## Solution 1: Moving the overflow

We can solve this problem by moving our `overflow: auto` to the grid child directly:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: 175px 1fr;
    gap: 16px;
  }
  
  .box-container {
    overflow: auto;
  }
  
  .box {
    width: 1000px;
    height: 200px;
    background-color: peachpuff;
  }
</style>

<div class="grid">
  <div class="intro">
    <h2>My Photos</h2>
    <p>Here are some animals I saw on holiday:</p>
  </div>
  <div class="box-container">
    <div class="box"></div>
  </div>
</div>
```

Coming back to our original problem, we can solve the issue **by moving the `overflow: auto` up to the direct grid child:**

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: 175px 1fr;
    gap: 16px;
  }
  
  .image-container {
    overflow: auto;
  }
  
  .image-list {
    display: flex;
    gap: 16px;
    /*
      No more 'overflow: auto' or
      'max-width: 100%' here.
    */
  }
</style>

<div class="grid">
  <div class="intro">
    <h2>My Photos</h2>
    <p>Here are some animals I saw on holiday:</p>
  </div>
  <div class="image-container">
    <ul class="image-list">
       <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/cat-four-300px.jpg" />
      </li>
      <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/otter.jpg" />
      </li>
       <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/dog-three-300px.jpg" />
      </li>
       <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/meerkat.jpg" />
      </li>
    </ul>
  </div>
</div>
```

Why does this work? My hunch is that the `fr` has an exception built-in: if the grid child has `overflow: auto`, it gives the column permission to shrink below the natural width of that element. But this doesn't work recursively: **it has to be on the direct grid child, not a descendant.**

## Solution 2: Setting a minimum width

We've specified that our second column should have a width of `1fr`. With a clever use of `minmax`, we can specify that we're OK with the column shrinking below the child's width:

```html
<style>
  .grid {
    display: grid;
    gap: 16px;
    
    /* This is the changed line: */
    grid-template-columns:
      175px 1fr;
  }

  .image-container {
    overflow: hidden;
    background: red;
  }
  
  /* This stuff is unchanged: */
  .image-list {
    display: flex;
    gap: 16px;
    max-width: 100%;
    overflow: auto;
  }
</style>

<div class="grid">
  <div class="intro">
    <h2>My Photos</h2>
    <p>Here are some animals I saw on holiday:</p>
  </div>
  <div class="image-container">
    <ul class="image-list">
       <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/cat-four-300px.jpg" />
      </li>
      <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/otter.jpg" />
      </li>
       <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/dog-three-300px.jpg" />
      </li>
       <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/meerkat.jpg" />
      </li>
    </ul>
  </div>
</div>
```

By changing `1fr` to `minmax(0, 1fr)`, we're telling the column that it can be as small as it wants. It shouldn't worry about trying to stretch around the children.

CSS Tricks has a wonderful article on this approach: [“Preventing a Grid Blowout”](https://css-tricks.com/preventing-a-grid-blowout/).
