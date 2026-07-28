# 练习：套餐价格

一个价格选择器目前使用 `price` 作为动画 key：

```jsx
function PriceDisplay({ price }) {
  return (
    <p className={styles.wrapper}>
      <span
        key={price}
        className={styles.animated}
      >
        ${price}
      </span>
    </p>
  );
}
```

当用户在两个价格相同但身份不同的套餐之间切换时，这种做法会失效。所选套餐已经变化，但 key 没有变化。

## 要求

- 每当所选套餐身份变化时，重新启动价格动画。
- 让 `PriceDisplay` 保持独立，不依赖完整套餐对象。
- 使用 `fieldset` 与 `legend` 把套餐选项实现为受控单选组。
- 使用稳定的套餐 ID 生成单选框 ID、列表 key 与动画身份。
- 尊重用户的减少动态效果偏好。

## 解答

```jsx
// PlanSelection.js
import React from 'react';

import PriceDisplay from './PriceDisplay';
import styles from './PlanSelection.module.css';

function PlanSelection({ plans }) {
  const groupName = React.useId();
  const [
    selectedPlanId,
    setSelectedPlanId,
  ] = React.useState(plans[0]?.id ?? null);

  const selectedPlan =
    plans.find(
      (plan) => plan.id === selectedPlanId
    ) ??
    plans[0] ??
    null;

  if (selectedPlan === null) {
    return <p>No plans are available.</p>;
  }

  return (
    <section>
      <PriceDisplay
        animationKey={selectedPlan.id}
        price={selectedPlan.price}
      />

      <fieldset className={styles.fieldset}>
        <legend>Select a plan</legend>
        <div className={styles.optionGroup}>
          {plans.map((plan) => {
            const optionId =
              `${groupName}-${plan.id}`;

            return (
              <div
                key={plan.id}
                className={styles.option}
              >
                <input
                  id={optionId}
                  type="radio"
                  name={groupName}
                  value={plan.id}
                  checked={
                    plan.id === selectedPlan.id
                  }
                  onChange={() => {
                    setSelectedPlanId(plan.id);
                  }}
                />
                <label htmlFor={optionId}>
                  {plan.label}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}

export default PlanSelection;
```

```jsx
// PriceDisplay.js
import styles from './PriceDisplay.module.css';

const priceFormatter = new Intl.NumberFormat(
  'en-US',
  {
    style: 'currency',
    currency: 'USD',
  }
);

function PriceDisplay({
  animationKey,
  price,
}) {
  return (
    <p
      className={styles.wrapper}
      aria-live="polite"
    >
      <span
        key={animationKey}
        className={styles.animated}
      >
        {priceFormatter.format(price)}
      </span>
    </p>
  );
}

export default PriceDisplay;
```

```css
/* PriceDisplay.module.css */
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

`selectedPlanId` 是唯一的选择状态，`selectedPlan` 则由该 ID 与当前套餐列表计算得到。单独传入 `animationKey`，可以让低层显示组件使用身份信息，而不必了解套餐对象的结构。

key 被放在播放动画的 span 上，因此只有这个节点会被替换。把 `key={selectedPlan.id}` 放在 `PriceDisplay` 上也能重新启动动画，但它会重置组件的整棵子树，而不只是最小的必要节点。
