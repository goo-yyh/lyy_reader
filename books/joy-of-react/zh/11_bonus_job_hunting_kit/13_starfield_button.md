# 星野按钮

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.05-starfield-hold-button

网络设计师和开发者可以从电子游戏中学习很多关于UX的好东西.

[Starfield](https://bethesda.net/en/game/starfield)由贝塞斯达游戏工作室出版,是一款动作角色扮演游戏. 你扮演一个探险太空探险中的矿工

这场比赛的按钮引起了我的注意. 其中许多都是通过按压和 *holding* 一个特定的钥匙。

例如,要降落在一个星球上,就需要按下并握住X键. 如果你迅速敲击它, 它不工作:

同样,为了迎接飞船,你需要按住并控制E.

在这个挑战中,我们要建立一个类似的按钮. 用户需要按下并持有特定键以触发按钮.

以下是一个快速演示,显示我们正在建造什么,使用 MacOS 访问键盘(这样你就能知道我持有钥匙的时间:

## 困难

这有点困难 什么都没有 *too* 这里很狂野,但很难 确切地确定这应该如何运作。

## 规则

- 不允许额外的第三方包件.
  
  - 联合国
    
    clsx 语录
    
    已包含公用软件包,以方便应用多种软件包 CSS 分类为元素。
- 随便你挑什么

## 游戏场

```html
/*
Acceptance Criteria:

• Pressing and holding the specified keyboard key for 1 second should “activate” the button, firing a callback that is specified by the parent.
• The button shouldn't have to be focused for this to work.
• Clicking/tapping the button should also activate the button. This is important, since not everyone will be able to press and hold the key (eg. touchscreen users).
• If the user releases the keyboard key before the full second has elapsed, the activation should be cancelled, and nothing should happen.
• The progress should be represented visually, by setting the `--progress` CSS variable on the `<button>`. This value should range from 0 (default) to 1 (fully activated).
• When the button is fully activated, you can add the `"confirmed"` CSS class to apply the “flash” animation, shown in the video above.
*/

import React from 'react';
import clsx from 'clsx';

import styles from './StarfieldButton.module.css';

function StarfieldButton({ letter }) {
  return (
    <button
      // Add the "styles.confirmed" class to
      // apply the confirmation flash animation:
      className={styles.wrapper}
      // This value controls the visual progress
      // animation. Ranges from 0 to 1:
      style={{ '--progress': 0.3 }}
    >
      <span className={styles.letter}>{letter}</span>
      <span className={styles.underline} />
    </button>
  );
}

export default StarfieldButton;
```

> 提示
>
> 按钮应在用户按下相关密钥( 如 X) 时启动, 无论当前哪个元素被聚焦 。
>
> 为了确定这是真的,我们想听 `keydown` 窗口对象上的事件。 我们可以将事件听众绑在效应里

> 提示
>
> 视觉进步栏由 `--progress` CSS 变量。 如果我们非常经常地——每秒60次——更新这一财产,它似乎就会满满。
>
> 也许可以经常更新财产 [window.setInterval](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/13-intervals-and-timeouts)?

> 提示
>
> 当我们按下并持有键盘键时,它会添加许多相关字母的副本. 如果我们握着X键几秒钟,我们就会结束打"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.
>
> 这在我们的执行工作中可能造成各种问题。 我们可以解决它 通过一个新的状态变量,比如 `isHoldingKeyDown`,则设定为真实的 *first* `keydown` 活动。 我们可以忽略后来的按键事件, 而这个值是 `true`我们可以按键重置它。

## 我的尝试

> 视频跳过 。

> 尝试代码
>

>
> 拍完这段视频后,我意识到有第三段有点傻 `useEffect` 开火的钩子 `onClick` 函数。 我在下面重修了二号 `useEffect`.
>
> 我也更名为 `onClick` 向 `handleActivation`,我认为这能更好地沟通如何使用此功能。
>
> ```jsx
> import React from 'react';
> import clsx from 'clsx';
>
> import styles from './StarfieldButton.module.css';
>
> function StarfieldButton({ letter, handleActivation }) {
>   const [progress, setProgress] = React.useState(0);
>   const [isHoldingKeyDown, setIsHoldingKeyDown] = React.useState(false);
>
>   const holdStartTime = React.useRef();
>
>   React.useEffect(() => {
>     if (isHoldingKeyDown) {
>       return;
>     }
>
>     function handleKeyDown(event) {
>       if (event.key === letter) {
>         holdStartTime.current = Date.now();
>         setIsHoldingKeyDown(true);
>       }
>     }
>
>     window.addEventListener('keydown', handleKeyDown);
>
>     return () => {
>       window.removeEventListener('keydown', handleKeyDown);
>     };
>   }, [letter, isHoldingKeyDown, handleActivation]);
>
>   React.useEffect(() => {
>     if (!isHoldingKeyDown) {
>       return;
>     }
>
>     const intervalId = window.setInterval(() => {
>       const timeElapsed = Date.now() - holdStartTime.current;
>       const progress = timeElapsed / 1000;
>       setProgress(progress);
>
>       if (progress >= 1) {
>         handleActivation();
>         window.clearInterval(intervalId);
>       }
>     }, 16);
>
>     function handleKeyUp(keyUpEvent) {
>       if (keyUpEvent.key !== letter) {
>         return;
>       }
>
>       window.clearInterval(intervalId);
>       setIsHoldingKeyDown(false);
>       setProgress(0);
>     }
>
>     window.addEventListener('keyup', handleKeyUp);
>
>     return () => {
>       window.removeEventListener('keyup', handleKeyUp);
>     };
>   }, [letter, isHoldingKeyDown, handleActivation]);
>
>   return (
>     <>
>       <button
>         className={clsx(
>           styles.wrapper,
>           progress >= 1 && styles.confirmed
>         )}
>         style={{ '--progress': progress }}
>         onClick={handleActivation}
>       >
>         <span className={styles.letter}>{letter}</span>
>         <span className={styles.underline} />
>       </button>
>     </>
>   );
> }
>
> export default StarfieldButton;
> ```

我在影片的结尾提到,如果你愿意,你可以继续改进这个解决方案. 以下是一些“艰巨目标”建议:

- 执行
  
  持有期限
  
  Prop I提到过,这样不同的按钮可以按在不同的时间.
- 增加声音效果! 你可以用我的东西
  
  声音
  
  NPM 用于此的软件包。 您可以在
  
  freesound.org.
  
  .
  
  - 要为这些挑战安装额外的依赖性,你需要切换到 CodeSandbox。我分享了更多信息
    
    在母课程中
    
    .
- 也许应该把“压抑”逻辑与这个特别的UI区分开来。 也许尝试创建自定义的钩子来封装这种行为?
