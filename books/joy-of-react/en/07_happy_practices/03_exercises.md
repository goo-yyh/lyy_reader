# Exercise: Pricing Plans

A pricing selector currently keys its animation by `price`:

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

This fails when a user switches between two distinct plans with the same price. The selected plan changed, but the key did not.

## Requirements

- Restart the price animation whenever the selected plan identity changes.
- Keep `PriceDisplay` independent of the complete plan object.
- Implement the plan choices as a controlled radio group with a `fieldset` and `legend`.
- Use stable plan IDs for radio IDs, list keys, and animation identity.
- Respect the user's reduced-motion preference.

## Solution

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

`selectedPlanId` is the only selection state. `selectedPlan` is calculated from that ID and the current plan list. Passing `animationKey` separately lets the low-level display use identity without learning the plan object's shape.

The key is attached to the animated span, so only that node is replaced. Putting `key={selectedPlan.id}` on `PriceDisplay` would also restart the animation, but it would reset the component's entire subtree instead of the smallest necessary node.
