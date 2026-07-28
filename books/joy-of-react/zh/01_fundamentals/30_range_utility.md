# 范围工具

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/08-range-util

正如我们所见 [a couple of lessons ago](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06.01-mapping),我们可以使用 `.map` 在一系列数据上添加,以生成 1 React 每个项目的元素。

但是,如果我们不这样做 *have* 阵列?

例如,收视率通常使用5星系统. 假设我们想把0到5个小明星图标 取决于评级

**Spend a few minutes poking at the problem here.** 你的目标是使 `n` 内部的恒星 `StarRating` 组成部分,其中 `n` 值为 `rating`:

这是一个棘手的问题!

我们的默认工具 JavaScript 做这种事情是 `for` 循环。 正如我们所得知的, `for` 我们无法使用我们内部的声明 JSX.

**Here's one solution:** 我们可以使用一个 `for` 循环 *above* 联合国 JSX,以创建我们的一系列要素:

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

我们创建一系列图像元素,其中包含 `for` 循环,然后我们把阵列 内部我们 JSX如我们所见 `.map`, React 只要我们提供一种独特的 `key` 每个元素。

## 功能选项

这种做法没有问题,但我有一个更好的选择: `range` 函数。

`range` 是一个工具函数。 这不属于 JavaScript 语言(不幸),但它 *is* 像罗达什这样的公用图书馆的主食。

**This is one of my favourite utilities.** 我用在每一个项目上(事实上,我已经用过20多次这个课程平台的代码库!) 我喜欢它。

为了了解它是如何运作的,让我们看看一些例子:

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

其实, **it's the expression version of a “for” loop statement,** 喜欢如何 `&&` 可用作“如果”声明的表达式。 也就是说我们可以用到我们 JSX.

这就是我们如何使用它:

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

`range(rating)` 将生成从 0 到 (但不包含) 的数组 `n`时, `n` 是所提供的评级。 然后,我们使用 `.map` 骗我们 [learned about](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06.01-mapping) 以在阵列上排列,为每个阵列创建我们恒星图像的副本。

对于 `key`,我们使用数组内产生的数字,因为我们知道这些数字将是独一无二的。

## 范围函数代码

这是如何 `range` 函数定义 :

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

这里有一个完整的解决方案 来证明这个功能:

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

相关时,这个 `range` 函数将在此课程平台上为您提供。

在现实世界中,我喜欢用它来创造 `utils.js` 收集此和其他工具的文件 JS 函数。 您还可以使用 [the lodash “range” function](https://lodash.com/docs/4.17.15#range) 从 NPM.

> 更简单的选择?
>
> 许多学生都指出,我们可以通过现代内置的阵列方法解决这个问题.
>
> 有几种方法可以做到这一点,但是我看到的最直接的选择是:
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
> 这确实可行,没有 *wrong* 不过我想我不知道为什么你会这样 *want* 当你可以使用可爱的灵活 `range` 函数 !
>
> 我个人更喜欢依靠一套核心设施, 我用过这个 `range` 也为我提供了很好的服务。 只要我需要数字, 这就是一个坚实的公约的美。
>
> 这也是一个相对简单的案例;我们并不关心产生的具体数字。 在其他情况下,像我们在下一次练习中将遇到的一样,我们需要产生具体的数组数字和我们的 `range` 公用功能可以处理它而不断汗.
>
> ---
>
> **But surely there’s a better way to implement our `range` function, using modern JS?** 许多学生也伸出援手,
>
> ```js
> const range = (start, stop, step = 1) => Array.from(
>   { length: (stop - start) / step + 1 },
>   (_, i) => start + i * step
> );
> ```
>
> 你觉得这个选择怎么样? 是好还是坏?
>
> 在我职业生涯的早些时候, 我会告诉你这是更好的。 精致简洁,表示打字机和其他bug的机会较少. 它使用功能编程原理:它不会改变任何变量,例如.
>
> 如果那天我感到特别诚实的话 我会承认 *real* 我之所以喜欢这个替代代码 是因为感觉很复杂 这是比我作为初级开发者 写的基本作品的一步。 这让我觉得很聪明。
>
> 从那时起,我的想法发生了很大变化。 这些天,我 *want* 我的密码是尽可能基本。 当我在6个月后回到这个代码时,我想能够尽可能迅速和轻松地理解它. 我也希望确保我写的代码能被我团队中最年轻的成员轻易理解.
>
> 更难在密码中发现错误。 例如,你是否注意到,如果你只指定一个 `start` 价值?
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
> 我的旧酒 `range` 定义是动词和基础的,但它是完美无缺的,我可以在不燃烧任何卡路里的情况下理解它。 这是对我最重要的事情。
>
> 我在博客上写道: [“Clever Code Considered Harmful”](https://www.joshwcomeau.com/career/clever-code-considered-harmful/).
