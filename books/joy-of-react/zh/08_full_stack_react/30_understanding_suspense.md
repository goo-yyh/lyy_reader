# 理解 Suspense

当后代读取尚未准备好的资源时，Suspense 边界负责协调渲染：

```jsx
<Suspense fallback={<Loading />}>
  <Content />
</Suspense>
```

`Content` 暂停时，React 渲染 `Loading`。资源完成后，React 重试暂停的工作。资源成功则展示内容；资源被拒绝则交给最近的错误边界。

## 什么能够暂停

当前 React 支持多种集成点：

- 由支持该能力的框架渲染的异步 Server Component。
- 通过 `use(promise)` 读取的缓存 Promise。
- 由 `lazy` 创建的代码拆分组件。
- 实现了 Suspense 语义的框架或数据方案。

Suspense 不会观察任意异步代码。下面的组件不会触发父级 Suspense fallback：

```jsx
function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch('/api/profile')
      .then((response) => response.json())
      .then(setProfile);
  }, []);

  return profile ? <ProfileCard profile={profile} /> : <Spinner />;
}
```

Effect 在渲染之后才开始，所以组件必须自行管理加载状态，或使用兼容的数据方案。

## 用 `use` 读取 Promise

React 19 的 `use` API 可以在渲染期间读取 Promise。框架可以在服务器创建 Promise，再把它传给 Client Component：

```tsx
// app/page.tsx — Server Component
import { Suspense } from 'react';
import Message from './message';

export default function Page() {
  const messagePromise = loadMessage();

  return (
    <Suspense fallback={<p>Loading message…</p>}>
      <Message messagePromise={messagePromise} />
    </Suspense>
  );
}
```

```tsx
// app/message.tsx — Client Component
'use client';

import { use } from 'react';

export default function Message({ messagePromise }) {
  const message = use(messagePromise);
  return <p>{message}</p>;
}
```

从服务器传到客户端的完成值必须可以序列化。

Promise 必须经过缓存或以其他方式保持稳定，确保重试时复用同一个实例。在每次 Client Component 渲染中创建新 Promise，可能导致无限暂停和重试。优先使用框架数据源、库缓存，或由 Server Component 创建的 Promise。

`use` 不能在 `try`/`catch` 中读取 Promise。拒绝应交给错误边界处理。

## Server Components

异步 Server Component 提供了直接集成：

```tsx
async function AccountSummary({ accountId }) {
  const account = await getAccount(accountId);
  return <Summary account={account} />;
}

export default function Page() {
  return (
    <Suspense fallback={<SummarySkeleton />}>
      <AccountSummary accountId="account-42" />
    </Suspense>
  );
}
```

组件 Promise 尚未完成时，框架渲染 fallback；之后再根据渲染环境，流式发送或插入完成的产物。

## 代码加载

`lazy` 会把动态模块导入变成兼容 Suspense 的组件：

```jsx
import { lazy, Suspense } from 'react';

const MarkdownPreview = lazy(
  () => import('./markdown-preview.js')
);

function Editor() {
  return (
    <Suspense fallback={<PreviewSkeleton />}>
      <MarkdownPreview />
    </Suspense>
  );
}
```

这里的资源是 JavaScript 代码，而不是应用数据；两者使用相同的边界机制协调。

## 边界行为

一个边界控制所有后代，直到嵌套边界接管其中一部分：

```jsx
<Suspense fallback={<PageSkeleton />}>
  <Header />
  <Suspense fallback={<ChartSkeleton />}>
    <Chart />
  </Suspense>
</Suspense>
```

外层边界控制初始页面组。外层内容能够出现之后，内层边界允许图表继续独立等待。

如果内容已经可见，之后又暂停，React 在由 Transition 发起的更新中可能保留现有内容，而不是立刻用 fallback 替换。框架导航 API 会利用这些机制，避免隐藏仍然有用的 layout。

## 等待和失败是不同状态

把 Suspense 与错误边界组合：

```jsx
<ErrorBoundary fallback={<LoadError />}>
  <Suspense fallback={<Loading />}>
    <Report />
  </Suspense>
</ErrorBoundary>
```

- 资源等待中：`Loading`。
- 资源完成：`Report`。
- 资源被拒绝：`LoadError`。

这种分离让加载、成功和失败状态都很明确，也让重试行为可以归属于错误边界，而不必散落在每一个数据组件中。

参阅 React 的 [`Suspense`](https://react.dev/reference/react/Suspense) 和 [`use`](https://react.dev/reference/react/use) 参考。
