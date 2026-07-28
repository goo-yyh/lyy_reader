# 封装延迟加载

如果每个调用方都必须记住特殊动态导入，优化很容易丢失：

```js
const Chart = dynamic(() => import('@/components/chart'));
```

可以用一个薄包装器统一负责导入策略、fallback、错误行为和公共 props。调用方随后使用普通导入即可。

## 创建外观层

```tsx
// src/components/chart/index.tsx
'use client';

import dynamic from 'next/dynamic';
import ChartSkeleton from './chart-skeleton';

const LazyChartImplementation = dynamic(
  () => import('./chart-implementation'),
  {
    loading: () => <ChartSkeleton />,
  }
);

export default function Chart(props) {
  return <LazyChartImplementation {...props} />;
}
```

使用方看到的是稳定 API：

```tsx
import Chart from '@/components/chart';

export default function SalesPanel({ data }) {
  return <Chart data={data} aria-label="Monthly sales" />;
}
```

这是一种**外观模式**：用小而稳定的公共表面，遮住更复杂的实现。它带来多个好处：

- 在一个位置配置代码拆分和加载界面。
- 只有一个公共 prop 契约。
- 在一个位置适配或替换底层包。
- 统一的可访问性和样式默认值。
- 调用处导入更简单。

## 保留有意识的加载策略

“永远延迟”不一定正确。如果图表是每条路由首屏的主要内容，额外分块反而可能延迟最重要的界面。

当使用场景不同时，可以提供明确变体：

```tsx
export { default as Chart } from './chart-implementation';
export { default as LazyChart } from './lazy-chart';
```

也可以只在组件被条件渲染时使用延迟包装器。外观层应该编码产品决策，而不是隐藏一个从未测量过的性能假设。

## 保持边界狭窄

不要把无关逻辑放进包装器。实用的外观层可以：

- 把稳定的应用 props 转换成第三方 props。
- 统一 fallback 和失败界面。
- 在公共契约需要时转发 ref。
- 在一个位置导入相关样式。

它不应静默改变数据语义或吞掉错误。应记录哪些 props 会转发，哪些是应用专用的。

## 处理具名导出和失败

可以在加载函数中选择具名实现：

```tsx
const LazyEditor = dynamic(
  () => import('editor-package').then((module) => module.Editor),
  {
    loading: () => <EditorSkeleton />,
  }
);
```

在能够提供有意义重试或替代内容的位置，为外观层添加错误边界。加载组件不能处理被拒绝的分块。

最后应检查引入包装器后的 bundle。如果其他地方又静态导入同一个重型实现，它可能被拉回更早的分块，使预期拆分失效。
