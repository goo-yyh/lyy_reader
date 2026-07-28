# Range Utility

The `.map` method renders one React element per item in an array. Sometimes the UI needs a repeated count but no source array exists yet.

But what if we don't *have* an array?

For example, it's common for ratings to use a 5-star system. Let's suppose we want to render 0 to 5 little star icons, depending on the rating.

The goal is to render `n` stars inside `StarRating`, where `n` is the integer `rating`.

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
        src="/images/gold-star.svg"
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

The loop is valid. A `range` function offers an expression that can be composed directly with `.map`.

`range` is a utility function. It's not part of the JavaScript language (unfortunately), but it *is* a staple of utility libraries like lodash.

It is useful whenever we need to generate a predictable numeric sequence for mapping or iteration.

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
          src="/images/gold-star.svg"
        />
      ))}
    </div>
  );
}
```

`range(rating)` produces an array from 0 up to, but not including, `rating`. Mapping that array creates one star image for each number.

For the `key`, we use the number generated within the array, since we know these numbers will be unique.

## Range function code

Here's how the `range` function is defined:

```js
const range = (start, end, step = 1) => {
  const output = [];

  if (typeof end === 'undefined') {
    end = start;
    start = 0;
  }

  if (step === 0) {
    throw new RangeError('step cannot be 0');
  }

  const shouldContinue = step > 0
    ? (value) => value < end
    : (value) => value > end;

  for (
    let value = start;
    shouldContinue(value);
    value += step
  ) {
    output.push(value);
  }

  return output;
};
```

Here's a complete solution demonstrating this function:

```jsx
function StarRating({ rating }) {
  return (
    <div className="star-wrapper">
      {range(rating).map((num) => (
        <img
          key={num}
          alt=""
          className="gold-star"
          src="/images/gold-star.svg"
        />
      ))}
    </div>
  );
}

const range = (start, end, step = 1) => {
  const output = [];

  if (typeof end === 'undefined') {
    end = start;
    start = 0;
  }

  if (step === 0) {
    throw new RangeError('step cannot be 0');
  }

  const shouldContinue = step > 0
    ? (value) => value < end
    : (value) => value > end;

  for (
    let value = start;
    shouldContinue(value);
    value += step
  ) {
    output.push(value);
  }

  return output;
};

export default StarRating;
```

In an application, place a shared `range` helper in a utility module and test its contract. A project that already depends on Lodash can use its documented [`range`](https://lodash.com/docs/4.17.15#range) implementation instead.

> A count-only alternative
>
> When the only requirement is an array of indexes from `0` through `rating - 1`, `Array.from` expresses that narrower operation directly:
>
> ```jsx
> function StarRating({ rating }) {
>   return (
>     <div className="star-wrapper">
>       {Array.from({ length: rating }, (_, index) => (
>         <img
>           key={index}
>           alt=""
>           className="gold-star"
>           src="/images/gold-star.svg"
>         />
>       ))}
>     </div>
>   );
> }
> ```
>
> This is concise and clear for a count. A reusable `range` earns its extra code when callers need arbitrary starts, exclusive ends, or step sizes.
>
> A compact `Array.from` implementation is also possible:
>
> ```js
> const range = (start, stop, step = 1) => Array.from(
>   { length: Math.ceil((stop - start) / step) },
>   (_, i) => start + i * step
> );
> ```
>
> This shorter version has a narrower, undocumented contract. It does not support the one-argument form:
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
> It also needs explicit handling for a zero step and for direction mismatches. Concision is useful only after the function's supported inputs are clear. Prefer the implementation whose contract is obvious, tested, and sufficient for its callers.
