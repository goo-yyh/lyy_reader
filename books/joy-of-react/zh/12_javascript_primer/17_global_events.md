# 全局事件

对于 React 渲染的元素，React 事件 prop 是常规选择：

```jsx
function Form() {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <button type="submit">Save</button>
    </form>
  );
}
```

当事件目标位于这棵元素树之外，例如 `window`、`document`、媒体查询或第三方事件目标时，应使用 `addEventListener`。

## 注册监听器

指定目标、事件类型和回调：

```js
function handleResize() {
  console.log(window.innerWidth);
}

window.addEventListener('resize', handleResize);
```

回调会接收事件对象。具体属性取决于事件类型：

```js
function handleKeyDown(event) {
  if (event.key === 'Escape') {
    closeDialog();
  }
}

window.addEventListener('keydown', handleKeyDown);
```

## 移除监听器

手动移除需要使用相同的目标、类型、回调引用和 capture 设置：

```js
window.addEventListener('keydown', handleKeyDown);
window.removeEventListener('keydown', handleKeyDown);
```

下面两个内联函数是不同对象，因此第二次调用无法移除第一个监听器：

```js
window.addEventListener('click', () => console.log('click'));
window.removeEventListener('click', () => console.log('click'));
```

需要手动清理时，应保存回调或使用有名称的函数定义。

## 监听器选项

选项可以描述生命周期和浏览器行为：

```js
const controller = new AbortController();

window.addEventListener('scroll', handleScroll, {
  passive: true,
  signal: controller.signal,
});

controller.abort();
```

- `once: true` 会在第一次调用后移除监听器。
- `passive: true` 承诺不调用 `preventDefault`，有助于浏览器处理滚动。
- `signal` 会在关联 controller 中止时移除监听器。
- `capture: true` 会在捕获阶段监听，而不是默认的冒泡阶段。

只有在不需要取消默认行为时才使用 `passive`。

## React 中的全局监听器

Effect 应用清理与 setup 对称：

```jsx
import { useEffect } from 'react';

function EscapeListener({ onEscape }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onEscape();
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onEscape]);

  return null;
}
```

如果 `onEscape` 身份变化，React 会先移除旧监听器，再安装新监听器。拥有对话框的组件通常可以把这段逻辑放在对话框附近，而不是永久挂载应用级监听器。

`scroll`、`resize` 和 `pointermove` 等高频事件可能频繁触发。应保持处理器短小，避免强制布局，并且只在测量证明有需要时才使用 `requestAnimationFrame`、节流或防抖。

## 练习

实现 `subscribeToEscape(onEscape)`。它只应在没有修饰键的 Escape 按键中调用 `onEscape`，并返回一个移除订阅的函数。

## 解答

```js
function subscribeToEscape(onEscape) {
  function handleKeyDown(event) {
    const hasModifier =
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey;

    if (event.key === 'Escape' && !hasModifier) {
      onEscape();
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}
```

清理函数闭包引用的正是注册时使用的回调对象。
