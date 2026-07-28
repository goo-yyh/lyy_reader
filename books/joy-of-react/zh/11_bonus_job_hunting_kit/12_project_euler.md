# 欧拉项目

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.04-euler

关于前端开发者的角色, *most* 公司意识到,“数据结构和算法”问题与我们从事的工作并不真正相关。 但偶尔你可能会遇到这样的问题

在这项挑战中,我们将从一个名为“解决”的网站上解决问题。 [Project Euler](https://projecteuler.net/archives).

Euler项目是一个以数学为重点的编程挑战列表. 它们主要针对有数学背景的人. 具体来说,我们要做一个修改版的 [Problem 5](https://projecteuler.net/problem=5).

这里的提示:

```js
/*
Create a function that takes two parameters, `rangeStart` and `rangeEnd`. The goal is to calculate the smallest possible value which is evenly divisible by all of the numbers between `rangeStart` and `rangeEnd` (inclusive).

For example:
smallestMultiple(1, 4);
  → 12

The answer is 12 because that's the smallest number that can be evenly divisible by 1, 2, 3, and 4:

12 ÷ 1 = 12
12 ÷ 2 = 6
12 ÷ 3 = 4
12 ÷ 4 = 3
```

## 困难

老实说,我不确定! 这是一个非常不同的问题 与我们所覆盖的东西 在课程。 我觉得这是一个“中等”难题 *if* 你感觉很舒服 JavaScript,并有一些数学经验。

## 规则

- 这个游乐场是伴随着
  
  摇篮
  
  安装了,你也可以
  
  范围函数
  
  当地
  
  /utils.js.
  
  文档。 除此之外,不允许第三方包件.
- 随便你问谷歌数学问题吧

## 游戏场

在下面的游乐场里,你会找到一个迷你测试应用程序, 类似于用来 [FizzBuzz](https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/03.01-fizz-buzz).

提供的测试案例的预期产出是: `2520`.

对于这样的问题,往往会注重性能/效率,所以如果你能解决这个问题,也应该考虑任何优化.

> 无限循环
>
> 当你在研究解决方案时 你可能会引入无限循环 如果游乐场重新装填,而你接近时只完成了一半,这种情况就可能发生.
>
> 为防止浏览器标签崩溃,如果这个游乐场发现一个循环运行超过10,000次,则会自动退出. 这应该意味着你可以写代码而不担心无限循环.
>
> 如果你遇到任何问题,你可以 [delete your saved snippet](https://courses.joshwcomeau.com/joy-of-react/delete-snippets).

```html
/*
Create a function that takes two parameters, `rangeStart` and `rangeEnd`. The goal is to calculate the smallest possible value which is evenly divisible by all of the numbers between `rangeStart` and `rangeEnd` (inclusive).

smallestMultiple(1, 10);
  → 2520
*/

function smallestMultiple(rangeStart, rangeEnd) {
  // TODO
}

export default smallestMultiple;
```

> 提示
>
> 为了解决这个问题,我们想逐一检查1到无限之间的所有数字,检查这个特定的数字是否是我们的答案.
>
> 我们可以用一个 `while` 循环来做到这一点。

> 提示
>
> 对于每个数字,我们要检查它是否可以被所有值除以 `rangeStart` 和 `rangeEnd`.
>
> 你可以用这个 `range` 用于创建包含此范围内所有值的数组。 那么,你可以使用这个 [.every() array method](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every) 获取一个 `true`/`false` 回答我们的主数是否被所有这些值所分散。

> 提示
>
> 在性能优化方面,我们希望确保我们没有做不必要的计算.
>
> 例如,假设我们在检查我们的数字是否可分辨为1到4,而所涉及的数字是10。
>
> 10是1和2的分化,但3的分化并不明显. 因此,我们甚至不用检查它是否可分辨为4。 我们知道10不可能是答案 所以我们可以跳过剩下的工作

## 我的尝试

> 视频跳过 。

> 尝试代码
>

>
> ```js
> import { range } from './utils';
>
> /*
>   The `smallestMultiple` function should return the
>   lowest number that is evenly divisible by all of the
>   integers between `rangeStart` and `rangeEnd`.
> */
> function checkIfIndexIsAnswer(index, divisors) {
>   return divisors.every(
>     (rangeValue) => index % rangeValue === 0
>   );
> }
>
> function smallestMultiple(rangeStart, rangeEnd) {
>   // Start with 1, go up 1 by 1, checking if this
>   // number is the answer.
>   // For each number, check if it can be divided
>   // by all values between rangeStart and rangeEnd.
>   let index = rangeEnd;
>   let answer;
>   const divisors = range(rangeStart, rangeEnd + 1);
>
>   while (!answer) {
>     answer = checkIfIndexIsAnswer(index, divisors);
>
>     if (answer) {
>       return index;
>     } else {
>       index += 1;
>     }
>   }
> }
>
> export default smallestMultiple;
> ```
