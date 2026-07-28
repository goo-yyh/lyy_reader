# Suspense

Suspense 让 React 组件树可以声明：当后代尚未准备好时，应该显示什么：

```jsx
import { Suspense } from 'react';

export default function Dashboard() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
```

边界有两种状态：

- 兼容 Suspense 的后代暂停时，React 渲染 `fallback`。
- 所需工作准备好后，React 展示真实子树。

Suspense 不会启动网络请求，也不会自动观察所有 Promise。它负责协调兼容 Suspense 的数据源，例如：

- 框架中的 Server Component 数据获取。
- 通过 React `use` API 读取的缓存 Promise。
- 用 `lazy` 加载的组件代码。
- 明确集成 Suspense 的库。

在 `useEffect` 中启动的 `fetch` 对 Suspense 不可见。除非某个库通过受支持的 Suspense 集成暴露该请求，否则它需要自己的加载状态。

## 边界是产品决策

边界位置决定内容展示顺序：

```jsx
<Suspense fallback={<PageSkeleton />}>
  <Hero />
  <Recommendations />
</Suspense>
```

这样两个区域会一起出现，但缓慢的推荐查询也会延迟 Hero。

```jsx
<>
  <Suspense fallback={<HeroSkeleton />}>
    <Hero />
  </Suspense>
  <Suspense fallback={<RecommendationsSkeleton />}>
    <Recommendations />
  </Suspense>
</>
```

这样两个区域可以独立展示。它可能感觉更快，但过多的小边界也会产生视觉抖动。应当把需要一起出现的内容归为一组，只拆分真正独立的区域。

fallback 应当：

- 大致预留最终布局所需尺寸。
- 当骨架屏含义不明显时，说明正在进行什么。
- 不要困住键盘焦点。
- 不要替换已经可用的共享导航。

Suspense 处理的是等待，而不是失败。Promise 被拒绝时，由最近的错误边界处理。健壮的异步界面通常两者都需要。

受支持的数据源和展示行为见官方 [`Suspense` 参考](https://react.dev/reference/react/Suspense)。
