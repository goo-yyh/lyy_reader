# 复合组件

复合组件会暴露多个相互关联的部分，让调用者自行组合：

```jsx
<Disclosure defaultOpen>
  <Disclosure.Trigger>
    Shipping details
  </Disclosure.Trigger>
  <Disclosure.Panel>
    Orders ship within two business days.
  </Disclosure.Panel>
</Disclosure>
```

调用处的结构清晰可见，各部分则在内部协调状态与无障碍细节。

## 命名空间与协同是两个概念

点号名称之所以可行，是因为 JavaScript 函数也是对象，可以保存属性：

```jsx
function Disclosure({ children }) {
  return children;
}

function DisclosureTrigger({ children }) {
  return (
    <button type="button">
      {children}
    </button>
  );
}

function DisclosurePanel({ children }) {
  return <div>{children}</div>;
}

Disclosure.Trigger = DisclosureTrigger;
Disclosure.Panel = DisclosurePanel;
```

`Disclosure.Trigger` 只是一次属性访问。把组件附加为属性可以形成方便的命名空间，但不会自动让它们协同。

复合组件模式更深层的价值，在于父组件与后代之间共享的契约。父组件拥有状态，各个子部分可以读取或更新状态，而调用者不必在每一层手动传递私有属性。React [Context](https://react.dev/reference/react/createContext) 很适合实现这种关系。

## 构建无障碍折叠区域

下面的 React 19 实现约定每个 `Disclosure` 包含一个触发按钮和一个面板：

```jsx
import React from 'react';

const DisclosureContext = React.createContext(null);

function useDisclosureContext(componentName) {
  const value = React.useContext(DisclosureContext);

  if (value === null) {
    throw new Error(
      `${componentName} must be used inside <Disclosure>.`
    );
  }

  return value;
}

function Disclosure({
  children,
  defaultOpen = false,
}) {
  const [isOpen, setIsOpen] = React.useState(
    defaultOpen
  );
  const panelId = React.useId();

  const value = React.useMemo(
    () => ({
      isOpen,
      setIsOpen,
      panelId,
    }),
    [isOpen, panelId]
  );

  return (
    <DisclosureContext value={value}>
      {children}
    </DisclosureContext>
  );
}

function DisclosureTrigger({
  children,
  onClick,
  ...buttonProps
}) {
  const {
    isOpen,
    setIsOpen,
    panelId,
  } = useDisclosureContext(
    'Disclosure.Trigger'
  );

  function handleClick(event) {
    onClick?.(event);

    if (!event.defaultPrevented) {
      setIsOpen((current) => !current);
    }
  }

  return (
    <button
      {...buttonProps}
      type="button"
      aria-expanded={isOpen}
      aria-controls={panelId}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}

function DisclosurePanel({
  children,
  ...panelProps
}) {
  const {
    isOpen,
    panelId,
  } = useDisclosureContext(
    'Disclosure.Panel'
  );

  return (
    <div
      {...panelProps}
      id={panelId}
      hidden={!isOpen}
    >
      {children}
    </div>
  );
}

Disclosure.Trigger = DisclosureTrigger;
Disclosure.Panel = DisclosurePanel;

export default Disclosure;
```

其中有几项设计承担着重要作用：

- 父组件拥有 `isOpen`，并且只生成一次面板 ID。
- 触发器使用原生按钮，因此无需重新实现 Enter 与空格键激活行为。
- `aria-expanded` 报告当前状态，`aria-controls` 则标识受控面板。
- 面板的 `hidden` 属性会让关闭内容退出视觉显示与无障碍树，同时保持其 React 子树挂载。
- 调用者的按钮属性会被委托，但折叠区域的语义不变量会在之后设置。
- 调用者的 `onClick` 会先执行，并且可以用 `event.preventDefault()` 取消默认切换。
- 当子部分位于父组件之外时，自定义 Hook 会立即给出明确错误。

这些行为符合 [WAI-ARIA 折叠区域模式](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)。触发器的子内容仍须提供无障碍名称，通常就是可见文本。

React 19 允许直接把 Context 对象渲染为 Provider。在 React 18 中，返回值应使用旧版 Provider 形式：

```jsx
return (
  <DisclosureContext.Provider value={value}>
    {children}
  </DisclosureContext.Provider>
);
```

## 受控与非受控 API

`defaultOpen` 只用于初始状态，因此上面的示例属于非受控组件。可复用组件库还可以通过 `open` 与 `onOpenChange` 支持受控状态：

```jsx
<Disclosure
  open={isShippingOpen}
  onOpenChange={setIsShippingOpen}
>
  <Disclosure.Trigger>
    Shipping details
  </Disclosure.Trigger>
  <Disclosure.Panel>
    Orders ship within two business days.
  </Disclosure.Panel>
</Disclosure>
```

生产级实现应明确能否混用受控与非受控属性，并在每次请求状态转换时调用 `onOpenChange`。公共状态 API 与各部分是否使用点号名称彼此独立。

## 命名导出是等价的表面形式

同一组组件也可以通过命名导出暴露：

```js
export {
  Disclosure,
  DisclosureTrigger,
  DisclosurePanel,
};
```

```jsx
<Disclosure>
  <DisclosureTrigger>
    Shipping details
  </DisclosureTrigger>
  <DisclosurePanel>
    Orders ship within two business days.
  </DisclosurePanel>
</Disclosure>
```

点号名称可以聚合相关部分，也方便编辑器发现。命名导出会明确列出每项依赖，并且可能更容易被部分工具分析。摇树优化与框架行为取决于模块格式和构建工具，两种表面形式都不是普遍更优的选择。

## 适用场景

复合组件适合以下情况：

- 调用者需要排列多个有意义的部分；
- 各部分共享状态、ID 或事件行为；
- 组件能够实施清晰的位置与无障碍规则。

如果结构固定，或各部分之间无需协同，应优先使用普通属性或独立组件。Context 更新会让其消费者重新渲染，因此应让值保持专注且稳定。上面的记忆化值可以避免父组件在 `isOpen` 与 `panelId` 均未变化时仍通知消费者；规模更大的模式还可以把相互独立的状态拆分到不同 Context 中。

有状态的复合组件在面向服务端的框架中也需要客户端运行环境。这个要求来自 Hook 与交互行为，而不是点号属性语法本身。
