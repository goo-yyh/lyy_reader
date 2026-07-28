# 阵列调整结构

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/06-array-destructuring

假设我们有一些数据 生活在一个阵列中, 我们想要提取出来 并分配到一个变量。

传统上,这是通过逐项索引访问,并以典型的指派说明来给它定值来实现的:

```js
const fruits = ['apple', 'banana', 'cantaloupe'];
const firstFruit = fruits[0];
const secondFruit = fruits[1];
```

**Destructuring assignment** 为完成这项任务提供了更好的方法:

```js
const fruits = ['apple', 'banana', 'cantaloupe'];
const [firstFruit, secondFruit] = fruits;
```

你第一次见到它, 前面的数组括号 `=` 看起来很狂野。

我是这样想的: `[` `]` 使用字符 *after* 转让经营者(`=`),它们被用来将项目包成数组. 当它们被使用时 *before*他们做相反,他们 *unpack* 来自数组的项目 :

```js
// Packing 3 values into an array:
const array = [1, 2, 3];

// Unpacking 3 values from an array:
const [first, second, third] = array;
```

归根结底,这不是一个真正的游戏改变者, 但它是一个整洁的小聚会技巧 可以清理的东西一点点。

> 跳过项目
>
> 如果我们只想抢第二件东西, *not* 第一个? 在这种情况下,我们是否可以使用分解分配?
>
> 事实上,我们可以:
>

>
> ```js
> const fruits = ['apple', 'banana', 'cantaloupe'];
> const [, secondFruit] = fruits;
> ```
>
> 我们走了 `firstFruit`但保持逗号。 基本上,我们留下了一个缺口 第一个变量曾经是。 如果你熟悉床单音乐,你可以像休息一样思考.
>
> 从技术上讲,我们可以留下许多空白,选择和选择我们想要的项目:
>
> ```js
> const fruits = [
>   'apple',
>   'banana',
>   'cantaloupe',
>   'durian',
>   'eggplant'
> ];
>
> const [, secondFruit,,, fifthFruit] = fruits;
>
> console.log(secondFruit); // ‘banana’
> console.log(fifthFruit); // ‘eggplant’
> ```
>
> 这是个有趣的小把戏 分解任务,但说实话,我不知道是不是 *great* 在复杂的情况下的想法。 我觉得用标准标记更简单:
>
> ```js
> const secondFruit = fruits[1];
> const fifthFruit = fruits[4];
> ```
