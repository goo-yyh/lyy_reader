# 菲兹布兹

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.01-fizz-buzz

好吧,让我们从最著名的技术访谈挑战开始。

传说这个挑战的产生是为了让雇主们看看最近的计算机科学毕业生是否对编程基本原理感到自在. 显然,CS方案在教授学生很多理论,但没有帮助他们建立解决问题的技能.

挑战是这样的:

```js
/*
  Write a function that takes a number as a parameter.

  • If that number is a multiple of 3, it should return "Fizz".
  • If that number is a multiple of 5, it should return "Buzz".
  • If that number is a multiple of both 3 AND 5, it should return "FizzBuzz".
  • Otherwise, it should return `undefined`.
*/

fizzbuzz(2);    // undefined
fizzbuzz(3);    // "Fizz"
fizzbuzz(5);    // "Buzz"
fizzbuzz(15);   // "FizzBuzz"
fizzbuzz(40);   // "Buzz"
fizzbuzz(45);   // "FizzBuzz"
```

## 困难

这是你在本节中要处理的最具挑战性的问题。 我想从比较直接的开始

虽然如此,它也依赖于 JS 解决问题的技能,这不是我们在课程中直接处理的。

## 游戏场

为应对这一挑战,您将为 `fizzbuzz` 函数如下。

您可以使用 **Result** 显示您的解决方案是否有效 。

```html
/*
  Requirements:

  • If `n` is a multiple of 3, it should return "Fizz".
  • If `n` is a multiple of 5, it should return "Buzz".
  • If `n` is a multiple of both 3 AND 5, it should return "FizzBuzz".
  • Otherwise, it should return `undefined`.
*/

function fizzbuzz(n) {
  // TODO
}

export default fizzbuzz;
```

> 提示
>
> 别太复杂了 这个问题可以通过一个如果/else-if语句的链条来解决.

## 我的尝试

> 视频跳过 。

> 尝试代码
>

>
> 我最后在录像里说:
>
> ```js
> function fizzbuzz(n) {
>   if (n % 3 === 0 && n % 5 === 0) {
>     return 'FizzBuzz';
>   } else if (n % 3 === 0) {
>     return 'Fizz';
>   } else if (n % 5 === 0) {
>     return 'Buzz';
>   }
> }
> ```
>
> 想想看,我想我们可以 *even clearer.* 我有点喜欢做这样的事情:
>
> ```js
> function fizzbuzz(n) {
>   const isDivisibleByThree = n % 3 === 0;
>   const isDivisibleByFive = n % 5 === 0;
>
>   if (isDivisibleByThree && isDivisibleByFive) {
>     return 'FizzBuzz';
>   } else if (isDivisibleByThree) {
>     return 'Fizz';
>   } else if (isDivisibleByFive) {
>     return 'Buzz';
>   }
> }
> ```
>
> 正如我在录影带中提到的, 我们肯定可以做一些更聪明的事。 例如,我们可以通过建立字符串来减少重复:
>
> ```js
> function fizzbuzz(n) {
>   let output = '';
>
>   if (n % 3 === 0) {
>     output += 'Fizz';
>   }
>
>   if (n % 5 === 0) {
>     output += 'Buzz';
>   }
>
>   return output || undefined;
> }
> ```
>
> 不过,就个人而言,我觉得这是朝着错误方向迈出的一步。 我必须燃烧更多的卡路里 才能把密码转换成原来的要求
