# 清理

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.06-cleanup

视频摘要

我们一直在学习如何启动长期进程 `useEffect` 钩子,但我们的解决方案还没有完成!

为了显示问题,我们已经从 [“Running On Mount” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.04-running-on-mount) 这样可以有条件的:

```jsx
function App() {
  const [isTrackingMouse, setIsTrackingMouse] = React.useState(true);

  function toggleMouseTracking() {
    setIsTrackingMouse(!isTrackingMouse);
  }

  return (
    <div className="wrapper">
      <button onClick={toggleMouseTracking}>
        Toggle Mouse Tracking
      </button>
      {isTrackingMouse && <MouseTracker />}
    </div>
  );
}
```

何时 `isTrackingMouse` 这是一个真实的价值,我们挂载组件。 正如我们所学到的 [“Component Instances” lesson](https://courses.joshwcomeau.com/joy-of-react/02-state/09-component-instances),这创造了一个组件实例,让我们可以存储与组件相关的数据。

何时 `isTrackingMouse` 这是 *falsy*然而,我们卸载了组件,摧毁了实例,并删除了所有相关的 DOM 节点。

因此,人们直觉地认为,如果组件卸载的话,任何遗留效应也会被打断,但不幸的是,它不会这样运作.

我们 `MouseTracker` 构成部分具有以下效果:

```jsx
React.useEffect(() => {
  function handleMouseMove(event) {
    setMousePosition({
      x: event.clientX,
      y: event.clientY,
    });
  }

  window.addEventListener('mousemove', handleMouseMove);
}, []);
```

当组件卸载时,事件收听器仍保留,跟踪光标位置并呼叫 `setMousePosition` 已经不存在了!

这是一个问题,原因有两个:

1. 每次组件重新挂载时,都会添加另一个事件听器,而不会删除前一个.
2. 因为我们引用了部分 组件实例(通过呼叫
  
  设定
  
  页:1 JavaScript 垃圾收集者无法清理这个案例! 这意味着,每当我们上架这个组件时,我们都会创造一个永远不会被抹去的例子。

这被称为 *memory leak.* 人用我们的应用程序花费的时间越长,它消耗的记忆就越多. 如果用户刷新页面, 内存将会被释放, 但通常人们会留下相同的标签, 运行数周或数月结束!

**Why isn't the event listener removed automatically?** 问题是: React 实际上不知道我们的效果功能里发生了什么:

```js
// What React sees:
React.useEffect(() => {
  ????
}, []);
```

React 看到我们已经赋予它一个功能, 我们已经指定了什么时候应该叫它( 与依赖阵列), 但是 React 无法“ 见内设” 此功能 ! 根本不知道我们已经开始了一个活动听众, 因为活动听众的东西是其中的一部分 DOM.

同样, JavaScript 运行我们的事件倾听器的引擎并不知道它是在一个组件实例中创建的,并且它应该取决于是否存在该实例。

基本上,我们这里有两个独立的系统, 由我们来同步它们。

幸运的是 `useEffect` 提供实现以下目标的工具: **cleanup functions.**

是这样的:

```jsx
React.useEffect(() => {
  function handleMouseMove(event) {
    setMousePosition({
      x: event.clientX,
      y: event.clientY,
    });
  }

  window.addEventListener('mousemove', handleMouseMove);

  return () => {
    window.removeEventListener('mousemove', handleMouseMove);
  }
}, []);
```

在我们的效力职能范围内,我们返回一项包含有待完成的清理工作的职能。 React 将挂起此函数,并在适当的时间引用:在组件卸载前。

这通常是任何订阅/长期进程的模式。 我们 *subscribe* 在效果函数中,以及 *unsubscribe* 在清理函数中。 React 将在组件卸载前立即调用清理功能,停止进程并确保我们不会出现内存泄漏。

> 视频跳过 。

在最后一个模块中,我们谈到了组件实例,以及有条件渲染组件将如何创建和摧毁这些实例。 如果你仍然觉得这个概念模糊, 你可以审查 [“Component Instances” lesson](https://courses.joshwcomeau.com/joy-of-react/02-state/09-component-instances) 从模块2。

以下是视频中的沙盒,其中的清理功能加入了:

> 返回函数 QQ
>
> 对我来说最令人困惑的事情之一, 在我职业生涯的早些时候, 是什么时候函数会恢复功能。 像这样的东西会让我的头旋转:
>
> ```jsx
> function doSomething() {
>   const hi = 5;
>
>   return function() {
>     return hi * 2;
>   };
> }
> ```
>
> 这里也发生了类似的事情 `useEffect` 清净API. 我们的主要效果功能是返回一个函数:
>
> ```jsx
> React.useEffect(() => {
>   // Effect logic here
>
>   // Cleanup function:
>   return () => {
>     // Cleanup logic here
>   }
> });
> ```
>
> **Here's the good news:** 这实际上更是一个执行细节。 我们不需要被这个奇怪的语法绊倒
>
> 最重要的是你明白这个基本想法: **We give React two functions, an effect function and a cleanup function, and React calls these functions for us at the appropriate time.**
>
> 说到这里 *is* 以这种方式建立它是一个很好的理由。 如果你好奇,你可以扩展这个旁注 深潜:
>

>
> 假设我们有魔杖 我们可以改变 React API 任何我们想要的方式。
>
> 唯一的硬要求是开发商需要能够提供两种不同的功能:
>
> - 主效果函数
> - 清理函数
>
> 满足这些要求的方法很多。 例如,我们可以这样构建它:
>
> ```jsx
> React.useEffect({
>   effect: () => {
>     // Effect logic
>   },
>
>   cleanup: () => {
>     // Cleanup logic
>   },
> }, []);
> ```
>
> 在这个假设的选择中, `useEffect` 需要一个 *object* 分别用两种方法:一种是效果,一种是清理.
>
> 我不知道关于你, 但对我来说,这似乎更容易理解。 但不幸的是, **it doesn't work.** 😬
>
> 看看能不能发现问题 一旦我们用鼠标跟踪的解决方案填充它:
>
> ```jsx
> React.useEffect({
>   effect: () => {
>     function handleMouseMove(event) {
>       setMousePosition({
>         x: event.clientX,
>         y: event.clientY,
>       });
>     }
>
>     window.addEventListener('mousemove', handleMouseMove);
>   },
>
>   cleanup: () => {
>     window.removeEventListener('mousemove', handleMouseMove);
>   },
> }, []);
> ```
>
> 若为 React 其实是用这种方式设计的, 我们运行这个代码作为 - 是,我们会得到一个错误:
>
> 未抓取参考文件 Error: handle MouseMove 未定义 。
>
> 我们 *are* 定义 a `handleMouseMove` 函数, *but it's scoped to the effect function*. 我们的清理功能无法使用!
>
> 以下是一个简单的例子,显示了同样的问题:
>
> ```js
> const someObject = {
>   effect: () => {
>     const hi = 5;
>   },
>   cleanup: () => {
>     console.log(hi); // Uncaught ReferenceError: hi is not defined
>   }
> }
> ```
>
> 这是 **super common** 我们的清理功能需要访问效果函数中创建的东西。
>
> 我们再次审视一下正式的执行情况,我们发现它允许清理功能访问由此产生的所有变量/功能:
>
> ```jsx
> React.useEffect(() => {
>   function handleMouseMove(event) {
>     setMousePosition({
>       x: event.clientX,
>       y: event.clientY,
>     });
>   }
>
>   window.addEventListener('mousemove', handleMouseMove);
>
>   return () => {
>     // We have access to `handleMouseMove` because it's
>     // defined in the parent scope!
>     window.removeEventListener('mousemove', handleMouseMove);
>   };
> }, []);
> ```
>
> 这就是为什么 React 团队采取了这个方法——他们不只是试图炫耀自己的功能编程技能!
>
> 如上所述,这是执行细节,不是我们需要担心太多的事情。

## 用依赖性清理

视频摘要

在以上的例子中,我们看到了如何开始和停止一种与组件生命周期相连的长期效应. 但是,如果我们的效果有依赖性呢? 它们如何与这种清理功能相互作用?

让我们看看最新的例子。 而不是有一个母组件来挂载/卸载 `MouseTracker` 组件,如果一切发生 *within* 组件?

这是新的代码:

```jsx
import React from 'react';

function MouseTracker() {
  const [mousePosition, setMousePosition] = React.useState({
    x: 0,
    y: 0,
  });
  const [isEnabled, setIsEnabled] = React.useState(true);

  React.useEffect(() => {
    function handleMouseMove(event) {
      setMousePosition({
        x: event.clientX,
        y: event.clientY,
      });
    }

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  function toggleMouseTracking() {
    setIsEnabled(!isEnabled);
  }

  return (
    <>
      <button onClick={toggleMouseTracking}>
        Toggle Mouse Tracking
      </button>
      <p>
        {mousePosition.x} / {mousePosition.y}
      </p>
    </>
  );
}

export default MouseTracker;
```

基本上,我想注册 事件听众当 `isEnabled` 这是 `true`,然后在用户点击按钮、翻转时解除注册 `isEnabled` 改为: `false`.

当我第一次开始 效果, 我的直觉是做这样的事情:

```jsx
if (isEnabled) {
  React.useEffect(() => {
    function handleMouseMove(event) {
      setMousePosition({
        x: event.clientX,
        y: event.clientY,
      });
    }

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
}
```

有条件地叫它 `useEffect` 钩子. 不幸的是,正如我们所知,这违反了“虎克规则”。 我们不允许有条件地打电话 *any* 钩子.

这个嘛 如果我们移动 `if` 钩子里的情况是这样的?

```jsx
React.useEffect(() => {
  if (isEnabled) {
    function handleMouseMove(event) {
      setMousePosition({
        x: event.clientX,
        y: event.clientY,
      });
    }

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }
}, []);
```

如果我们运行这个代码,我们得到一个 *different* 警告:我们缺少一个依赖! 就像我们看到的 [Effect Lint Rules](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.03-effect-lint-rules) 教训,我们需要将所有状态变量添加到依赖数组中.

当我们加入 `isEnabled` 到依赖阵列,我们解决了所有提示... 我们也解决了问题!

```jsx
// ✅ This code does exactly what we want!
React.useEffect(() => {
  if (isEnabled) {
    function handleMouseMove(event) {
      setMousePosition({
        x: event.clientX,
        y: event.clientY,
      });
    }

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }
}, [isEnabled]);
```

这到底有什么用?

(这部分很难总结,我建议观看/重新观看视频!)

- 当组件挂载时,我们运行效果,注册事件收听器,并移交 React 清理功能, 就像一个等待打开的礼物
- 当用户移动鼠标时,
  
  鼠标位置
  
  状态将会更新快速火力, 但效果不会重新运行,因为
  
  鼠标位置
  
  这不是依赖。
- 如果用户点击按钮,
  
  已启用
  
  翻为假. 从
  
  已启用
  
  是一个依赖,这意味着效果会重新运行。
- 首先,虽然, React 引用清理功能!
- 活动听众被删除,因为
  
  已启用
  
  这是
  
  虚假
  
  ,效果是无。
- 此过程每次用户点击按钮都会重复.

这里的关键诀窍是 效果不是用来"装"的 在此之前 React 可以重运行效果,它将引用缓存的清理功能,以确保我们从"清理板"开始.

影片最后用几个图表来说明这一概念. 其内容如下:

> 视频跳过 。

以下是影片中的图表:

**The order of operations:**

![A diagram showing 3 rows. Row 1, initial render: Render, then Effect. Row 2, subsequent renders: Render, then Cleanup, then Effect. Row 3, unmount: Render, then Cleanup.](../../images/04_hooks_14_01_a_diagram_showing_3_rows_row_1_initial_render_render_then_effect_row_2_subsequen.svg)

**A view of snapshots and cleanup:**

![A diagram showing how cleanup functions affect the effect from the previous render.](../../images/04_hooks_14_02_a_diagram_showing_how_cleanup_functions_affect_the_effect_from_the_previous_rend.svg)

**Cleanup functions aren't always provided:**

![A diagram showing how cleanup functions affect the effect from the previous render.](../../images/04_hooks_14_03_a_diagram_showing_how_cleanup_functions_affect_the_effect_from_the_previous_rend.svg)

最后,这里的沙盒 从视频。 我修改了按钮的文字,使其更加清晰:

```html
import React from 'react';

function MouseTracker() {
  const [mousePosition, setMousePosition] = React.useState({
    x: 0,
    y: 0,
  });
  const [isEnabled, setIsEnabled] = React.useState(true);

  React.useEffect(() => {
    if (isEnabled) {
      function handleMouseMove(event) {
        setMousePosition({
          x: event.clientX,
          y: event.clientY,
        });
      }

      window.addEventListener('mousemove', handleMouseMove);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }
  }, [isEnabled]);

  function toggleMouseTracking() {
    setIsEnabled(!isEnabled);
  }

  return (
    <>
      <button onClick={toggleMouseTracking}>
        Mouse Tracking: {isEnabled ? 'On' : 'Off'}
      </button>
      <p>
        {mousePosition.x} / {mousePosition.y}
      </p>
    </>
  );
}

export default MouseTracker;
```

> 校对和清理功能 React 19
>
> 开始于 React 19号 `ref` 我们之前看到的属性可以 *also* 被赋予清理功能 :
>
> ```jsx
> <input
>   ref={(element) => {
>     // This callback will be called on every render
>
>     return () => {
>       // This cleanup function will be called right before
>       // every re-render, and when the element is destroyed.
>     }
>   }}
> />
> ```
>
> **Personally, I haven’t really found a use for this yet.** 与 `useEffect`, ref callbacks不能被赋予依赖阵列,这意味着ref callback + 每次清除火灾.
>
> 可能我还没有找到合适的用法。 试试看吧!
>
> 你可以多学一点 [React 19 patch notes](https://react.dev/blog/2024/12/05/react-19#cleanup-functions-for-refs).
