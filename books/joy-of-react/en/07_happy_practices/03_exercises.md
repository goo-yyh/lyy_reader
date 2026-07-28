# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/01.01-key-exercises

## Pricing Woes

The solution we came up with in the previous lesson has one potential issue: if multiple plans share the *same price*, the price won't animate:

Update the sandbox below so that the price animates when the user changes plans, even if those plans have the same price.

**Acceptance Criteria:**

- The displayed price should animate
  
  whenever the user changes the plan,
  
  even if the price doesn't change.

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> // PlanSelection.js
> import React from 'react';
>
> import PriceDisplay from './PriceDisplay';
> import styles from './PlanSelection.module.css';
>
> function PlanSelection({ plans }) {
>   const id = React.useId();
>
>   const [plan, setPlan] = React.useState(plans[0]);
>
>   return (
>     <>
>       <PriceDisplay id={plan.id} price={plan.price} />
>
>       <fieldset className={styles.fieldset}>
>         <legend>Select plan:</legend>
>         <div className={styles.optionGroup}>
>           {plans.map((plan) => {
>             const uniquePlanId = `${id}-${plan.id}`;
>
>             return (
>               <div className={styles.option} key={plan.id}>
>                 <input
>                   type="radio"
>                   name={id}
>                   id={uniquePlanId}
>                   value={plan.value}
>                   onChange={() => setPlan(plan)}
>                 />
>                 <label htmlFor={uniquePlanId}>
>                   {plan.label}
>                 </label>
>               </div>
>             );
>           })}
>         </div>
>       </fieldset>
>     </>
>   );
> }
>
> export default PlanSelection;
> ```
>
> ```jsx
> // PriceDisplay.js
> import React from 'react';
> import styles from './PriceDisplay.module.css';
>
> function PriceDisplay({ id, price }) {
>   const formattedPrice = new Intl.NumberFormat('en-US', {
>     style: 'currency',
>     currency: 'USD',
>   }).format(price);
>
>   return (
>     <div className={styles.wrapper}>
>       <div key={id} className={styles.animated}>
>         {formattedPrice}
>       </div>
>     </div>
>   );
> }
>
> export default PriceDisplay;
> ```

> Passing the entire “plan”?
>
> Our `PriceDisplay` component is using 2 of the 3 properties on the `plan` object (both `id` and `price`). You might be wondering, might it be a bit simpler to pass the entire `plan` through?
>
> ```jsx
> // Instead of this…
> <PriceDisplay id={plan.id} price={plan.price} />
>
> // …why not do this?
> <PriceDisplay plan={plan} />
> ```
>
> In the last module, we learned about the [“Spectrum of Components” 👀](https://courses.joshwcomeau.com/joy-of-react/04-component-design/01-spectrum-of-components). I shared my mental model about how each component should fit neatly on the spectrum between generic, reusable LEGO bricks and high-level business-logic template-like components.
>
> The `PriceDisplay` component feels to me like a pretty low-level component; I might use it anywhere I want to display a nicely-formatted animated price.
>
> If we pass the entire `plan` object in, we're *saddling* the `PriceDisplay` component. It now has to know exactly how this object is structured, that it has an `id` field and a `price` field.
>
> I prefer to pass individual props in situations like this, to keep the low-level component disconnected from any particular higher-level use case.
