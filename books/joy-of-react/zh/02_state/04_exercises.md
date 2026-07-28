# 练习

## 点击小球

下面构建一个简单游戏。

界面中有一个随机移动的小球。目标是点击它，并在成功后通过 `window.alert()` 显示获胜消息。

**验收条件：**

- 用户点击小球时，应显示获胜消息。
- 应专门处理 `click` 事件。这个事件既会由鼠标点击和触控轻点触发，也会在键盘聚焦元素后按 Enter 时触发。

  - 不使用指针设备时，可以通过键盘完成测试。

**如果移动效果让你分心，可以关闭它。** 在 CSS 区域注释掉第一段样式即可。

> 小球没有移动？
>
> 如果粉色小球保持静止，操作系统的无障碍设置很可能启用了“减少动态效果”。
>
> 移动并不是完成练习的必要条件，可以保持关闭。后面的[动态效果无障碍章节](../09_framer_motion/10_motion_accessibility.md)会深入讨论这一主题。

**解答：**

> 解答代码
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
