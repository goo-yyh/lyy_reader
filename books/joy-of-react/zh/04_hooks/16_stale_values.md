# 定点值

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.08-stale-values

90年代末开始使用计算机时,使用了两个不同的媒体播放器.

在直播方面,我得到了RealPlayer:

![Screenshot of RealPlayer, a Windows 95 themed media player](../../images/04_hooks_16_01_screenshot_of_realplayer_a_windows_95_themed_media_player.png)

RealPlayer是好的,但它并没有真正的人格。 对我十几岁的自己来说,有一个 *much* 可用较冷的选项 : *Winamp*.

![Screenshot of Winamp, a cool retro-looking media player](../../images/04_hooks_16_02_screenshot_of_winamp_a_cool_retro_looking_media_player.png)

从早期到现在 *countless* 媒体玩家,但有一些 他们都有一个共同点。 我用过的每个媒体播放器都执行过 *the exact same keyboard shortcut:*

**The spacebar key will play (or pause) the currently-selected song.**

[Earlier in this module](https://courses.joshwcomeau.com/joy-of-react/03-hooks/04.01-ref-exercises#media-player),我们建造了一个简单的媒体播放器, 我认为我们应该更新它,包括空间栏快捷键!

如果你愿意,我鼓励你花 几分钟尝试这个问题, **but I'll warn you now:** 这很棘手

> 重点和框架
>
> 这个课程平台中的游乐场使用iframes作为"Result"面板. 这给像事件听众这样的人带来了一点挑战!
>
> 为了测试你的解决方案,你需要在iframe内点击,以便空间栏事件在正确的上下文中触发. 您可以在 Iframe 内任意点击 。

> 提示
>
> 你会想注册一个 `keydown` 事件听众。 如果他们按了空间栏, `event.code` 将等于字符串“空间”。

```html
import React from 'react';
import { Play, Pause } from 'react-feather';

import VisuallyHidden from './VisuallyHidden';

function MediaPlayer({ src }) {
  const [isPlaying, setIsPlaying] = React.useState(false);

  const audioRef = React.useRef();

  return (
    <div className="wrapper">
      <div className="media-player">
        <img alt="" src="https://sandpack-bundler.vercel.app/img/take-it-easy.png" />
        <div className="summary">
          <h2>Take It Easy</h2>
          <p>Bvrnout ft. Mia Vaile</p>
        </div>
        <button
          onClick={() => {
            if (isPlaying) {
              audioRef.current.pause();
            } else {
              audioRef.current.play();
            }

            setIsPlaying(!isPlaying);
          }}
        >
          {isPlaying ? <Pause /> : <Play />}
          <VisuallyHidden>Toggle playing</VisuallyHidden>
        </button>

        <audio
          ref={audioRef}
          src={src}
          onEnded={() => {
            setIsPlaying(false);
          }}
        />
      </div>
    </div>
  );
}

export default MediaPlayer;
```

师便打.

视频摘要

首先,我实施了我们最近看到的标准结构:

```jsx
React.useEffect(() => {
  function handleKeyDown(event) {
    if (event.code === 'Space') {
      // TODO: Play or pause
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}, []);
```

我们开始订阅,听 `keydown` 检查是否按下了空间栏键 我们的清理功能不订阅此事件 。 因为我们指定了一个空的依赖阵列,这个事件听器运行了整个组件寿命.

我们该如何演奏或暂停这首歌? 嗯,我们有这块代码 从早些时候:

```jsx
<button
  onClick={() => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  }}
>
```

事情使这个有点棘手 是我们实际上有 *two* 我们需要管理的状态 :

- 那个 React 状态,在
  
  正在播放中
  
  变量。
- 内部 DOM 音频状态,用于控制歌曲是否在实际播放.

一种办法是创建一个管理两种功能的功能:

```js
function togglePlaying() {
  if (isPlaying) {
    audioRef.current.pause();
  } else {
    audioRef.current.play();
  }

  setIsPlaying(!isPlaying);
}
```

然后,当用户点击按钮时,我们都会调用这个功能。 `handleKeydown` 方法。

然而,这种办法有两个问题:

- 我们要加上这个
  
  切换播放
  
  函数以达到我们的效果的依赖阵列,这可能会带来性能问题。 等我们查完再说
  
  使用邮件
  
  和
  
  使用回调
  
  .
- 忘记这个功能太容易了!

为了扩展第二点 我很容易想象另一个开发商 或者我自己没有意识到 *two* 相关的状态。

如果我们不是 *super* 在两种状态变量有差异的情景下,我们就能结束。 也许 `isPlaying` 被设定为真实, 但音频不是播放! 这些问题非常难调试,我想尽可能降低调试的可能性.

**So, here's my solution:** 我们要加一个 *second* `useEffect` 钩子. 这个钩子有1个任务: 确保音频 DOM 节点的内部状态与 `isPlaying` 状态变量 :

```js
React.useEffect(() => {
  if (isPlaying) {
    audioRef.current.play();
  } else {
    audioRef.current.pause();
  }
}, [isPlaying])
```

然后,我们可以更新按钮,只切换状态变量:

```jsx
<button
  onClick={() => {
    // This work is no longer necessary:
    //
    //   if (isPlaying) {
    //     audioRef.current.pause();
    //   } else {
    //     audioRef.current.play();
    //   }

    setIsPlaying(!isPlaying);
  }}
>
```

我们可以更新 `isPlaying` 我们的状态 `keydown` 调用还:

```jsx
React.useEffect(() => {
  function handleKeyDown(event) {
    if (event.code === 'Space') {
      setIsPlaying(!isPlaying);
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}, []);
```

现在,当我们这样做, 我们得到一个提示:

React 钩子 React使用效果有一个缺失的依赖性:"玩".

我们的代码问题在于 我们的效应只在第一次变形后才会生效 意思是,我们只能看到第一张照片 `isPlaying` 永久设定为 `false`.

每次用户点击空间栏键,我们就叫 `setIsPlaying(!false)`。这意味着键盘快捷键可以 *start* 这首歌,但不能 *stop* 这个

(在视频中,有图表帮助说明这一点;我把它们放在这个摘要下面. )

这个问题有两个潜在的解决办法。

1. 添加依赖性
2. 使用回调逃生舱门

第一种选择,加上依赖性, 是我们看到的东西在 [“Effect Lint Rules” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.03-effect-lint-rules)。我们添加 `isPlaying` 状态到依赖数组 :

```jsx
React.useEffect(() => {
  function handleKeyDown(event) {
    if (event.code === 'Space') {
      setIsPlaying(!isPlaying);
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}, [isPlaying]);
```

在这个解决方案中,我们称我们为清理功能,并随时重新运行效果. `isPlaying` 变化。 意思是,我们一直在"重新"我们 `keydown` 调用,这样它就能够随时访问最新的快照。

在这种特殊的情况下,这根本不是问题;它非常迅速地添加/删除事件听众.

但如果订阅/未订阅过程缓慢呢? 是否有办法获得最新价值 `isPlaying` *without* 添加到依赖数组中吗 ?

这是: **Using the callback escape hatch**

是这样的:

```jsx
React.useEffect(() => {
  function handleKeyDown(event) {
    if (event.code === 'Space') {
      setIsPlaying(currentIsPlaying => {
        return !currentIsPlaying;
      });
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}, []);
```

当我们把一个功能传递给我们的状态完善功能时, React 任何我们回来的东西 都会变成新的国家

例如,这两种说法具有同样的效果:

```jsx
setIsPlaying(5);
setIsPlaying(() => { return 5 });
```

何时 React 为我们引用此函数,它提供了状态的当前值作为参数. 这是 *freshest* 值,直接从组件实例中提取。

有了这个工作,我们可以保持一个单一的事件处理器 运行整个组件生命周期。

**Which approach is best?** 在多数情况下,他们的工作同样良好。 这种方法有假想的性能好处,但在大多数情况下可以忽略不计.

这两种方法都值得自在 一旦你了解他们,你可以选择你最喜欢的。

我建议使用 `currentX` 作为调用函数中参数的名称。 所以如果状态变量是 `count`我会让参数 `currentCount`。我偶尔也会使用 `currentValue`目标就是要明确我们 *not* 从快照中引用潜在存在变量.

> 视频跳过 。

以下是影片中的图表:

**Missing dependency:**

![](../../images/04_hooks_16_03_effect_stale_bugged.svg)

**Adding `isPlaying` as a dependency:**

![](../../images/04_hooks_16_04_effect_stale_with_dependency.svg)

**Solving using a callback function:**

![](../../images/04_hooks_16_05_effect_stale_with_callback.svg)

> 解决方案代码
>

>
> 我们在录像里看到了两个潜在的解决方案。
>
> **Solution 1: Adding the dependency**
>
> ```jsx
> import React from 'react';
> import { Play, Pause } from 'react-feather';
>
> import VisuallyHidden from './VisuallyHidden';
>
> function MediaPlayer({ src }) {
>   const [isPlaying, setIsPlaying] = React.useState(false);
>
>   const audioRef = React.useRef();
>
>   React.useEffect(() => {
>     function handleKeyDown(event) {
>       if (event.code === 'Space') {
>         setIsPlaying(!isPlaying);
>       }
>     }
>
>     window.addEventListener('keydown', handleKeyDown);
>
>     return () => {
>       window.removeEventListener('keydown', handleKeyDown);
>     };
>   }, [isPlaying]);
>
>   React.useEffect(() => {
>     if (isPlaying) {
>       audioRef.current.play();
>     } else {
>       audioRef.current.pause();
>     }
>   }, [isPlaying]);
>
>   return (
>     <div className="wrapper">
>       <div className="media-player">
>         <img alt="" src="https://sandpack-bundler.vercel.app/img/take-it-easy.png" />
>         <div className="summary">
>           <h2>Take It Easy</h2>
>           <p>Bvrnout ft. Mia Vaile</p>
>         </div>
>         <button
>           onClick={() => {
>             setIsPlaying(!isPlaying);
>           }}
>         >
>           {isPlaying ? <Pause /> : <Play />}
>           <VisuallyHidden>Toggle playing</VisuallyHidden>
>         </button>
>
>         <audio
>           ref={audioRef}
>           src={src}
>           onEnded={() => {
>             setIsPlaying(false);
>           }}
>         />
>       </div>
>     </div>
>   );
> }
>
> export default MediaPlayer;
> ```
>
> **Solution 2: Callback form**
>
> ```jsx
> import React from 'react';
> import { Play, Pause } from 'react-feather';
>
> import VisuallyHidden from './VisuallyHidden';
>
> function MediaPlayer({ src }) {
>   const [isPlaying, setIsPlaying] = React.useState(false);
>
>   const audioRef = React.useRef();
>
>   React.useEffect(() => {
>     function handleKeyDown(event) {
>       if (event.code === 'Space') {
>         setIsPlaying((currentIsPlaying) => {
>           return !currentIsPlaying;
>         });
>       }
>     }
>
>     window.addEventListener('keydown', handleKeyDown);
>
>     return () => {
>       window.removeEventListener('keydown', handleKeyDown);
>     };
>   }, []);
>
>   React.useEffect(() => {
>     if (isPlaying) {
>       audioRef.current.play();
>     } else {
>       audioRef.current.pause();
>     }
>   }, [isPlaying]);
>
>   return (
>     <div className="wrapper">
>       <div className="media-player">
>         <img alt="" src="https://sandpack-bundler.vercel.app/img/take-it-easy.png" />
>         <div className="summary">
>           <h2>Take It Easy</h2>
>           <p>Bvrnout ft. Mia Vaile</p>
>         </div>
>         <button
>           onClick={() => {
>             setIsPlaying(!isPlaying);
>           }}
>         >
>           {isPlaying ? <Pause /> : <Play />}
>           <VisuallyHidden>Toggle playing</VisuallyHidden>
>         </button>
>
>         <audio
>           ref={audioRef}
>           src={src}
>           onEnded={() => {
>             setIsPlaying(false);
>           }}
>         />
>       </div>
>     </div>
>   );
> }
>
> export default MediaPlayer;
> ```

> 事件浮现
>
> 在我们上面的操作中,有一个小但有用户经验的peskybug.
>
> 这与 `useEffect` 或者我们在这个模块里讨论过的一切, 但我想分享一个快速视频 关于这个主题, 以防你绊倒了这个问题。
>
> 视频摘要
>
> 执行中有一个UXbug:如果我们聚焦按钮,然后按下空间栏键,歌曲开始然后立即停止,只产生一秒音频的一小部分.
>
> 之所以发生这种情况,是因为现代浏览器中包含一个无障碍功能: 聚焦一个按钮并按下 Space 键或 Enter 键将模拟点击该按钮, 发射任何附加的 `onClick` 处理者。
>
> 这是一个问题,因为这意味着 *both* 按钮 `onClick` 和全球 `keydown` 调用函数正在启动 。 我们最终会翻转 `isPlaying` 以轻速回转
>
> 为了解决这个问题,我们可以在按钮中添加以下代码:
>
> ```jsx
> <button
>   onKeyDown={(event) => {
>     if (event.code === 'Space') {
>       event.stopPropagation();
>     }
>   }}
>   onClick={() => {
>     setIsPlaying(!isPlaying);
>   }}
> >
> ```
>
> 为了了解这是怎么回事 我们需要谈谈 *event bubbling.*
>
> 当我们触发一个事件 DOM 节点,那个事件"泡泡"在树上。 一个按键事件在按钮上被触发,但也在它的父母,以及它的外祖父母身上被触发,这是曾祖父母......
>
> 这就是允许我们注册全球事件听众的原因! 那个 `window` 对象是 DOM因此,所有的事件 最终会泡它。
>
> 通常,当我们聚焦按钮并按下"空间", 事件触发了按钮, 但是它 *also* 触发 `window` 对象,以及介于中间的每个元素。 但我们可以 *short-circuit* 此进程与 `event.stopPropagation()`.
>
> 这个方法确保了按键下的事件停止在这个元素上,而不继续向上. 这边,窗口层 `keydown` 事件从不看到事件。 它算作点击按钮, 所以一切工作就像我们点击按钮一样。
>
> 说清楚 **this has nothing to do with React.** `stopPropagation()` 属于 DOM没有 React但我想在这里分享这个方法 以防你碰到这个问题 误以为这是你代码的问题
>
> > 视频跳过 。

我们最后执行的是:
