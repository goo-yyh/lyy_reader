# 衍生状态

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/03-deriving-state

因此,一个既定的“最佳做法”是: React 应该是 **always store the minimum amount of data in state**如果能从国家得到什么,它应该是。

这到底是什么意思? 在实践中如何运作?

让我们通过一个例子,从 [Wordle project](https://courses.joshwcomeau.com/joy-of-react/project-wordle) 我们之前见过

视频摘要

我拍摄了这段视频 大约在课程启动一个月后。 从那时起,数百人经历了这个项目,并提出了他们的解决方案。 我注意到一些趋势 有些地方似乎有些混乱 其中之一是如何构建状态。

在Wordle项目中,主要的状态是 `guesses` 数组。 它拥有一系列字符串:

```js
const [guesses, setGuesses] = React.useState([]);
// ['HELLO', 'WORLD']
```

现在,这不是 *all* 为了制作出UI,我们需要的数据。 我们还需要知道猜测中每个字母的状态(无论某个字母是 `incorrect`, `misplaced`,或 `correct`).

我计算了状况 `Guess` 组件 :

```jsx
function Guess({ value, answer }) {
  const result = checkGuess(value, answer);

  return (
    <p className="guess">
      {range(5).map((num) => (
        <Cell
          key={num}
          letter={result ? result[num].letter : undefined}
          status={result ? result[num].status : undefined}
        />
      ))}
    </p>
  );
}
```

那个 `checkGuess` 函数转动字符串像 `"HELLO"` 输入数组对象 :

```js
console.log(result);
/*
  [
    { letter: 'H', status: 'incorrect' },
    { letter: 'E', status: 'incorrect' },
    { letter: 'L', status: 'incorrect' },
    { letter: 'L', status: 'incorrect' },
    { letter: 'O', status: 'misplaced' },
  ]
*/
```

许多学生想知道: *wouldn't it make more sense to do this calculation on submit?*

重新计算太浪费了 `result` 在每一个曲折。 每次用户提交新的猜测时,我们都会重复之前的每个猜测!

如果我们做了这个工作呢? *on submit*,然后直接将该阵列存储在状态中 ?

```js
function handleSubmitGuess(tentativeGuess) {
  // Instead of storing the guess itself,
  // store the calculated result:
  const result = checkGuess(tentativeGuess, answer);

  const nextGuesses = [...guesses, result];
  setGuesses(nextGuesses);
}
```

这个方法很好 但我有两件事想研究

1. 业绩关切是否有效
2. 哪种方法比较可行

为了表现 我设定了一个基准 [as discussed in Module 2](https://courses.joshwcomeau.com/joy-of-react/02-state/06.01-mutation-bugs#but-isnt-this-inefficient)它看起来像这样:

```js
const start = Date.now()
const numberOfIterations = 100_000;

let result;
for (let i = 0; i < numberOfIterations; i++) {
  result = checkGuess(tentativeGuess, answer);
}

const totalTimeTaken = Date.now() - start;
console.log(totalTimeTaken / numberOfIterations);
```

这告诉我从结果中生成这些物体所需的毫秒数。 我重复了很多次(100k)的计算,以获得一个单一计算的现实估计(否则,它将总是回合到0).

结果:在我的机器上, **the calculation takes 0.5 microseconds**.

就上下文而言,100毫秒是一般接受的阈值,以表示需要多少时间才能明显。 如果用户提交他们的猜想,结果以50ms,75ms,或90ms显示,则感觉是多或少瞬间. 如果它需要110毫秒, 那会感觉很短的延迟。

**And so, when we do the math:** 联合国 `checkGuess` 函数需要慢20万x,才能让用户注意到它。

可以说,我的电脑比Android智能手机的预算更强大,但速度并不快20万倍. 我相信,在没有任何情况下,这种"猜想计算"过程会以任何明显的方式影响性能.

**But what if it *已经* affect the performance?*那样的话,我们可以使用模块3中讨论过的记忆技术!

例如,我们可以记住这个部分:

```js
const Guess = React.memo(
  function Guess({ value, answer }) {
    const result = checkGuess(value, answer);

    return (
      <p className="guess">
        {range(5).map((num) => (
          <Cell
            key={num}
            letter={result ? result[num].letter : undefined}
            status={result ? result[num].status : undefined}
          />
        ))}
      </p>
    );
  }
);
```

转身 `Guess` 我们保证它只会在 `value` 或 `answer` 道具变化. 这意味着, `checkGuess` 计算将只在 *needs* 发生。

好吧,所以希望我已经说服你, 我们不必担心 表现像这样的情况。 我们可以集中探讨在可维持性方面的最佳办法。 我们采用哪种方法最容易?

好吧,让我们假设我们是全新的 这个密码库。 哪个州形状比较容易理解?

```js
// Option 1
['HELLO', 'WORLD', 'THIRD'];

// Option 2
[
  [
    { letter: 'H', status: 'incorrect' },
    { letter: 'E', status: 'incorrect' },
    { letter: 'L', status: 'incorrect' },
    { letter: 'L', status: 'incorrect' },
    { letter: 'O', status: 'misplaced' },
  ],
  [
    { letter: 'W', status: 'correct' },
    { letter: 'O', status: 'correct' },
    { letter: 'R', status: 'correct' },
    { letter: 'L', status: 'incorrect' },
    { letter: 'D', status: 'incorrect' },
  ],
  [
    { letter: 'T', status: 'incorrect' },
    { letter: 'H', status: 'incorrect' },
    { letter: 'I', status: 'incorrect' },
    { letter: 'R', status: 'misplaced' },
    { letter: 'D', status: 'incorrect' },
  ],
]
```

通过将最低数量的数据存储在状态中,我们使状态更容易概念化. 国家是数据“纯粹的”代表,这是非常优雅的。

随着时间推移,随着我们增加越来越多的特征,应用往往变得越来越复杂. 如果我们有10个状态变量 `Game` 如果它们更容易解释,那会更好吗?

这也适用于: **state updates.**

我们假设Wordle是我们全职的工作 我们的经理闯进我们的公寓 说"我们有麻烦了" 用户越来越沮丧. 我们要让用户 *edit* 他们之前的猜测。

我们如何解决这个问题? 如果我们的状态是一连串的, 我们可以做这样的事情:

```js
function updateGuess(guessIndex, newValue) {
  const nextGuesses = [...guesses];
  nextGuesses[guessIndex] = newValue;

  setGuesses(nextGuesses);
}
```

我们期望这个功能能改变这种状态:

```js
console.log(guesses);
// ['HELLO', 'WORLD'];

updateGuesses(1, 'WORKS');
// Next state: ['HELLO', 'WORKS'];
```

因为我们的状态是相对简单的形状——一系列的字符串——这是一个相当直截了当的转变.

但是,在另一种方法,即状态的形状要复杂得多的情况下,更新变得更具挑战性. 我们要么做一个复杂的数据操作(编辑一个阵列内的物体), *or* 我们必须复制工作来生成数据(例如: `checkGuess` 函数)。

当我们在状态下存储衍生数据,这意味着我们必须 *repeat* 这些计算,只要我们想 *change* the州. 这可能成为沉重的负担。

但是,如果我们把最低代表制储存在州里,我们就可以更容易地改变州. 当状态变化时,组件会重新递归,任何用来获取数据的计算都会重新运行,自动生成新的值.

有一些例外(我们很快会讨论),但一般来说,当我们不将衍生数据存储在状态中时,我们的生活会变得容易得多.

> 视频跳过 。

> 小更正
>
> 在以上视频中,我说 `checkGuess` 函数以0.5纳秒完成。 从那时起,我了解到纳米秒就是 *billionth* 就一会儿 我应该说微秒。*millionth* 页:1

你可以看看其他办法 *without* 产生状态, [on Github](https://github.com/joy-of-react/project-wordle/compare/solution...no-derived-state)但请记住,我 *don't* 建议这一办法。

更多信息 :

- 如何衡量代码,测试我们的直觉
- 纪念在 React
