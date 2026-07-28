# 调用密钥

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/01-leveraging-keys

视频摘要

假设我们正在建立一个UI, 我们有一个很大的显示价格, 当用户选择一个新的计划时它会改变:

价格之间的过渡有点突然,

我们可以完成这部动画 CSS 键框动画。 我冒昧地创作了一部动画,但效果不佳. 它只在页面载荷上运行,而不是在计划变更时运行.

CSS keyframe 动画运行 ASAP, 当其中之一:

- 那个 DOM 节点首先创建,或者
- 那个 CSS 类添加到已有的 DOM 节点。

这个教训就是如何解决这个问题。 在下面,你会找到一个游乐场 包含所有的启动码你需要。 我们深入审查这段视频中的代码,所以如果你不确定它是如何工作的,请审查这段视频.

> 视频跳过 。

这是录像上的游乐场 最多15分钟 看能不能重新触发 CSS 键框动画 `price` 道具更改 :

---

好吧,我们谈谈我今天如何解决这个问题:

视频摘要

解决方案是这样的:

```jsx
// PriceDisplay.js
function PriceDisplay({ price }) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
  \n\
  return (
    <div className={styles.wrapper}>
      <div key={price} className={styles.animated}>
        {formattedPrice}
      </div>
    </div>
  );
}
```

我们要加一个 `key` 适用于适用 `animated` 课。 一些奇迹般的, 这完全满足了我们需要, 而代码是完美的!

但是这怎么行呢?

至今为止,我们已经看到 关键在这样的情景中:

```jsx
function App() {
  return (
    <ul>
      {data.map(contact => (
        <ContactCard
          key={contact.id}
          name={contact.name}
          job={contact.job}
          email={contact.email}
        />
      ))}
    </ul>
  );
}
```

这是最常用的 `key` 属性。 我们需要在这里添加一个键, 否则我们会得到一个控制台警告。

键允许 React 连接到特定的ID React 元素和相关 DOM当数据发生变化时, React 使用键来确定什么 DOM 需要操作( 无论我们是否编辑一个 DOM 节点,重排节点,或者破坏/重建节点).

**This is difficult to explain in the summary;** 我建议观看这段视频 得到一个更清晰的解释!

在我们 `PriceDisplay` 组件,我们正在设定 `key` 等于价格:

```jsx
<div key={price} className={styles.animated}>
  {formattedPrice}
</div>
```

假设价格开始于 `0`。这意味着键等于 `"0"` (钥匙) *must* 成为字符串,因此数字 0 被转换成字符串 。

那么,让我们假设价格变化 `100`。关键更新到 `"100"`.

通过改变钥匙,我们告诉 React 那个 **this is a fundamentally-different element**。而不是调整现有的 DOM它会取代它。 当前 `<div>` 被删除 DOM,并创建了全新的. 并且由于是新节点,动画再次运行.

当我第一次得知这个方法, 它感觉有点狡猾。 钥匙是为了帮助我们制造阵列 对吧? 通过这种方式,我们是否正在利用一些无证特征,这些特征可能在将来的版本中有所改变? React?

**Not at all.** 事实证明,这是方法 React 团队 [recommends we take](https://react.dev/learn/you-might-not-need-an-effect#resetting-all-state-when-a-prop-changes) 解决这种问题。

这也不是什么聪明的把戏;我们正用钥匙的用法完全如意! 密钥比我们常想的要通用得多, 这对他们来说是100%有效的使用案例。

> 视频跳过 。

如以上影片所述,

```jsx
// PriceDisplay.js
function PriceDisplay({ price }) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);

  return (
    <div className={styles.wrapper}>
      <div key={price} className={styles.animated}>
        {formattedPrice}
      </div>
    </div>
  );
}
```

## 替代办法

我们已经看到如何 `key` 属性可以帮助我们解决这个问题,但是我们还能如何解决这种问题呢?

我们讨论一下

视频摘要

在这个视频中,我们走过另一种方式。 看起来是这样的:

```jsx
function PriceDisplay({ price }) {
  const [applyAnimation, setApplyAnimation] = React.useState(false);

  React.useEffect(() => {
    setApplyAnimation(false);

    window.setTimeout(() => {
      setApplyAnimation(true);
    }, 0);
  }, [price]);

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);

  return (
    <div className={styles.wrapper}>
      <div className={applyAnimation ? styles.animated : undefined}>
        {formattedPrice}
      </div>
    </div>
  );
}
```

战略是:

- 使用状态变量,
  
  应用动画
  
  来控制是否
  
  样式.动画
  
  正在应用于
  
  <div>
  
  .
- 添加效应,并依赖
  
  价格
  
  道具
- 何时
  
  价格
  
  更改, 设置
  
  应用动画
  
  变假 单帧通过,然后翻回真实

这项战略 *mostly* 但偶尔UI中的数字更新速度太快:

除此以外,我们对这一办法有何看法?

我希望你同意,这是 相当多的精神上。 我们必须花更多的时间去了解这里到底发生了什么。

(可能不会) *feel* 更复杂的是,如果你对状态/效果比较舒服, 并且仍然有点神秘的钥匙。 但希望一旦我们用钥匙更舒服,

另一个问题是,我们偏离了既定的最佳做法。 那个 `useEffect` 钩子是用来处理的 *side effects*在实践中,这往往涉及同步一些 React 状态与某物 *outside of React*。例如:

- 通过网络获取一些数据以同步 React 状态与数据库中的某些数据。
- 添加窗口级事件听众以同步 React 状态与窗口的滚动位置。

在这种情况下,我们正在同步 `applyAnimation` 有状态变量 `plan` 状态变量。 只要我们同步 React 它本身通常是一种迹象,表明我们没有以最传统/最佳的方式做一些事情。

因此,对于这些问题,我认为 `key` 办法更好。

但表演怎么办? 你可能认为 `key` 方法必须慢些。 毕竟,我们正在摧毁和重新创造整个 DOM 节点,而不是更改 `className`肯定比创造全新的特性要快 DOM 节点!

有两件事:

1. 在这种情况下,这两种选择都很快,它们“立即”出现。 用户将无法察觉两种方法之间的性能差异. 所以这不重要
2. 我们可能做得比较少 DOM 但考虑一下我们在研究
  
  React
  
  边 那个
  
  价格分布
  
  组件生成
  
  3个
  
  每一次
  
  计划
  
  变化。 关键的方法可能更快

> 视频跳过 。

> 你可能不需要一个效果
>
> 新的 React 文档有 *must-read* 调用页面 [“You Might Not Need An Effect”](https://react.dev/learn/you-might-not-need-an-effect)它涵盖了我们在这一教训中学到的同样关键的方法,即: [“Resetting all state when a prop changes”](https://react.dev/learn/you-might-not-need-an-effect#resetting-all-state-when-a-prop-changes)还有其他很多重要的东西
>
> 这是一篇密集的文章,有无数的例子. 我建议花一个小时左右 深入地通过它。
