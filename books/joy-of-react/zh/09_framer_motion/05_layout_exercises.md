# 版式练习

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/03.01-layout-exercises

## 切换, 重用

早些时候,我们看到如何建立一个 `<Toggle />` 使用运动的组件 :

我们用这个例子解决的 `animate` 但是现在我们知道 *layout animations,* 可能还有更好的办法!

你的任务是更新下面的代码,以便使用布局动画.

**Acceptance Criteria:**

- 那个
  
  切换
  
  组件不应使用
  
  动画
  
  属性。 相反,球的位置应该用 CSS,应当使用布局动画进行动画.

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> 首先,我们做点小改变 CSS:
>
> ```css
> /* /Toggle.module.css */
> .wrapper {
>   display: flex;
>   width: 200px;
>   height: 50px;
>   border-radius: 1000px;
>   border: none;
>   padding: 6px;
>   border: 3px solid white;
>   background: transparent;
>   cursor: pointer;
>   box-sizing: content-box;
>   outline-offset: 6px;
> }
> ```
>
> 通过切换到 Flexbox,我们可以使用 `justify-content` 属性来翻转球的位置,并使用布局动画来激活变化:
>
> ```jsx
> import React from 'react';
> import { motion } from 'motion/react';
>
> import styles from './Toggle.module.css';
>
> function Toggle({ value, onChange, ...delegated }) {
>   return (
>     <button
>       type="button"
>       role="switch"
>       aria-checked={value}
>       className={styles.wrapper}
>       onClick={() => onChange(!value)}
>       style={{
>         justifyContent: value ? 'flex-end' : 'flex-start'
>       }}
>       {...delegated}
>     >
>       <motion.span
>         className={styles.ball}
>         layout={true}
>         transition={{
>           type: 'spring',
>           stiffness: 500,
>           damping: 40,
>         }}
>       />
>     </button>
>   );
> }
>
> export default Toggle;
> ```
