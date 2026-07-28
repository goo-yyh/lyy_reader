# 挑战：外部交互时关闭

创建一个自定义 Hook：当指针交互开始于触发器和弹出内容之外时关闭弹出层，同时支持 Escape 和可预测的焦点恢复。

## 验收标准

- 点击触发器会切换弹出层。
- 包裹区域内部的指针交互不会关闭。
- 其他位置的指针交互会关闭。
- Escape 会关闭，并把焦点还给触发器。
- 触发器暴露 `aria-expanded` 和 `aria-controls`。
- Hook 始终调用最新回调，并移除文档监听器。
- 后代元素阻止冒泡时，事件处理仍然有效。

## 提示

1. 把触发器和弹出内容放在同一个包裹元素 ref 下。
2. 在捕获阶段监听 `document` 的 `pointerdown`。
3. `event.composedPath()` 比只检查 `event.target` 更稳健，特别是跨越 shadow DOM 边界时。
4. React 的 `useEffectEvent` 可以让 effect 使用最新回调，而不必每次渲染都重新订阅。

## 参考实现

```jsx
import * as React from 'react';

function useOnPointerDownOutside(ref, onOutside) {
  const onOutsideEvent = React.useEffectEvent(onOutside);

  React.useEffect(() => {
    function handlePointerDown(event) {
      const node = ref.current;

      if (!node || event.composedPath().includes(node)) {
        return;
      }

      onOutsideEvent(event);
    }

    document.addEventListener(
      'pointerdown',
      handlePointerDown,
      true
    );

    return () => {
      document.removeEventListener(
        'pointerdown',
        handlePointerDown,
        true
      );
    };
  }, [ref]);
}

function AccountPopover() {
  const [isOpen, setIsOpen] = React.useState(false);
  const wrapperRef = React.useRef(null);
  const triggerRef = React.useRef(null);

  useOnPointerDownOutside(wrapperRef, () => {
    setIsOpen(false);
  });

  React.useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () =>
      document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <div ref={wrapperRef}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="account-popover"
        onClick={() => setIsOpen((current) => !current)}
      >
        Account
      </button>

      {isOpen && (
        <div id="account-popover">
          <p>Signed in as reader@example.test</p>
          <a href="/account">Account settings</a>
        </div>
      )}
    </div>
  );
}

export { useOnPointerDownOutside };
export default AccountPopover;
```

## 边界情况与测试

测试触发器、弹出内容、嵌套元素、无关元素、Escape 和卸载。重新渲染后替换回调，确认无需新增监听器就能运行当前回调。指针事件统一了鼠标、触控笔和触摸，但界面也可能在没有指针时移动焦点；应根据弹出层用途决定焦点离开时是否关闭。

通过 portal 渲染的内容在物理结构上不位于包裹元素内部。如果 portal 属于同一交互，应传入多个 ref 或采用另一种所有权判断。模态对话框需要完整的对话框模式，包括焦点约束、无障碍名称、背景行为和焦点恢复，不能只靠外部点击 Hook。
