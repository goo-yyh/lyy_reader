# 从状态派生值

状态应只包含 React 必须记住的最小变化信息。如果某个值能在渲染期间根据当前属性与状态计算出来，通常应直接计算，而不是再保存一份需要同步的副本。

这里的目标不是减少字节数，而是减少可能彼此冲突的独立事实。

## 保存源数据，计算其解释结果

考虑一个单词游戏。已提交的猜测属于用户输入，因此应放在状态中：

```js
const [guesses, setGuesses] =
  React.useState([]);

// ['HELLO', 'WORLD']
```

每个字母的状态取决于猜测与当前答案，因此可以派生：

```jsx
function Guess({ value, answer }) {
  const result = checkGuess(value, answer);

  return (
    <div
      className="guess"
      role="group"
      aria-label={`Guess: ${value}`}
    >
      {result.map(
        ({ letter, status }, index) => (
          <Cell
            key={index}
            letter={letter}
            status={status}
          />
        )
      )}
    </div>
  );
}
```

`checkGuess` 是纯函数。只要 `value` 或 `answer` 变化，渲染就会计算出对应结果，不需要同步第二份状态值。

同时保存两种值会重复表达同一个事实：

```js
function submitGuess(value) {
  const result = checkGuess(value, answer);

  setGuesses((current) => [
    ...current,
    {
      value,
      result,
    },
  ]);
}
```

如果答案、评分规则或猜测日后发生变化，已保存的结果就可能过期。每一条更新路径都必须记得重新计算两种表示。

使用最小状态时，编辑猜测仍然只是一次直接转换：

```js
function updateGuess(index, nextValue) {
  setGuesses((current) =>
    current.map((guess, guessIndex) =>
      guessIndex === index
        ? nextValue
        : guess
    )
  );
}
```

下一次渲染会自动派生所有受影响的字母状态。

## 常见派生值

许多值只需作为普通的渲染期常量：

```js
const fullName =
  `${firstName} ${lastName}`.trim();

const charsRemaining =
  maxChars - message.length;

const visibleItems = items.filter(
  (item) => item.category === selectedCategory
);
```

把它们放入状态会增加额外的 setter、额外的更新路径，以及暂时或永久不一致的机会。

官方的[选择状态结构](https://react.dev/learn/choosing-the-state-structure)指南也因此建议避免冗余与重复状态。

## 性能不会改变事实来源

在渲染期间执行纯计算是正常行为。应先测量再优化：格式化字符串或过滤规模适中的数组，通常比维护同步状态更便宜也更安全。

如果性能分析确认某项计算开销很大，应记忆化计算，而不是改变数据模型：

```jsx
function Guess({ value, answer }) {
  const result = React.useMemo(
    () => checkGuess(value, answer),
    [value, answer]
  );

  return (
    <GuessCells result={result} />
  );
}
```

[`useMemo`](https://react.dev/reference/react/useMemo) 是性能优化，而不是语义保证。即使 React 重新计算该值，组件也必须保持正确。同样，`memo` 可以减少部分子组件渲染，但不会定义或保证组件身份。

## 看似可计算却应保存的值

如果一个值是独立事实，而不是当前输入的可重现视图，就应放入状态。例如：

- 需要跨渲染保留的用户输入；
- 由事件或计时器改变的工作流阶段；
- 日后不能重新解释的服务端响应或历史快照；
- 等待外部确认的乐观值。

例如，产品可能要求保留提交时服务端返回的确切分数。此时，即使客户端函数今天能计算出相似值，该分数仍然是历史源数据。

可以用三个问题判断：

1. 对于当前属性与状态，是否只有一个正确结果？
2. 两种已存表示是否可能互相矛盾？
3. 该值是当前计算结果，还是必须保留历史的事件事实？

第一类应当派生；第二类只有在代表独立事实来源时才应保存。
