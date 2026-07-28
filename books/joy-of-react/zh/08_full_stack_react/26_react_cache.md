# React Cache

一棵 Server Component 组件树可能在多个位置需要同一条记录。例如，个人资料页面和 `generateMetadata` 都可能请求同一份资料：

```tsx
export async function generateMetadata({ params }) {
  const { profileId } = await params;
  const profile = await getProfile(profileId);

  return {
    title: `${profile.name}'s profile`,
  };
}

export default async function ProfilePage({ params }) {
  const { profileId } = await params;
  const profile = await getProfile(profileId);

  return <Profile profile={profile} />;
}
```

如果没有去重，同一次服务器渲染中，数据库函数可能执行两次。React 的 `cache` API 可以为 Server Component 创建记忆化函数：

```ts
// src/data/get-profile.ts
import { cache } from 'react';
import { db } from '@/data/db';

export const getProfile = cache(async (profileId: string) => {
  return db.profile.findUniqueOrThrow({
    where: { id: profileId },
  });
});
```

两个调用方必须导入这一个完全相同的 `getProfile` 函数。对于同一次服务器请求和同一参数，React 会返回相同结果或尚未完成的 Promise，而不会重复工作。

## 缓存边界

React 会在每次服务器请求时使所有记忆化函数的缓存失效。因此，`cache` 适合：

- 对单次渲染中的数据库调用去重。
- 让多个 Server Component 共享一致的数据快照。
- 提前启动工作，之后读取同一个 Promise。

它不是持久应用缓存，不会跨请求复用数据，也没有存活时间或标签失效 API。

`cache` 只支持 React Server Components。Client Component 应根据所需生命周期，使用合适的状态管理或客户端数据方案。

## 只定义一次

每次调用 `cache(fn)` 都会创建彼此独立的记忆化函数：

```ts
// Wrong: each component gets a separate cache.
const getProfileA = cache(loadProfile);
const getProfileB = cache(loadProfile);
```

应导出并复用同一个模块级函数：

```ts
// src/data/get-profile.ts
export const getProfile = cache(loadProfile);
```

不要在组件内调用 `cache`。否则，组件渲染时会创建另一个包装函数，无法共享缓存。

## 参数构成缓存键

React 使用 `Object.is` 比较每一个参数。原始值最适合作为缓存键：

```ts
await getProfile('profile-42');
await getProfile('profile-42'); // cache hit
```

即使内容相同，两个分别创建的对象也是不同缓存键：

```ts
await getProfileByOptions({ id: 'profile-42' });
await getProfileByOptions({ id: 'profile-42' }); // different object
```

优先传入原始值；如果有意使用对象身份，则必须传入同一个对象引用。

错误也会被缓存。如果函数针对某个键发生拒绝，同一请求中再次使用该键会收到相同拒绝。读取易失败数据的界面应放在合适的错误边界中。

## 预加载而不重复查询

因为尚未完成的 Promise 也会缓存，父组件可以在子组件需要数据之前启动工作：

```tsx
function preloadProfile(profileId: string) {
  void getProfile(profileId);
}

export default function ProfileRoute({ profileId }) {
  preloadProfile(profileId);

  return (
    <>
      <ProfileHeader profileId={profileId} />
      <ProfileActivity profileId={profileId} />
    </>
  );
}
```

两个子组件之后都可以等待 `getProfile(profileId)`。预加载改变的是工作开始时间，不会改变它仅限单次请求的生命周期。

## 不要混淆缓存层

| API | 主要用途 | 典型生命周期 |
| --- | --- | --- |
| `React.cache` | 对 Server Component 工作去重 | 一次服务器请求或渲染 |
| Next.js `"use cache"` | 复用函数或组件产物 | 由框架管理，可能跨请求 |
| Next.js 缓存 `fetch` 或 `unstable_cache` | 在旧模型中持久缓存数据 | 配置的重新验证周期 |
| `useMemo` | 避免客户端重复计算 | 一个已挂载组件 |

使用与正确性要求相符的最窄缓存层。单次请求去重缓存不能被描述为持久缓存或全局最新数据。

当前约束见 React 官方 [`cache` 参考](https://react.dev/reference/react/cache)。
