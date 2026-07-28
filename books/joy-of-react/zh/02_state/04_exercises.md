# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/02.02-event-exercises

## 点击球

让我们建立一个简单的游戏!

在下面的操场里,一个球随意移动. 比赛的目标是点击球. 我们希望在成功点击球时显示警告 :

我们可以用 `window.alert()` 以显示消息。

**Acceptance Criteria:**

- 用户点击球时,应当显示中标信息.
- 您应该特别处理“ 点击” 事件, 因为事件是点击、 点击、 甚至在用户用键盘聚焦元素并点击“ Enter” 键时触发的 。
  
  - 如果不使用指针设备,可以使用键盘方法测试您的代码.

**NOTE: If you find the ball movement distracting, you can disable it.** 跳过去 *CSS* 选项卡并注释 CSS.

> 没看到球在动吗?
>
> 如果粉色球不是为你运动的,你很可能在操作系统的无障碍设置中勾选了“减少运动”的复选框。
>
> 幸运的是,这个动议实际上并不需要你来解决这个运动. 自由离开运动障碍!
>
> 我们再多学习运动无障碍 [towards the end of the course](https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/05-accessibility).

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> function ClickBallGame() {
>   function handleClick() {
>     window.alert('You win!');
>   }
>
>   return (
>     <div className="wrapper">
>       <button
>         className="ball"
>         onClick={handleClick}
>       >
>         <VisuallyHidden>
>           Ball
>         </VisuallyHidden>
>       </button>
>     </div>
>   );
> }
>
> export default ClickBallGame;
> ```
