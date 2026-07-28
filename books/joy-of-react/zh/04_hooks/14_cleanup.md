# 清理 Effect

长期运行的外部过程需要对称的建立与清理。每当 React 准备用新的设置替换旧设置，或移除组件时，Effect 都应停止、撤销或断开自己启动的工作。

## 卸载不会自动撤销浏览器 API

考虑一个按条件渲染的鼠标跟踪组件：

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

`isTrackingMouse` 为真时，React 挂载 `MouseTracker`；变为假时，React 卸载它并移除对应 DOM。

但下面的监听器由浏览器管理，不会因为 React 组件卸载而自动消失：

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

这会产生两个问题：

1. 组件每次重新挂载都会再添加一个监听器，旧监听器仍在响应事件。
2. 浏览器事件系统继续保存回调及其闭包，相关对象无法按预期被垃圾回收，长期反复挂载会造成内存与行为泄漏。

React 只知道 Effect 返回了什么，无法推断函数内部调用了哪个浏览器 API：

```js
// What React sees:
React.useEffect(() => {
  ????
}, []);
```

浏览器也不知道这个监听器属于哪个 React 实例。两个系统之间的生命周期必须由应用显式同步。

## 返回清理函数

Effect 的设置函数可以返回一个清理函数：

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
  };
}, []);
```

这里的设置与清理严格对称：使用同一个事件名称和同一个函数引用订阅、退订。React 会在两种时机调用清理：

1. 依赖变化、即将运行下一次设置之前。
2. 组件从界面移除时，执行最后一次清理。

每组设置与清理都应自包含、可重复。这样无论依赖变化、组件重新挂载，还是开发环境 Strict Mode 进行额外检查，外部系统最终都只保留当前组件需要的连接。

## 为什么由设置函数返回清理函数

> 函数返回函数
>
> JavaScript 允许函数把另一个函数作为返回值：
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
> `useEffect` 使用的正是这个结构：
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
> React 接收设置函数；设置执行后，React 保存它返回的清理函数，并在需要替换或撤销这次设置时调用。
>
> 为什么不把两个函数并列放进对象？设想 API 是下面这样：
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
> 看似更直观，但设置阶段创建的资源只存在于 `effect` 函数作用域：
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
> `cleanup` 无法访问另一个函数内部的 `handleMouseMove`，因此会得到 `ReferenceError`。普通对象也有同样的作用域问题：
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
> 让清理函数从设置函数内部返回，就能通过闭包保留这次设置创建的精确资源：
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
> 每次设置都有自己的闭包，清理时不会误删另一次设置创建的处理函数。

## 依赖变化时的清理

现在让用户在 `MouseTracker` 内部开关跟踪。初始组件有 `mousePosition` 与 `isEnabled` 两个状态：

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

需求是：`isEnabled` 为真时订阅，为假时退订。不能在条件中调用 Hook：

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

这样会让不同渲染调用不同数量的 Hooks，破坏 Hooks 的顶层调用规则。条件应放进始终调用的 Effect 内：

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

不过，这段 Effect 读取了 `isEnabled`，依赖数组却为空。[Effect lint 规则](../04_hooks/11_effect_lint_rules.md)会正确指出遗漏。补齐依赖后，数据流与行为同时正确：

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

执行顺序如下：

1. 首次提交时 `isEnabled` 为真，设置函数注册监听器并返回清理函数。
2. 鼠标移动只更新 `mousePosition`；它不是依赖，因此不会重建订阅。
3. 用户关闭跟踪，下一次提交中的 `isEnabled` 变为假。
4. React 先运行上一次设置留下的清理函数，移除监听器。
5. React 再运行本次设置；条件为假，不建立订阅，也不返回清理。
6. 再次开启时，设置重新注册监听器。

Effect 不会把多次设置无限叠加。依赖变化后总是先清理旧连接，再按新快照建立连接。

三张图分别展示首次设置、依赖变化和卸载时序：

![首次提交后设置；依赖变化时先清理再设置；卸载时只清理](../../images/04_hooks_14_01_a_diagram_showing_3_rows_row_1_initial_render_render_then_effect_row_2_subsequen.svg)

![每个清理函数只负责前一次渲染创建的 Effect](../../images/04_hooks_14_02_a_diagram_showing_how_cleanup_functions_affect_the_effect_from_the_previous_rend.svg)

并非所有 Effect 都需要返回清理函数；只有设置创建了需要撤销的外部过程时才需要：

![没有外部资源时，Effect 可以不提供清理函数](../../images/04_hooks_14_03_a_diagram_showing_how_cleanup_functions_affect_the_effect_from_the_previous_rend.svg)

完整实现如下：

```jsx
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

## React 19 的 callback ref 清理

React 19 允许 callback ref 返回清理函数：

> ```jsx
> <input
>   ref={(element) => {
>     // Called when this ref is attached.
>
>     return () => {
>       // Called when the ref is detached.
>     }
>   }}
> />
> ```

React 在目标节点出现时连接 callback ref，在节点移除或改用另一个回调时执行其清理。上面的内联箭头函数每次渲染都会产生新身份，因此 React 会分离旧 ref 并连接新 ref；稳定的 callback ref 可以避免这种反复。

callback ref 没有依赖数组，它适合只与特定 DOM 节点连接和分离相关的资源。一般外部同步仍应使用 Effect。更多细节见 [React 19 发布说明](https://react.dev/blog/2024/12/05/react-19#cleanup-functions-for-refs)。
