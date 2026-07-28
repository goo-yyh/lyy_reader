# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/01.01-key-exercises

## 烧伤

我们在上一课中提出的解决办法有一个潜在问题:如果多个计划共享 *same price*价格不会动静:

将沙盒更新到下面,以便当用户改变计划时价格动画,即使这些计划的价格相同。

**Acceptance Criteria:**

- 显示的价格应激活
  
  只要用户改变计划,
  
  即使价格不变。

**Solution:**

> 视频跳过 。

> 解决方案代码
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

> 通过整个“计划”?
>
> 我们 `PriceDisplay` 组件正在使用 3 属性中的 2 。 `plan` 对象(均为) `id` 和 `price`). 你可能会想,也许它有点简单 通过整个 `plan` 通过?
>
> ```jsx
> // Instead of this…
> <PriceDisplay id={plan.id} price={plan.price} />
>
> // …why not do this?
> <PriceDisplay plan={plan} />
> ```
>
> 在最后一个模块中,我们了解到 [“Spectrum of Components” 👀](https://courses.joshwcomeau.com/joy-of-react/04-component-design/01-spectrum-of-components)我分享了我的思维模式,即每个组件如何在通用、可重复使用的LEGO砖块和高级商业逻辑模板类似组件之间的频谱上完美地搭配。
>
> 那个 `PriceDisplay` 构件对我来说就像一个相当低级的构件;我可能用它来展示一个格式精美的动画价格。
>
> 如果我们通过整个 `plan` 物体进入,我们 *saddling* 联合国 `PriceDisplay` 组件。 它现在必须确切知道这个物体的结构, 它有一个 `id` 字段和 a `price` 字段。
>
> 我更喜欢在这样的情况下通过个人道具,使低级组件与任何特定的高级使用案例保持断开.
