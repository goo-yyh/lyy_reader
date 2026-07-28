# 自定义 Hooks

自定义 Hook 是调用其他 Hooks 的普通 JavaScript 函数。它把一组有状态的 React 逻辑封装在表达业务含义的名称后，例如 `useInterval`、`useMousePosition` 或 `useOnlineStatus`。

## 从组件中提取有状态逻辑

下面的数字时钟包含状态、interval 设置和清理。实现正确，但 UI 与计时逻辑混在同一个组件中：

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

  return (
    <p className="clock">
      {format(time, 'hh:mm:ss a')}
    </p>
  );
}
```

把时间状态与 interval 提取到 `useTime` 后，`Clock` 只负责显示：

```jsx
function Clock() {
  const time = useTime();

  return (
    <p className="clock">
      {format(time, 'hh:mm:ss a')}
    </p>
  );
}

function useTime() {
  const [time, setTime] = React.useState(
    new Date()
  );

  React.useEffect(() => {
    // Effect logic
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      // Cleanup logic
      window.clearInterval(intervalId);
    };
  }, []);

  return time;
}
```

调用方像调用函数一样取得 Hook 暴露的结果：

```jsx
const time = useTime();
```

自定义 Hook 主要带来两项价值：

1. **组织代码：**组件名称说明 UI 职责，Hook 名称说明状态逻辑。读 `Clock` 时不必先穿过定时器细节。
2. **复用逻辑：**任何组件都可以调用 `useTime`，获得相同的设置、更新与清理行为。

## 它与普通工具函数有何不同

普通函数适合纯计算：输入相同就返回相同输出，不接入组件生命周期。自定义 Hook 则能组合 React 状态和 Effects：

```jsx
function useTime() {
  const [time, setTime] = React.useState(
    new Date()
  );

  React.useEffect(() => {
    // Effect logic
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      // Cleanup logic
      window.clearInterval(intervalId);
    };
  }, []);

  return time;
}
```

这些 `useState` 与 `useEffect` 仍属于调用 `useTime` 的组件实例。组件挂载时建立 interval，卸载时执行清理。自定义 Hook 没有绕过 React 生命周期，只是把相关 Hook 调用组合到一个可读边界中。

## 命名与调用规则

自定义 Hook 名称必须以 `use` 开头，后接大写字母，例如 `useTime`。如果改名为 `getTime`，lint 会识别出它既不是组件，也不是合法自定义 Hook，并阻止内部调用 `useState`。

[Hooks 的调用规则](../04_hooks/03_rules_of_hooks.md)允许在两个位置调用 Hooks：

1. React 函数组件。
2. 其他自定义 Hooks。

自定义 Hook 不是规则例外。它本身必须在顶层调用内部 Hooks，组件也必须在顶层调用自定义 Hook，不能根据条件、循环或事件临时改变调用顺序。

## 共享逻辑，不共享状态

两个组件分别调用 `useTime` 时，会创建两套独立状态和两个 interval。它们复用了实现逻辑，但没有共享同一个 `time` 槽位。

如果多个组件必须读取和更新同一份状态，应把状态提升到共同父组件，或使用 context、外部 store 等共享所有权方案。自定义 Hook 可以封装这些方案的访问逻辑，但仅仅调用同一个 Hook 不会自动合并实例。

完整代码如下：

```jsx
import React from 'react';
import format from 'date-fns/format';

function Clock() {
  const time = useTime();

  return (
    <p className="clock">
      {format(time, 'hh:mm:ss a')}
    </p>
  );
}

function useTime() {
  const [time, setTime] = React.useState(
    new Date()
  );

  React.useEffect(() => {
    // Effect logic
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      // Cleanup logic
      window.clearInterval(intervalId);
    };
  }, []);

  return time;
}

export default Clock;
```

一个好的自定义 Hook 应围绕单一、可命名的状态职责，并返回调用方真正需要的最小接口。不要仅为了缩短组件而把无关 Effects 塞进同一个 Hook。
