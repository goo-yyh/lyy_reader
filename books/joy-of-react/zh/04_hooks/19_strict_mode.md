# 严格模式

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.10-strict-mode

内 React有很多细微的怪事 对我们的用户来说 可能带来很大的问题 但作为开发者,这对我们来说并不明显

为了帮助我们找到并解决这些问题, React 团队采用了新的“脚本模式”。

要启用“ Strict Mode ” ,我们将我们的应用程序包装为 `React.StrictMode` 元素 :

```jsx
import React from 'react';

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

此元素在内部翻转一个开关 React增加一系列限制和保障措施,以提高我们应用的稳健性。

其中一个特别的曲折颇具争议性,导致了很多混乱.

师便打.

视频摘要

我们正在研究前一个例子,将空间栏键盘快捷键添加到我们的媒体播放器中.

让我们去掉清理功能:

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

正如我们讨论过的,这引入了一个 *memory leak*:

- 每次这个组件挂载时,我们都会增加另一个事件听众,像热饼一样堆放起来.
- 因为
  
  手提电脑
  
  回调引用组件实例的一部分——
  
  设置
  
  - 那个 JS 垃圾收集器无法清理实例.

**Here's the thing, though:** 这些问题是: *super* 微妙的,因为它们只在长期运行的过程中出现 / 在真正有限的内存的机器上。 我们可能不会注意到任何性能问题 当我们测试, 即使我们卸载/卸载组件几次。

也没有其他线索;没有提示,没有控制台错误.

我们的第一个线索是,有些不对劲 很可能在我们部署这个密码后数天或数周就会出现 我们的支援团队将开始看票,比如"这个媒体玩家为什么使用我电脑的90%的内存",或者"这个媒体玩家为什么让我的粉丝像喷气发动机一样旋转?

让我来告诉你,作为一个一直支持旋转 并且不得不追捕这样的虫子的人: *it's no fun at all*.

**To help us spot these sorts of issues in development, the React team has introduced Strict Mode.**

要启用“严格模式”,我们将 `React.StrictMode` 我们的应用程序周围的元素。 打开一个开关 React.

在"严格模式"启用后,这个微妙的问题变成了一个严重的问题:空间栏键快捷键似乎完全行不通!

解释这里发生的事情: 严格模式自动 **reruns all effects.** 因此,以下代码被执行 *twice*,没有一次:

```jsx
function handleKeyDown(event) {
  if (event.code === 'Space') {
    setIsPlaying((currentIsPlaying) => !currentIsPlaying);
  }
}

window.addEventListener('keydown', handleKeyDown);
```

因此,我们注册了两个事件听众,两者都连接在同一组件实例上. 当我们击中"空间"键,我们叫 `setIsPlaying(!false)`,设置为 `true`...但是我们马上叫它 *again*,设定为 `false`.

为了解决这个问题,我们可以重新履行我们的清理职能:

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

在"正常"模式中,这里是操作的顺序:

- 挂载
- 运行效果

在严格模式中,序列是:

- 挂载
- 运行效果
- 运行清理
- 重运行效果

那个 React 团队加入了这种行为 专门帮助表面 微妙的问题像这样。 没有清理功能, *lots* 如果我们尝试运行两次,事情就会破裂!

你可能会想: *isn't it expensive to run all effects twice? Won't this affect performance?*

答案是肯定的 但有一个星号

严格模式只影响 *development* 环境。 它对生产没有影响。 这意味着当我们捆绑和部署我们的应用程序时,"严格模式"是无操作的. 亦无所为.

目前为止,我们 *not* 一直使用严格模式,因为它 *does* 让事情变得更复杂, `useEffect` 当我们第一次学习的时候 已经够复杂了 但是现在我们已经涵盖了基本问题, 我认为这值得翻开开关。

这肯定会让一些情况更具有挑战性 但记住的是严格模式不会 *cause* 问题,它 *surfaces* 问题 严格模式把微妙的虫子变成明显明显的虫子。 从长远来看,严格模式应该使我们的生活更加轻松,而不是更加困难.

> 视频跳过 。

以上影片的沙盒如下:

```html
import React from 'react';
import { Play, Pause } from 'react-feather';

import VisuallyHidden from './VisuallyHidden';

function MediaPlayer({ src }) {
  const [isPlaying, setIsPlaying] = React.useState(false);

  const audioRef = React.useRef();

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
    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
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

## 关于严格模式的更多信息

除了重新运行所有效果外,"严格模式"还更改了一些其他的东西. 我们可以将这些变化分为两类:

- 旨在扩大潜在问题的保障措施
- 关于贬值的API的警告

除非发现自己在遗留的密码库工作(至少5岁),否则你不太可能遇到任何堕落警告.

不过你 *are* 很可能注意到一些保障措施,就像我们上文看到的关于重复效应的保障措施。 在编写本报告之时,所有这些保障措施都遵循同样的模式: **running things twice.**

例如,在"严格模式"中,每个渲染会自动重运行. 如果我们再看一次带有“严格模式”的“数字时钟”实例,我们就会注意到,每次重交都会发生两次:

```html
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

如果您好奇, 您可以看到严格模式更改的完整列表 。 [reading the official documentation](https://react.dev/reference/react/StrictMode).

## 新默认

虽然严格模式在技术上是一种可选的“选择”模式,但它很快成为标准使用方式 React。只有大约每个锅炉板和元框架默认使用严格模式!

我想确定你在学"现实世界" React,而大多数现实世界项目都使用严格模式。 所以,从现在开始, **Strict Mode will be enabled by default on this course platform.**

我给沙盒加了一个小切换,可以显示是否启用了严格模式,并允许您将其切换到:

![Toggle that reads 'Strict Mode', with a glowing green LED](../../images/04_hooks_19_01_toggle_that_reads_strict_mode_with_a_glowing_green_led.png)

自己试试看! 当启用严格模式时, 您应该看到两个“ Mount check!” 控制台日志, 而当它被禁用时只看到一个 :

```html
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

总的来说, **I recommend leaving Strict Mode on.** 切换是用来排除故障的。
