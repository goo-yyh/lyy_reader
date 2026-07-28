# Strict Mode

有些 React 错误不会立即抛异常，却会在反复挂载、长时间运行或复杂更新后暴露。`StrictMode` 会在开发环境中增加一组检查，让不纯渲染、缺少清理和已弃用 API 更早显现。

在应用根部包裹 `React.StrictMode`：

```jsx
import React from 'react';

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

这些额外检查只影响开发构建，不改变生产行为。

## 用重复设置暴露缺少清理

回到媒体播放器的空格键订阅。假设清理代码被注释：

```jsx
React.useEffect(() => {
    function handleKeyDown(event) {
      if (event.code === 'Space') {
        setIsPlaying((currentIsPlaying) => !currentIsPlaying);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      // Removed the cleanup:
      // window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
```

组件每次挂载都会增加一个监听器，旧回调与闭包也会被浏览器事件系统保留。这类泄漏在短时间手动测试中可能没有报错，却会随着重复挂载累积。

应用根部启用 Strict Mode 后，React 会在 Effect 首次挂载时执行一次额外的开发检查：

1. 运行设置。
2. 运行清理。
3. 再运行设置。

因此，下面的设置有两次执行机会，中间也提供了一次正确清理的机会：

```jsx
function handleKeyDown(event) {
  if (event.code === 'Space') {
    setIsPlaying((currentIsPlaying) => !currentIsPlaying);
  }
}

window.addEventListener('keydown', handleKeyDown);
```

如果清理为空，两份监听器都会留下。按一次空格会排入两次布尔翻转，状态先变为真、再变回假，快捷键看起来完全失效。

补回对称清理即可：

```jsx
React.useEffect(() => {
    function handleKeyDown(event) {
      if (event.code === 'Space') {
        setIsPlaying((currentIsPlaying) => !currentIsPlaying);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
```

生产构建的首次序列是：

- 挂载组件。
- 提交 DOM，运行 Effect 设置。

根级 Strict Mode 的开发检查是：

- 挂载组件。
- 提交 DOM，运行设置。
- 立即运行清理。
- 再运行设置。

正确 Effect 在两种序列下应产生相同的用户可见结果。Strict Mode 没有制造生命周期错误，只是让无法安全“设置 → 清理 → 设置”的代码提前失败。

下面是故意禁用监听器清理的完整示例：

```jsx
import React from 'react';
import { Play, Pause } from 'react-feather';

import VisuallyHidden from './VisuallyHidden';

function MediaPlayer({ src }) {
  const [isPlaying, setIsPlaying] = React.useState(false);

  const audioRef = React.useRef(null);

  React.useEffect(() => {
    function handleKeyDown(event) {
      if (event.code === 'Space') {
        setIsPlaying((currentIsPlaying) => !currentIsPlaying);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      // The cleanup work is disabled.
      // Because Strict Mode is enabled (in /index.js),
      // our keyboard shortcut shouldn't work.
      // window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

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

修复方式不是让设置只执行一次，而是恢复 `removeEventListener`，使每次设置都能完整撤销。

## Strict Mode 检查什么

开发环境中，Strict Mode 主要通过以下方式放大潜在问题：

- 额外调用组件渲染函数，暴露渲染期间修改外部数据等不纯行为。
- 为 Effects 额外执行设置与清理周期，暴露缺少清理。
- 为 callback refs 额外执行连接与清理周期，暴露 ref 清理缺失。
- 对已弃用 API 给出警告。

例如，数字时钟每秒更新状态。在 Strict Mode 的开发检查中，渲染体内的日志会额外出现一次：

```jsx
import React from 'react';
import format from 'date-fns/format';

function Clock() {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  // You should see this log *twice* per second
  // in Strict Mode, instead of only once.
  console.log('Clock re-render!');

  return (
    <p className="clock">
      {format(time, 'hh:mm:ss a')}
    </p>
  );
}

export default Clock;
```

组件返回值只用于描述界面时，额外调用不会改变结果；如果渲染中修改数组、递增全局变量或发送请求，重复调用就会暴露问题。

完整检查清单与根级、子树级启用方式的差异见 [StrictMode 官方文档](https://react.dev/reference/react/StrictMode)。

## 是否应该开启

Strict Mode 在 React API 层面仍是显式启用项，但许多框架默认开启，应检查项目配置而不是依赖猜测。

下面的 Effect 在根级 Strict Mode 开发环境中会打印两次，在未启用时打印一次：

```jsx
import React from 'react';

function App() {
  React.useEffect(() => {
    console.log('Mount check!');
  }, []);

  return (
    <>
      Hello World!
    </>
  );
}

export default App;
```

通常应保持 Strict Mode 开启，并修复它发现的不对称或不纯逻辑。临时关闭可以帮助定位问题，但不应作为跳过清理的长期方案。
