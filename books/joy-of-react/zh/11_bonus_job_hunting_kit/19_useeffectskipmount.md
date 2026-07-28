# 挑战：只在更新时运行的 Effect

创建低层自定义 Hook `useUpdateEffect`。它在依赖变化后表现得像 `useEffect`，但初次挂载期间不运行 setup。

使用这种 Hook 前，应先确认是否真的需要 Effect。派生值应在渲染中计算，用户操作通常应放在事件处理器中。只有外部系统需要在更新时同步、却不应在初次连接时执行时，这个抽象才合适。

## 验收标准

- 整个初次挂载期间跳过 setup，包括 React Strict Mode 的开发环境压力检查周期。
- 依赖变化后运行 setup。
- 在下次 setup 前和卸载时，返回并运行 setup 的 cleanup。
- 使用最新提交的 setup 函数，但不把它的函数身份当作依赖。
- 原样保留调用方提供的依赖列表。

## 提示

1. 用一个 ref 记录组件是否完成挂载。
2. 用第二个 effect 设置和重置这个 ref。effect 的声明顺序很重要。
3. [`useEffectEvent`](https://react.dev/reference/react/useEffectEvent)让 effect 逻辑能够访问最新 setup 函数。
4. hooks linter 无法检查通过自定义 Hook 转发的依赖列表，所以这个有意设计成低层的抽象需要范围严格、说明清楚的规则抑制。

## 参考实现

```jsx
import * as React from 'react';

function useUpdateEffect(setup, dependencies) {
  const hasMounted = React.useRef(false);
  const runSetup = React.useEffectEvent(setup);

  React.useEffect(
    () => {
      if (!hasMounted.current) {
        return undefined;
      }

      return runSetup();
    },
    // The caller owns this dependency list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    dependencies
  );

  React.useEffect(() => {
    hasMounted.current = true;

    return () => {
      hasMounted.current = false;
    };
  }, []);
}

export default useUpdateEffect;
```

第一个 effect 声明在挂载跟踪 effect 之前。初次 setup 时，它看到 `false` 并跳过。随后 Strict Mode 再执行一次 cleanup 和 setup；第二个 effect 的 cleanup 会在重复的第一个 setup 之前重置 ref。后续更新时 ref 为 `true`，用户提供的 setup 和 cleanup 就会正常参与生命周期。

## 边界情况与测试

在 `<StrictMode>` 内渲染测试组件，断言挂载后 setup 尚未运行。修改一个依赖，确认执行一次 setup；再次修改，确认上一次 cleanup 先于新 setup。卸载时确认活动 cleanup 会运行。用新的 setup 闭包重新渲染，并确认它读取当前 props。

不要用这个 Hook 隐藏缺失依赖，也不要用它强迫 effect“只运行一次”。优先构建参数能够明确表达同步契约的领域 Hook；这样的代码更容易 lint、测试和审阅。
