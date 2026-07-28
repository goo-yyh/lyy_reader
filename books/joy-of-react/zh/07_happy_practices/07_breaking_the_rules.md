# 派生值与独立状态

“能派生就派生”是一条关于事实来源的规则，并不是要求删除所有恰好与其他值相关的状态变量。

真正的判断依据是：该值是否完全由当前输入决定。

## 真正可派生的游戏结果

如果单词游戏会在猜对或用完最后一次机会后立即结束，结果就是确定的：

```js
function getGameOutcome({
  guesses,
  answer,
  maxAttempts,
}) {
  if (guesses.includes(answer)) {
    return 'won';
  }

  if (guesses.length >= maxAttempts) {
    return 'lost';
  }

  return 'playing';
}
```

组件只需保存已提交的猜测：

```jsx
function Game({
  answer,
  maxAttempts = 6,
}) {
  const [guesses, setGuesses] =
    React.useState([]);

  const outcome = getGameOutcome({
    guesses,
    answer,
    maxAttempts,
  });

  return <p>Game outcome: {outcome}</p>;
}
```

如果单独保存 `outcome`，就可能出现 `outcome === 'won'`，但没有任何猜测匹配答案的矛盾状态。派生结果可以消除这种不可能状态。

## 工作流状态可以独立存在

现在加入猜测数组无法描述的产品行为：

- 介绍界面等待用户开始；
- 揭示动画会暂时禁用输入；
- 用户可以暂停和继续；
- 服务端可能拒绝提交或要求重试。

这些都是由事件驱动的工作流阶段，而不是对猜测数组的解释：

```jsx
function Game({
  answer,
  maxAttempts = 6,
}) {
  const [guesses, setGuesses] =
    React.useState([]);
  const [phase, setPhase] =
    React.useState('ready');

  const outcome = getGameOutcome({
    guesses,
    answer,
    maxAttempts,
  });

  const canAcceptGuess =
    phase === 'playing' &&
    outcome === 'playing';

  // phase: ready | playing | revealing | paused
  // outcome: playing | won | lost

  return (
    <p data-phase={phase}>
      {canAcceptGuess
        ? 'Ready for a guess'
        : `Current result: ${outcome}`}
    </p>
  );
}
```

`phase` 值得放入状态，因为用户操作、动画完成与网络事件都会独立改变它。`outcome` 仍然保持派生，因为相同的猜测、答案与次数限制必然得到相同结果。

这种拆分比一个含义过多的 `gameStatus` 更精确。它区分了**工作流**与**游戏结果**，并让二者各自拥有唯一事实来源。

## 历史事实不是当前派生值

一个值即使在数学上可以重现，也可能代表由事件产生的事实。假设服务端会在提交猜测时记录评分规则版本与所得分数：

```js
{
  guess: 'CRANE',
  awardedPoints: 420,
  scoringVersion: 3,
}
```

如果用今天的评分函数重新计算这条记录，就会改写历史。已保存分数是权威事件数据，而不是冗余 UI 状态。

## 严谨的例外判断

增加看似冗余的状态前，可以依次提问：

1. 纯函数能否根据当前属性与状态确定该值？
2. 同时保存两个值是否会产生互相矛盾的组合？
3. 该值是否会因自身的用户、计时器、网络或浏览器事件而变化？
4. 它是否必须保留过去某一时刻的事实？
5. 能否把问题拆成一个派生值与一个更小的独立状态？

如果前两个问题的答案都是肯定的，就应派生该值。如果第三或第四个问题的答案是肯定的，它可能是值得保存的独立事实。第五个问题往往能得到最清晰的模型。

React 的[选择状态结构](https://react.dev/learn/choosing-the-state-structure)指南强调避免冗余与矛盾状态，同时仍应组合真正相关的状态。目标不是机械遵守规则，而是让每个事实都拥有一个清晰的负责人。
