# 陈旧值

多数媒体播放器都用空格键切换播放状态。我们为 React 播放器添加这个全局快捷键，并借此理解长期回调为什么会读到旧的渲染快照。

> 提示
>
> 在 `window` 上订阅 `keydown`。按下空格键时，`event.code` 等于 `"Space"`。

起始组件已经能通过按钮播放或暂停音频：

```jsx
import React from 'react';
import { Play, Pause } from 'react-feather';

import VisuallyHidden from './VisuallyHidden';

function MediaPlayer({ src }) {
  const [isPlaying, setIsPlaying] = React.useState(false);

  const audioRef = React.useRef(null);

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

## 建立键盘订阅

长期键盘监听器使用标准的设置与清理结构：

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

空依赖数组使这份订阅覆盖当前组件的一次挂载周期。清理函数保证卸载或 Strict Mode 检查时移除对应监听器。

原来的按钮同时修改 React 状态和媒体元素：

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

这里存在两套状态：

- React 的 `isPlaying`，决定按钮图标。
- 浏览器管理的 `<audio>` 播放状态。

可以把两项操作封装成一个函数：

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

但只要某个入口忘记调用它，两套状态就可能分离。并且，如果函数在渲染中声明后直接加入 Effect 依赖，它每次渲染都会获得新身份，造成没有必要的退订与重订。这个监听器的成本很低，问题主要在于数据职责不够清晰。

更明确的结构是让交互只更新 `isPlaying`，再用单独 Effect 把媒体元素同步到该状态：

```js
React.useEffect(() => {
  const audio = audioRef.current;
  if (!audio) return;

  if (isPlaying) {
    void audio.play().catch(() => {
      setIsPlaying(false);
    });
  } else {
    audio.pause();
  }
}, [isPlaying]);
```

`HTMLMediaElement.play()` 返回 Promise。自动播放策略、资源错误等原因都可能让它拒绝，因此不能假设调用后必定开始播放。这里在失败时把状态恢复为 `false`。完整播放器还应监听 `play`、`pause`、`ended` 与 `error`，以浏览器实际状态为准。

按钮现在只负责请求状态切换：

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

## 陈旧闭包从哪里来

直觉上，可以在键盘回调中写同样的切换：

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

lint 会提示缺少 `isPlaying` 依赖。空数组让这份回调来自首次渲染，当时 `isPlaying` 为 `false`。以后每次按空格，它计算的仍是 `!false`，所以只能把状态设为 `true`，无法再次暂停。

状态没有变旧；旧的是监听器持有的函数闭包。每次渲染都有自己的 `isPlaying` 绑定，首次渲染创建的回调不会自动读取后续渲染中的绑定。

有两种修复方式。

### 方案一：加入依赖

按照 [Effect lint 规则](../04_hooks/11_effect_lint_rules.md)把 `isPlaying` 加入数组：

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

每当 `isPlaying` 变化，React 先移除旧监听器，再注册捕获最新快照的新监听器。对于浏览器事件，这种重建通常足够便宜。

### 方案二：使用状态 updater

键盘回调并不需要读取当前值来渲染任何内容，它只是要根据上一状态计算下一状态。可以把这个关系交给 setter：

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

setter 既可以接收值，也可以接收返回新值的函数：

```jsx
setIsPlaying(5);
setIsPlaying(() => { return 5 });
```

React 处理更新时，会把队列中前一步的待定状态传给 updater，并按顺序应用多个 updater。因此，下一状态依赖上一状态时，函数形式既能避免陈旧闭包，也能在批量更新中正确组合。

参数可以命名为 `currentIsPlaying`、`currentCount` 或 `currentValue`，让它与某次渲染捕获的变量明显区分。

三张图分别展示错误闭包、重建订阅和使用 updater 的数据流：

![缺少依赖时，监听器一直读取首次渲染中的值](../../images/04_hooks_16_03_effect_stale_bugged.svg)

![加入 isPlaying 后，监听器随依赖更新](../../images/04_hooks_16_04_effect_stale_with_dependency.svg)

![使用 updater 后，稳定监听器读取待定状态](../../images/04_hooks_16_05_effect_stale_with_callback.svg)

## 两种完整解法

> 方案一：依赖变化时刷新监听器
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
>   const audioRef = React.useRef(null);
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
>     const audio = audioRef.current;
>     if (!audio) return;
>
>     if (isPlaying) {
>       void audio.play().catch(() => {
>         setIsPlaying(false);
>       });
>     } else {
>       audio.pause();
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

> 方案二：稳定监听器配合 updater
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
>   const audioRef = React.useRef(null);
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
>     const audio = audioRef.current;
>     if (!audio) return;
>
>     if (isPlaying) {
>       void audio.play().catch(() => {
>         setIsPlaying(false);
>       });
>     } else {
>       audio.pause();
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

两者都能工作。只要下一状态由上一状态计算，第二种更直接，也避免仅为读取旧值而重建订阅。

## 按钮上的空格与事件冒泡

聚焦播放按钮后按空格，浏览器会把这次键盘操作转换为按钮点击。如果同一个 `keydown` 又传播到 `window`，按钮和全局监听器会各切换一次，最终看起来什么都没发生。

可以在按钮上阻止这次 `keydown` 继续传播：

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

键盘事件从目标按钮经过祖先元素与 `document`，最后到达 `window`。`window` 不是 DOM 元素，而是传播路径最终到达的浏览器全局对象。`stopPropagation()` 让事件停在按钮处；浏览器仍会为按钮触发点击，但全局监听器不会再处理同一次按键。

完整的全局快捷键还应避免劫持输入框、文本域和可编辑区域中的空格，并尊重已经被其他组件处理的事件。这属于浏览器事件与可访问性设计，不是 Effect 本身的行为。
