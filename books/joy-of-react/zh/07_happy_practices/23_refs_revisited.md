# 再看 ref

Ref 对象会在多次渲染之间保持相同引用，而它的可变 `current` 属性可以发生变化：

```jsx
const elementRef = useRef(null);
```

在渲染期间，`elementRef.current` 通常仍然是 `null`。React 提交 DOM 节点之后，才会把该节点赋给 `current`。Effect 会在提交之后执行，因此可以读取已经赋值的节点。

这个时序解释了为什么可见性 Hook 应该接收 ref 对象，而不是 `elementRef.current`。

## 观察一个稳定元素

```jsx
// useIsOnscreen.js
import {
  useEffect,
  useState,
} from 'react';

function useIsOnscreen(
  elementRef,
  {
    root = null,
    rootMargin = '0px',
    threshold = 0,
  } = {}
) {
  const [isOnscreen, setIsOnscreen] =
    useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (element === null) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOnscreen(entry.isIntersecting);
      },
      {
        root,
        rootMargin,
        threshold,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [
    elementRef,
    root,
    rootMargin,
    threshold,
  ]);

  return isOnscreen;
}

export default useIsOnscreen;
```

```jsx
// App.js
import { useRef } from 'react';

import useIsOnscreen from './useIsOnscreen';

function App() {
  const elementRef = useRef(null);
  const isOnscreen =
    useIsOnscreen(elementRef);

  return (
    <>
      <p>
        Target visible: {isOnscreen ? 'Yes' : 'No'}
      </p>
      <div ref={elementRef}>Observed target</div>
    </>
  );
}

export default App;
```

调用 Hook 时，ref 对象已经存在。等到 effect 执行时，React 已经修改 `elementRef.current`，让它指向 DOM 节点。

下面的替代写法并不可靠：

```diff
- const isOnscreen = useIsOnscreen(elementRef);
+ const isOnscreen = useIsOnscreen(elementRef.current);
```

它在渲染期间读取 ref，并且只传递当时的值，而这个值一开始是 `null`。Ref 对象后来发生的修改无法更新这份已经复制的参数。

## 目标可能变化时

当同一个 DOM 节点会随组件一起挂载时，对象 ref 版本很合适。如果目标是条件渲染的，或者可能被替换，就应使用 callback ref，让节点本身成为响应式状态：

```jsx
import {
  useCallback,
  useEffect,
  useState,
} from 'react';

function useIsOnscreen() {
  const [node, setNode] = useState(null);
  const [isOnscreen, setIsOnscreen] =
    useState(false);

  const ref = useCallback((nextNode) => {
    setNode(nextNode);

    return () => {
      setNode(null);
    };
  }, []);

  useEffect(() => {
    if (node === null) {
      setIsOnscreen(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOnscreen(entry.isIntersecting);
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [node]);

  return [ref, isOnscreen];
}
```

React 19 支持 callback ref 返回清理函数。稳定的 `useCallback` 引用可以防止 React 在每次渲染时都分离并重新连接 ref。

对于会影响渲染的信息，应使用 state；对于本身不触发渲染的可变值或 DOM 节点，应使用 ref。官方 [`useRef` 参考文档](https://react.dev/reference/react/useRef)和 [`IntersectionObserver` 参考文档](https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver)介绍了底层 API。
