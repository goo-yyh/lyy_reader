# Range Utility

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/08-range-util

As we saw [a couple of lessons ago](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06.01-mapping), we can use `.map` to iterate over an array of data, to render 1 React element per item.

But what if we don't *have* an array?

For example, it's common for ratings to use a 5-star system. Let's suppose we want to render 0 to 5 little star icons, depending on the rating.

**Spend a few minutes poking at the problem here.** Your goal is to render `n` stars inside the `StarRating` component, where `n` is the value of `rating`:

This is a tricky problem!

Our default tool in JavaScript to do this sort of thing would be a `for` loop. As we've learned, though, `for` is a statement, and we can't use statements within our JSX.

**Here's one solution:** we can use a `for` loop *above* the JSX, to create our array of elements:

```jsx
function StarRating({ rating }) {
  let stars = [];

  for (let i = 0; i < rating; i++) {
    stars.push(
      <img
        key={i}
        alt=""
        className="gold-star"
        src="https://sandpack-bundler.vercel.app/img/gold-star.svg"
      />
    );
  }

  return (
    <div className="star-wrapper">
      {stars}
    </div>
  );
}
```

We create an array of image elements with a `for` loop, and then we render that array inside our JSX. As we saw with `.map`, React can “unpack” arrays for us, and render each of the elements inside, so long as we provide a unique `key` for each element.

## A functional alternative

There's nothing wrong with this approach, but I have a preferred alternative: using a `range` function.

`range` is a utility function. It's not part of the JavaScript language (unfortunately), but it *is* a staple of utility libraries like lodash.

**This is one of my favourite utilities.** I use it in every project I work on (in fact, I've used it over 20 times in the codebase for this course platform!). I love it.

To understand how it works, let's look at some examples:

```js
// Create an array from 0 (inclusive) to 2 (exclusive):
range(2);
// Produces: [0, 1]

// Create an array from 0 (inclusive) to 5 (exclusive):
range(5);
// Produces: [0, 1, 2, 3, 4]

// Create an array from 2 (inclusive) to 6 (exclusive):
range(2, 6);
// Produces: [2, 3, 4, 5]

// Create an array from 2 to 10, picking every 2nd number
range(2, 10, 2);
// Produces: [2, 4, 6, 8]
```

Essentially, **it's the expression version of a “for” loop statement,** like how `&&` can be an expression version of an “if” statement. This means we can use it in our JSX.

Here's how we'd use it:

```jsx
function StarRating({ rating }) {
  return (
    <div className="star-wrapper">
      {range(rating).map((num) => (
        <img
          key={num}
          alt=""
          className="gold-star"
          src="https://sandpack-bundler.vercel.app/img/gold-star.svg"
        />
      ))}
    </div>
  );
}
```

`range(rating)` will produce an array from 0 up to (but not including) `n`, where `n` is the supplied rating. Then, we use the `.map` trick we [learned about](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06.01-mapping) to iterate over that array, creating a copy of our star image for each one.

For the `key`, we use the number generated within the array, since we know these numbers will be unique.

## Range function code

Here's how the `range` function is defined:

```js
const range = (start, end, step = 1) => {
  let output = [];

  if (typeof end === 'undefined') {
    end = start;
    start = 0;
  }

  for (let i = start; i < end; i += step) {
    output.push(i);
  }

  return output;
};
```

Here's a complete solution demonstrating this function:

```html
function StarRating({ rating }) {
  return (
    <div className="star-wrapper">
      {range(rating).map((num) => (
        <img
          key={num}
          alt=""
          className="gold-star"
          src="https://sandpack-bundler.vercel.app/img/gold-star.svg"
        />
      ))}
    </div>
  );
}

const range = (start, end, step = 1) => {
  let output = [];

  if (typeof end === 'undefined') {
    end = start;
    start = 0;
  }

  for (let i = start; i < end; i += step) {
    output.push(i);
  }

  return output;
};

export default StarRating;
```

When relevant, this `range` function will be provided to you on this course platform.

In terms of using this in the real world, I like to create a `utils.js` file that collects this and other handy JS functions. You can also use [the lodash “range” function](https://lodash.com/docs/4.17.15#range) from NPM.

> A simpler alternative?
>
> Lots of students have pointed out that we can solve this problem using modern built-in array methods.
>
> There are a few ways to do this, but here's the most straightforward option I've seen:
>
> ```jsx
> function StarRating({ rating }) {
>   return (
>     <div className="star-wrapper">
>       {Array(rating).fill().map((_, index) => (
>         <img
>           key={index}
>           alt=""
>           className="gold-star"
>           src="https://sandpack-bundler.vercel.app/img/gold-star.svg"
>         />
>       ))}
>     </div>
>   );
> }
> ```
>
> This does indeed work, and there’s nothing *wrong* with this approach, but I suppose I wonder why you’d *want* to do it this way when you can instead use a lovely flexible `range` function!
>
> Personally, I prefer to rely on a set of core utilities whenever I run into situations like this. I’ve used this `range` function for many years now, hundreds of times, and it’s served me very well. Whenever I need an array of numbers, I don’t even have to think about it. That’s the beauty of a solid convention. 😄
>
> This is also a relatively simple case; we don’t actually care about the specific numbers being generated. In other cases, like the one we’ll encounter in the next exercise, we need to generate specific arrays of numbers, and our `range` utility function can handle that without breaking a sweat.
>
> ---
>
> **But surely there’s a better way to implement our `range` function, using modern JS?** Many students have also reached out to share alternative implementations, like this one:
>
> ```js
> const range = (start, stop, step = 1) => Array.from(
>   { length: (stop - start) / step + 1 },
>   (_, i) => start + i * step
> );
> ```
>
> What do you think about this alternative? Is it better or worse?
>
> Earlier in my career, I would have told you it was better. It's nice and concise, which means there's less opportunities for typos and other bugs. And it uses functional programming principles: it doesn't mutate any variables, for example.
>
> And, if I was feeling particularly honest that day, I'd have admitted that the *real* reason I liked this alternative code is that it felt sophisticated. It was a step above the basic stuff I wrote as a junior developer. It made me feel smart.
>
> My thinking has changed quite a bit since then. These days, I *want* my code to be as basic as possible. When I come back to this code in 6 months, I want to be able to make sense of it as quickly and easily as possible. I also want to make sure that the code I write can be easily understood by the most junior members of my team.
>
> It’s harder to spot bugs in code like this. For example, did you notice that it won’t work if you only specify a `start` value?
>
> ```js
> range(0, 5);
> // ✅ Works correctly.
> // Produces [0, 1, 2, 3, 4]
>
> range(5);
> // ❌ Doesn’t work.
> // Produces []
> ```
>
> My vintage `range` definition is verbose and basic, but it works flawlessly and I can make sense of it without burning any calories. That’s the most important thing for me.
>
> I dig into this idea in a blog post I wrote, [“Clever Code Considered Harmful”](https://www.joshwcomeau.com/career/clever-code-considered-harmful/).
