# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/03.01-delegating-props-exercises

## 滑动器组件

在下面的沙盒里,你会看到,我们已经建造了一个 `Slider` 组件。

内部,这一构成部分使 `<input type="range">`,内置 DOM 用于创建范围和滑动器的节点。 这样我们才能想到 `Slider` 作为“超充值”范围的输入。

不幸的是,我们只暴露了 我们想要设定的属性的一部分 DOM 节点通过道具。 **Your mission is to forward all props onto the input**,这样我们可以治疗 `<Slider>` 作为超充电范围输入.

**Acceptance Criteria:**

- 那个
  
  滑块
  
  组件应使用道具授权技术将所有未指明的道具转发给
  
  <input type="range">
  
  它会使。

**Solution:**

> 视频跳过 。

**Note:** 除了分享我的解决方案,我 *also* 在上面的视频中略微挖掘此滑动器组件的实现情况 。 如果你不熟悉的话 `<input type="range">`我建议检查出来!

您可以更多地了解范围输入 [on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range).

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
>
> import styles from './Slider.module.css';
>
> function Slider({ label, ...delegated }) {
>   const id = React.useId();
>
>   return (
>     <div className={styles.wrapper}>
>       <label htmlFor={id} className={styles.label}>
>         {label}
>       </label>
>       <input
>         {...delegated}
>         type="range"
>         id={id}
>         className={styles.slider}
>       />
>     </div>
>   );
> }
>
> export default Slider;
> ```
