# 挑战：滚动位置 Hook

构建一个可复用的 React Hook，报告文档的水平和垂直滚动位置。

## 验收标准

- 返回包含数值属性 `x` 和 `y` 的对象。
- 组件挂载时立即读取当前位置，不要等待第一次滚动。
- 水平或垂直滚动后更新。
- 卸载时移除监听器，并取消已安排的工作。
- 避免为每个原始滚动事件都触发一次 React 状态更新。
- 在没有 `window` 的渲染环境中返回 `{ x: 0, y: 0 }`。

## 提示

1. 滚动监听器是一项外部订阅，因此应在 effect 中安装并移除。
2. 监听器不会调用 `preventDefault()`，所以可以标记为被动监听。
3. 使用 `requestAnimationFrame` 合并大量事件，每次绘制最多更新一次。

## 参考实现

```jsx
import * as React from 'react';

function readScrollPosition() {
  return {
    x: Math.round(window.scrollX),
    y: Math.round(window.scrollY),
  };
}

function useScrollPosition() {
  const [position, setPosition] = React.useState(() => {
    if (typeof window === 'undefined') {
      return { x: 0, y: 0 };
    }

    return readScrollPosition();
  });

  React.useEffect(() => {
    let frameId = 0;

    function updatePosition() {
      frameId = 0;
      setPosition(readScrollPosition());
    }

    function handleScroll() {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updatePosition);
      }
    }

    updatePosition();
    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);

      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return position;
}

export default useScrollPosition;
```

## 边界情况与测试

先测试页面恢复到历史滚动位置后的初始值，再用比视口更宽、更高的内容测试两个方向。在下一动画帧前连续触发多个滚动事件，确认只提交最终位置。在更新已安排但尚未执行时卸载，确认之后没有状态更新。

这个 Hook 报告的是文档滚动。可滚动面板需要不同 API：传入 ref，订阅对应元素，并读取它的 `scrollLeft` 和 `scrollTop`。如果用途只是视觉效果，还应考虑 CSS 滚动驱动动画能否完全避免 JavaScript。
