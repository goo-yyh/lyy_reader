# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/03.01-deriving-exercises

## 编写图文

在Twitter的旧版本中,一个数字显示您在留言中有多少字符需要使用:

![Screenshot of the old Twitter UI, showing 130 characters left after the user has written 10 characters](../../images/07_happy_practices_06_01_screenshot_of_the_old_twitter_ui_showing_130_characters_left_after_the_user_has.png)

在下面的游乐场里,我们重新创建了这个UI,但是我们的执行并不像它那样好. 你的工作是重构这个代码 改进它

**Acceptance Criteria:**

- 剩余字符数应来自
  
  消息
  
  状态,不存储在状态变量中。
- 不应使用效果。
  
  - 奖金问题:
    
    你能想出任何原因,为什么某种效果不是解决问题的正确工具?

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
>
> import VisuallyHidden from './VisuallyHidden';
> import styles from './ComposeTweet.module.css';
>
> function ComposeTweet({ maxChars, handleSubmit }) {
>   const [message, setMessage] = React.useState('');
>   const id = React.useId();
>
>   const charsRemaining = maxChars - message.length;
>
>   return (
>     <form
>       className={styles.wrapper}
>       onSubmit={(event) => {
>         event.preventDefault();
>         handleSubmit(message);
>         setMessage('');
>       }}
>     >
>       <div className={styles.header}>
>         <label htmlFor={id}>Compose Tweet:</label>
>         <span
>           className={styles.count}
>           style={{ color: getCharacterColor(charsRemaining) }}
>         >
>           <VisuallyHidden>Characters remaining: </VisuallyHidden>
>           {charsRemaining}
>         </span>
>       </div>
>
>       <textarea
>         id={id}
>         className={styles.textarea}
>         placeholder="What's happening?"
>         required={true}
>         value={message}
>         onChange={(event) => {
>           setMessage(event.target.value);
>         }}
>       />
>
>       <div className={styles.footer}>
>         <button
>           className={styles.tweetBtn}
>           onClick={(ev) => {
>             ev.preventDefault();
>             setMessage('');
>           }}
>         >
>           Clear
>         </button>
>         <button className={styles.tweetBtn}>Tweet</button>
>       </div>
>     </form>
>   );
> }
>
> function getCharacterColor(charsRemaining) {
>   if (charsRemaining < 0) {
>     return 'hsl(0deg 100% 50%)';
>   } else if (charsRemaining < 15) {
>     return 'hsl(30deg 80% 40%)';
>   } else {
>     return 'black';
>   }
> }
>
> export default ComposeTweet;
> ```
>
> 那个 `useEffect` 钩子在这里不是正确的解决方案,原因有两个:
>
> 1. 这使得代码比必须的复杂.
> 2. 它触发一个
>
>   双向渲染
>
>   。每当
>
>   消息
>
>   状态变量变化, React 重新交出整个组件,
>
>   接下来
>
>   它的效应,
>
>   接下来
>
>   它又重新交出来 我们做的2x工作比必须做的还要多.
