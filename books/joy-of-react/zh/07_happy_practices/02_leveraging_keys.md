# 用 key 表达元素身份

key 最常用于标识列表项，但它更深层的作用是帮助 React 区分不同的渲染位置。改变 key 相当于告诉 React：旧子树与新子树代表两个不同身份。

## 重新启动 CSS 动画

假设价格每次变化时都需要播放动画：

```jsx
const priceFormatter = new Intl.NumberFormat(
  'en-US',
  {
    style: 'currency',
    currency: 'USD',
  }
);

function PriceDisplay({ price }) {
  const formattedPrice =
    priceFormatter.format(price);

  return (
    <p
      className={styles.wrapper}
      aria-live="polite"
    >
      <span
        key={price}
        className={styles.animated}
      >
        {formattedPrice}
      </span>
    </p>
  );
}
```

```css
@keyframes price-enter {
  from {
    opacity: 0;
    transform: translateY(0.25rem);
  }
}

.animated {
  animation: price-enter 300ms ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .animated {
    animation: none;
  }
}
```

首次渲染时，React 会创建这个 span，动画随即开始。`price` 变化后，它的 key 也会变化。React 会移除旧 span 并创建新 span，因此 CSS 动画会再次启动。

`aria-live` 区域会播报变化后的价格，而不会把动画本身变成有意义的信息。减少动态效果媒体查询则会为提出该偏好的用户移除运动。

## React 如何匹配渲染结果

在协调过程中，React 会考虑元素的父级位置、类型与 key。如果这些信息与上一次渲染一致，React 就能保留组件状态，并复用兼容的 DOM。如果某个位置上的类型或 key 改变，React 会重置该子树，并按需创建新 DOM。

这正是列表需要稳定 key 的原因：

```jsx
function ContactList({ contacts }) {
  return (
    <ul>
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
        />
      ))}
    </ul>
  );
}
```

即使数组重新排序，key 仍能把每张渲染卡片与联系人的稳定身份关联起来。只有当项目身份与顺序确实永远不会变化时，数组索引才是安全选择。

key 只在其父级内部有效，并不是应用全局 ID。React 还会自行消费 `key`，组件不会把它当作普通属性接收。如果子组件也需要同一个标识符，应另外传入属性。

## 有意重置子树

key 变化所重置的不只是动画，还会丢弃组件状态，并重新创建相关 DOM：

```jsx
function RecipientEditor({ recipient }) {
  return (
    <MessageForm
      key={recipient.id}
      recipient={recipient}
    />
  );
}
```

切换收件人后，`MessageForm` 的所有有状态后代都会被清空。这可以避免写给一个人的草稿出现在另一个人的表单中。

应谨慎使用这种能力。重新挂载还会重置子树中的选择区域、焦点、媒体播放位置、非受控输入值与订阅。如果只需改变一个值，直接更新该值通常更精确。

绝不要在渲染期间使用 `Math.random()`、`Date.now()` 或新生成的 UUID 作为 key。每次渲染都产生新 key 会导致持续重新挂载、丢失用户状态，并让 React 无法保留既有工作。key 应来自稳定的领域身份。

## key 与 Effect 的选择

也可以借助状态与 Effect 切换动画类，但这样会创建一份只为镜像属性变化而存在的同步状态。key 能直接表达身份变化，也不需要额外渲染。

当 React 必须与外部动画系统同步时，例如 Web Animations API 或第三方时间轴，Effect 仍然合适。区别并不是“key 好、Effect 坏”，而在于需求究竟是声明式身份重置，还是外部命令式同步。

官方的[保留与重置状态](https://react.dev/learn/preserving-and-resetting-state)和[避免不必要 Effect](https://react.dev/learn/you-might-not-need-an-effect#resetting-all-state-when-a-prop-changes)指南也介绍了同一套身份模型。

只有新选择的价格不同时，使用 `price` 作为 key 才会生效。下一项练习将处理价格相同但身份不同的套餐。
