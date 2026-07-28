# 练习：默认状态与重置

检查下面这个计数器：

```jsx
function Counter({
  initialCount = 0,
}) {
  const [count, setCount] =
    React.useState(initialCount);

  return (
    <button
      type="button"
      onClick={() => {
        setCount((current) => current + 1);
      }}
    >
      {count}
    </button>
  );
}
```

请回答四个问题：

1. 组件挂载后，事实来源是什么？
2. 如果父组件之后传入不同的 `initialCount`，会发生什么？
3. 父组件应如何有意重置非受控计数器？
4. 如果父组件必须控制每次计数更新，API 应如何改变？

## 分析

`useState(initialCount)` 只会在初始化该挂载组件时使用这个属性。之后，本地 `count` 状态就是事实来源，后续属性变化不会覆盖它。

这种行为有效，但 API 必须表达得足够清楚。当后续属性更新会被有意忽略时，React 的状态结构指南建议使用 `initial` 或 `default` 前缀。`defaultCount` 也与 `defaultValue` 等原生 API 保持一致：

```jsx
function Counter({
  defaultCount = 0,
}) {
  const [count, setCount] =
    React.useState(defaultCount);

  return (
    <div>
      <output>{count}</output>
      <button
        type="button"
        onClick={() => {
          setCount((current) => current + 1);
        }}
      >
        Increment
      </button>
    </div>
  );
}
```

如果属性名称暗示持续控制，把属性复制到状态中就会产生问题；这里之所以合适，是因为契约明确表示“只把这个值用作初始默认值”。官方的[选择状态结构](https://react.dev/learn/choosing-the-state-structure#avoid-redundant-state)指南也做出了同样区分。

## 重置非受控计数器

如果新会话应创建全新计数器，可以为组件赋予新身份：

```jsx
function ScoreSession({
  sessionId,
  startingScore,
}) {
  return (
    <Counter
      key={sessionId}
      defaultCount={startingScore}
    />
  );
}
```

改变 `sessionId` 会重新挂载 `Counter`，因此 `useState` 会读取新的默认值。这也会重置计数器子树中的所有其他状态值与 DOM 节点。只有当完整重置符合产品含义时，才应使用这个 key。

React 的[保留与重置状态](https://react.dev/learn/preserving-and-resetting-state#resetting-state-with-a-key)指南记录了这种基于 key 的重置方式。

## 受控替代方案

如果父组件需要随时设置、重置、持久化或协调计数，就应让该值受控：

```jsx
function Scoreboard() {
  const [score, setScore] =
    React.useState(10);

  return (
    <section>
      <Counter
        count={score}
        onCountChange={setScore}
      />
      <button
        type="button"
        onClick={() => {
          setScore(10);
        }}
      >
        Reset score
      </button>
    </section>
  );
}

function Counter({
  count,
  onCountChange,
}) {
  return (
    <div>
      <output>{count}</output>
      <button
        type="button"
        onClick={() => {
          onCountChange(count + 1);
        }}
      >
        Increment
      </button>
    </div>
  );
}
```

现在，`Scoreboard` 中的 `score` 是唯一事实来源。`Counter` 只负责渲染该值并请求变化，不会把属性镜像到本地状态。

API 决策应服从职责归属：

- 后续更新由计数器拥有时，使用 `defaultCount`；
- 后续更新由父组件拥有时，使用 `count` 与 `onCountChange`；
- 领域身份改变且整棵非受控子树都应重置时，使用新 key。
