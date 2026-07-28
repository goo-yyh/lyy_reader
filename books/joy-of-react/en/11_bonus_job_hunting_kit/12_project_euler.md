# Project Euler

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.04-euler

When it comes to front-end developer roles, *most* companies have realized that “Data Structures & Algorithms” questions aren't really relevant for the work we do on the job. Occasionally, however, you might run into these sorts of problems.

In this challenge, we're going to solve a problem from a site called [Project Euler](https://projecteuler.net/archives).

Project Euler is a list of math-focused programming challenges. They're intended primarily for people with a mathematics background. Specifically, we're going to do a modified version of [Problem 5](https://projecteuler.net/problem=5).

Here's the prompt:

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

## Difficulty

Honestly, I'm not sure! It's a very different problem from the sorts of things we cover in the course. I'd say it's a “medium” difficulty problem *if* you're comfortable with JavaScript, and have some experience with math.

## Rules

- This playground comes with
  
  lodash
  
  installed, and you're also given the
  
  range function
  
  in a local
  
  /utils.js
  
  file. Aside from this, no third-party packages are allowed.
- Feel free to google math questions.

## Playground

In the playground below, you'll find a mini test app, similar to the one used for [FizzBuzz](https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/03.01-fizz-buzz).

The expected output for the provided test case is `2520`.

For questions like these, there's often a focus on performance / efficiency, so if you're able to solve this problem, you should also consider any optimizations.

> Infinite loops
>
> As you work on your solution, you might introduce an infinite loop. This can happen if the playground reloads while your approach is only half finished.
>
> To prevent the browser tab from crashing, this playground will automatically bail out if it detects that a loop as run more than 10,000 times. This should mean you can write code without worrying about infinite loops.
>
> If you do run into any issues, you can [delete your saved snippet](https://courses.joshwcomeau.com/joy-of-react/delete-snippets).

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

> Hint
>
> To solve this problem, we want to go through all of the numbers between 1 and infinity, one by one, checking to see if this particular number is our answer.
>
> We can use a `while` loop to do this.

> Hint
>
> For each number, we want to check if it can be divided by all of the values between `rangeStart` and `rangeEnd`.
>
> You can use the `range` utility to create an array that includes all of the values in this range. Then, you can use the [.every() array method](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every) to get a `true`/`false` answer to whether our main number is divisible by all of these values.

> Hint
>
> In terms of performance optimizations, we want to make sure we aren't doing unnecessary calculations.
>
> For example, suppose we're checking if our number is divisible by 1 through 4, and that the number in question is 10.
>
> 10 is divisible by 1 and 2, but it's not divisible by 3. And so, we don't even have to check if it's divisible by 4. We know that 10 can't possibly be the answer, so we can skip the rest of the work.

## My attempt

> Video skipped.

> Attempt code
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
