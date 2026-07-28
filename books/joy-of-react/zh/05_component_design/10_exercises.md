# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/04.01-forwardref-exercises

## (备选课程)

> 可选练习
>
> 如上一节所述, `forwardRef` 不再需要在 React 19岁以后 React 19个 `ref` 和任何其他道具一样
>
> 若您知道您将独自工作, React 19+,随意跳过这些练习. 也就是说,很多公司仍在使用旧版本的 React。如果您的工作场所尚未更新到 React 19+,
>
> **The playgrounds in this lesson use React 18.**

## 超充电按钮

好吧,让我们得到一些练习 转发裁判一起!

在下面的沙箱里,我们有一个 `<Button>` 组件,我们希望将其设置为“超充电”按钮。 这意味着,我们应当能够捕捉到一个参考文献,并且把所有道具都转发给它。

**Acceptance Criteria:**

- 当徘徊或聚焦于 DOM,它应该登录“Captured ref: HTMLElement”在控制台。
- 不应该有控制台警告。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
>
> import styles from './Button.module.css';
>
> function Button({ children, ...delegated }, ref) {
>   return (
>     <button
>       ref={ref}
>       {...delegated}
>       className={styles.btn}
>     >
>       {children}
>     </button>
>   );
> }
>
> export default React.forwardRef(Button);
> ```
