# range 工具函数

`.map` 可以遍历数据数组，并为每一项渲染一个 React 元素。但有时界面只需要重复指定次数，手头并没有现成数据数组。

但如果手头**没有**数组呢？

例如，评分系统经常采用五星制。假设我们希望根据评分值，渲染 0 到 5 个小星星图标。

目标是在 `StarRating` 组件中渲染 `n` 颗星，其中 `n` 是整数 `rating`。

在 JavaScript 中，处理这类任务最常用的工具是 `for` 循环。但我们已经知道，`for` 是语句，不能直接写在 JSX 中。

**一种解决方案**是在 JSX 上方使用 `for` 循环，预先创建元素数组：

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

我们先通过 `for` 循环创建一个图像元素数组，再在 JSX 中渲染这个数组。与 `.map` 的结果相同，只要为每个元素提供唯一的 `key`，React 就能替我们“展开”数组并逐一渲染其中的元素。

## 函数式替代方案

这段循环完全有效。`range` 函数则提供了一个可以直接与 `.map` 组合的表达式。

`range` 是一个工具函数。遗憾的是，它不是 JavaScript 语言的一部分，但在 lodash 等工具库中十分常见。

当我们需要生成可预测的数字序列用于映射或迭代时，这个函数很实用。先看几个例子：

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

本质上，`range` 是 `for` 循环语句的**表达式版本**，就像 `&&` 可以充当 `if` 语句的表达式版本一样。因此，我们能够在 JSX 中使用它。

具体写法如下：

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

`range(rating)` 会生成一个从 0 开始、到 `rating` 之前结束的数组。映射这个数组，就能为每个数字创建一张星星图片。

数组中的数字彼此唯一，因此可以直接把它们用作 `key`。

## range 函数的实现

`range` 函数的定义如下：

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

下面是一份使用这个函数的完整解答：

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

在应用中，可以把共享的 `range` 放进工具模块，并测试它的输入契约。已经依赖 Lodash 的项目也可以直接使用其文档中的 [`range`](https://lodash.com/docs/4.17.15#range) 实现。

> 只需要计数时的替代方案
>
> 如果唯一需求只是得到从 `0` 到 `rating - 1` 的索引数组，`Array.from` 可以直接表达这个更窄的操作：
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
> 对纯计数需求来说，这种写法简洁清楚。调用方需要任意起点、排他终点或步长时，可复用的 `range` 才值得多写一些代码。
>
> 也可以用 `Array.from` 写出很紧凑的版本：
>
> ```js
> const range = (start, stop, step = 1) => Array.from(
>   { length: Math.ceil((stop - start) / step) },
>   (_, i) => start + i * step
> );
> ```
>
> 这个较短版本具有更窄、但没有写明的输入契约。它不支持单参数形式：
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
> 它还需要显式处理步长为 0 和方向不匹配的情况。只有在支持的输入范围清晰之后，简洁才有价值。应选择契约明显、经过测试且足以满足调用方需求的实现。
