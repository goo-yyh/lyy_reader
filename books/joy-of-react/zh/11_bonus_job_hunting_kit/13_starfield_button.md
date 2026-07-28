# 挑战：长按确认按钮

对于后果较重的操作，长按确认可以减少误触，但仍应提供普通按钮路径，让不使用指定快捷键的人也能完成操作。

## 验收标准

- 按住可配置按键达到 `duration` 毫秒时，`onConfirm` 恰好调用一次。
- 提前松开会取消操作并重置进度。
- 重复的 `keydown` 事件不会重新开始或重复触发。
- 用户在 input、textarea、select 或可编辑元素中输入时，快捷键不会触发。
- 点击、触摸、在按钮上按 Enter 或 Space 都会立即确认。
- `--progress` 自定义属性接收 0 到 1 之间的值。
- 清理全局监听器、动画帧和计时器。

## 提示

1. 在 ref 中记录开始时间，用 `requestAnimationFrame` 根据经过时间计算进度。
2. ref 还可以保存当前动画帧 ID，以及本次长按是否已经完成。
3. 保留原生 `<button>` 激活方式；全局快捷键只是增强，而不是唯一输入方法。

## 参考实现

```jsx
import * as React from 'react';

function isEditableElement(target) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  );
}

function HoldToConfirm({
  shortcut = 'x',
  duration = 1000,
  onConfirm,
}) {
  const [progress, setProgress] = React.useState(0);
  const [confirmed, setConfirmed] = React.useState(false);
  const startedAt = React.useRef(null);
  const frameId = React.useRef(0);
  const completed = React.useRef(false);
  const confirmFromEffect = React.useEffectEvent(onConfirm);

  function handleButtonClick() {
    setProgress(1);
    setConfirmed(true);
    onConfirm();
  }

  React.useEffect(() => {
    function cancelFrame() {
      if (frameId.current !== 0) {
        window.cancelAnimationFrame(frameId.current);
        frameId.current = 0;
      }
    }

    function resetHold() {
      startedAt.current = null;
      cancelFrame();

      if (!completed.current) {
        setProgress(0);
      }

      completed.current = false;
    }

    function update(now) {
      if (startedAt.current === null) {
        return;
      }

      const nextProgress = Math.min(
        (now - startedAt.current) / duration,
        1
      );
      setProgress(nextProgress);

      if (nextProgress === 1) {
        startedAt.current = null;
        frameId.current = 0;
        completed.current = true;
        setProgress(1);
        setConfirmed(true);
        confirmFromEffect();
        return;
      }

      frameId.current = window.requestAnimationFrame(update);
    }

    function handleKeyDown(event) {
      if (
        event.repeat ||
        isEditableElement(event.target) ||
        event.key.toLowerCase() !== shortcut.toLowerCase() ||
        startedAt.current !== null
      ) {
        return;
      }

      completed.current = false;
      startedAt.current = performance.now();
      frameId.current = window.requestAnimationFrame(update);
    }

    function handleKeyUp(event) {
      if (event.key.toLowerCase() === shortcut.toLowerCase()) {
        resetHold();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', resetHold);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', resetHold);
      cancelFrame();
    };
  }, [duration, shortcut]);

  React.useEffect(() => {
    if (!confirmed) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setConfirmed(false);
      setProgress(0);
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [confirmed]);

  return (
    <button
      type="button"
      className={confirmed ? 'confirmed' : undefined}
      style={{ '--progress': progress }}
      onClick={handleButtonClick}
    >
      Hold {shortcut.toUpperCase()} or activate this button
    </button>
  );
}

export default HoldToConfirm;
```

## 边界情况与测试

使用假计时器或可控的动画帧时钟，测试刚低于时长边界和恰好达到边界的情况。验证提前松开、按键重复、窗口失焦、长按过程中卸载，以及成功后再次长按。聚焦文本输入框并输入快捷键，确认不会触发。随后分别用指针、Enter 和 Space 激活原生按钮。

全局快捷键可能与浏览器或辅助技术命令冲突。在真实产品中，应让它可见、可配置且可以关闭。破坏性操作还可能需要撤销路径或独立的确认步骤。
