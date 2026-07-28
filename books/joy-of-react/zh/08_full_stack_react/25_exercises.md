# 练习

这些练习把使用本地文件的“访问计数器”改造成生产安全的实现。已部署应用的源码文件系统可能只读、临时存在，或在实例之间彼此隔离。因此，正确实现需要持久存储和原子更新。

## 练习一：构建原子计数器

创建一个计数器页面，其中包含：

- 读取当前计数的 Server Component。
- 增加计数的 Server Action。
- 持久数据库或键值服务。
- 原子递增操作，而不是在应用内存中先读再写。
- 验证和可访问的等待状态。
- 修改成功后的最新界面。

不要在渲染期间递增。React 和 Next.js 可能多次渲染、重试、预取或重新验证。渲染必须保持无写入副作用。

从以下接口开始：

```ts
// src/data/counter.ts
export async function readCount(): Promise<number> {
  throw new Error('Not implemented');
}

export async function incrementCount(): Promise<number> {
  throw new Error('Not implemented');
}
```

存储实现应保证 `incrementCount` 的原子性。使用 SQL 时，通常应采用类似下面的一条语句：

```sql
UPDATE counters
SET value = value + 1
WHERE name = 'visits'
RETURNING value;
```

### 验收条件

- 两个同时发生的递增不能互相覆盖。
- 刷新或预渲染页面不会递增计数。
- 写入失败时显示错误状态，不能谎报成功。
- 重启服务器后应用仍然正常。
- 生产构建通过。

## 解法

具体数据库客户端可以不同，但组件边界可以保持稳定：

```tsx
// src/app/counter/actions.ts
'use server';

import { revalidatePath } from 'next/cache';
import { incrementCount } from '@/data/counter';

export async function incrementCounter() {
  await incrementCount();
  revalidatePath('/counter');
}
```

```tsx
// src/app/counter/increment-button.tsx
'use client';

import { useFormStatus } from 'react-dom';

export default function IncrementButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Incrementing…' : 'Increment'}
    </button>
  );
}
```

```tsx
// src/app/counter/page.tsx
import { readCount } from '@/data/counter';
import { incrementCounter } from './actions';
import IncrementButton from './increment-button';

export default async function CounterPage() {
  const count = await readCount();

  return (
    <main>
      <h1>Counter</h1>
      <p aria-live="polite">Current value: {count}</p>

      <form action={incrementCounter}>
        <IncrementButton />
      </form>
    </main>
  );
}
```

`revalidatePath` 负责让框架产物失效，但它不能取代数据库事务。原子性和持久性仍由存储层负责。

如果项目启用了 Cache Components，应优先在缓存读取附近使用缓存标签：

```ts
// src/data/counter.ts
import { cacheTag, updateTag } from 'next/cache';

export async function readCount() {
  'use cache';
  cacheTag('counter');
  return db.counter.read('visits');
}

export async function incrementCount() {
  const value = await db.counter.increment('visits');
  updateTag('counter');
  return value;
}
```

使用安装的 Next.js 版本所支持的 API。旧缓存模型使用 `revalidatePath` 或 `revalidateTag`；Cache Components 还提供 `updateTag`，用于实现写后立即读取最新结果。

## 练习二：定义“页面访问”

自动访问计数器不只是一个存储练习。先决定哪些事件应当计数：

- 直接文档请求？
- 客户端导航？
- 预取路由？
- 浏览器刷新？
- 机器人或健康检查？
- 同一会话中的重复请求？

用一段话写出测量契约，再设计事件流程。常见形态如下：

```text
browser event -> authenticated or rate-limited endpoint -> durable event store
              -> aggregation job -> cached report
```

### 验收条件

- 事件带有幂等键，重试不会重复计数。
- 端点验证来源、载荷和限流。
- 原始事件和聚合总数都有保留策略。
- 分析功能失败不会破坏主页面。
- 已记录隐私影响。

这种区分很重要：应用计数器是事务问题，页面访问分析则是事件处理问题。

## 练习三：证明部署假设

使用同一个持久存储，运行至少两个服务器进程：

1. 在不同端口启动两个进程。
2. 分别向两个进程发送递增操作。
3. 重启其中一个进程。
4. 确认总数仍然正确。
5. 暂时让数据库不可用，并验证错误行为。

这个测试可以暴露那些意外依赖单个进程内存或文件系统的设计。
