# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/02.01-basics-exercises

## 切换组件

让我们移出一个可爱的上下 `<Toggle>` 要使用 Motion 组件 !

下面,你会找到一个完全功能 `Toggle` 组件,但它使用 CSS 过渡。 你的任务是把它转换成使用Motion.

**Acceptance Criteria:**

- 动画应该使用 Motion 而不是一个 CSS 过渡。
- 动画不应该发生在挂载上。 它只应在值变化时动起来.
- 应采用春季过渡。 在具体的过渡环境方面,对工匠来说,
  
  刚性
  
  和
  
  关闭
  
  直到你满意结果为止!
  
  - 你可以用来
    
    此手动参数选择器
    
    以快速测试许多不同的硬度/加压组合。

> 我该怎么再来一次?
>
> 如果你不记得确切的参数和事物, 你可以参考游乐场 [previous lesson 👀](https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/02-framer-motion-basics)。您也可以查看运动文件; [Animation Overview](https://motion.dev/docs/react-animation) 和 [Transitions](https://motion.dev/docs/react-transitions) 特别是网页应该有用。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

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
>       {...delegated}
>     >
>       <motion.span
>         className={styles.ball}
>         initial={false}
>         transition={{
>           type: 'spring',
>           stiffness: 500,
>           damping: 40,
>         }}
>         animate={{
>           x: value ? '100%' : '0%',
>         }}
>       />
>     </button>
>   );
> }
>
> export default Toggle;
> ```
