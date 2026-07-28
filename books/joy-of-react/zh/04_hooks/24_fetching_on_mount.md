# 挂载时获取数据

上一节介绍了如何响应表单提交等事件来发起网络请求。但有些数据是首屏内容的一部分，需要在组件一出现时就开始获取。

假设我们正在开发一个天气应用，希望立即显示用户所在地区的当前气温：

![显示当前气温为 15 摄氏度的页面截图](../../images/04_hooks_24_01_screenshot_showing_that_the_current_temperature_is_15_degrees_celsius.png)

“在挂载时请求一次数据”听起来只是把请求从事件处理函数移到了组件初始化阶段，实际却会引出不少问题。

首先，实现方式本身就有细节需要处理。我们通常会在 `useEffect` 中发起请求，但在 Effect 里使用 async/await 有一个常见陷阱，后面的[相关课程](../12_javascript_primer/18_async_await.md)会专门说明。

其次，要把它做成可靠的生产方案，还要考虑许多问题，例如：

- 缓存响应，让应用中的多个组件能够复用同一份数据。
- 在合适的时机重新验证数据，避免界面长期显示过期内容。

直接在 Effect 中取数，还必须处理竞态、取消、缓存、请求去重、重试和服务端渲染。框架数据加载器或 [TanStack Query](https://tanstack.com/query/latest)、[SWR](https://swr.vercel.app/) 这类维护中的客户端缓存工具，可以一致地处理其中许多问题。

![SWR 官网截图](../../images/04_hooks_24_02_screenshot_of_the_swr_homepage.png)

下面以 SWR 为例，看看这类工具如何组织挂载取数。

## 初识 SWR

先看一个最小 SWR 实现，代码后会逐步解释：

```jsx
import React from 'react';
import useSWR from 'swr';

const ENDPOINT =
  'https://jor-test-api.vercel.app/api/get-temperature';

async function fetcher(endpoint) {
  const response = await fetch(endpoint);
  const json = await response.json();

  return json;
}

function App() {
  const { data, error } = useSWR(ENDPOINT, fetcher);

  console.log(data, error);

  return (
    <p>
      Current temperature:
      {typeof data?.temperature === 'number' && (
        <span className="temperature">
          {data.temperature}°C
        </span>
      )}
    </p>
  );
}

export default App;
```

> `?.` 是什么语法？
>
> 这是**可选链运算符**（optional chaining）。[MDN 可选链参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)说明了它精确的短路行为。

首先，从库中导入 `useSWR`：

```jsx
import useSWR from 'swr';
```

`useSWR` 是一个[自定义 Hook](../04_hooks/20_custom_hooks.md)。使用成熟的自定义 Hook，可以把库作者反复验证过的数据请求逻辑接入自己的组件，而不必重新实现缓存、重新验证等基础设施。

调用时需要传入两个参数：

```jsx
const { data, error } = useSWR(ENDPOINT, fetcher);
```

1. 一个唯一的键，通常就是要请求的接口地址。
2. 一个 fetcher 函数，负责真正获取数据。

需要注意，SWR 并不会替我们定义具体的网络请求。`fetch` 仍然由应用代码调用；SWR 负责决定**何时**调用 fetcher，以及如何缓存和管理它返回的结果。

这里的 fetcher 如下：

```jsx
async function fetcher(endpoint) {
  const response = await fetch(endpoint);
  const json = await response.json();

  return json;
}
```

fetcher 返回什么，`useSWR` 的 `data` 最终就会得到什么。在这个示例中，`json` 类似于：

```json
{
  "ok": true,
  "temperature": -19
}
```

其中的温度是随机生成的。

`App` 从 `useSWR` 的返回值中取出 `data` 和 `error`，再根据它们渲染界面。请求成功后，`data` 中会出现温度数据，组件便可以显示它。

SWR 调用 fetcher 时，会把第一个参数中的键传给它。这个示例只有一个接口，直接读取 `ENDPOINT` 似乎也能工作，但接收 `endpoint` 能让 fetcher 保持通用。我们可以在 `helpers.js` 中定义一次，然后让应用中所有同类请求复用它。

既然最终还是由我们自己调用 `fetch`，SWR 的价值在哪里？

其中一个重要能力是**重新验证**（revalidation）。SWR 这个名字来自 *stale-while-revalidate*，也就是“使用旧数据的同时重新验证”。

组件首次挂载时，SWR 会立即发起请求，取得初始值。之后，它还会在一些合适的时机再次请求，以免数据变得过于陈旧。

例如，用户切换到其他标签页，过一会儿再返回时，SWR 可以重新请求最新温度。如果数据已经变化，新结果会替换旧结果。

重新请求尚未完成时，界面仍可继续显示缓存中的旧值。换句话说：**重新验证期间继续展示 stale 数据**。这一行为可以配置，SWR 还提供缓存等其他能力。

## 加载与错误状态

上面的最小实现还没有呈现加载状态和错误状态。下面补全这两部分。

### 加载状态

除了 `data`，`useSWR` 还会通过 `isLoading` 告诉我们初始请求是否仍在进行：

```jsx
const { data, isLoading } = useSWR(ENDPOINT, fetcher);
```

在这个示例中，初始请求开始时 `isLoading` 为 `true`；请求结束后会变为 `false`。据此可以条件渲染加载界面：

```jsx
function App() {
  const { data, isLoading } = useSWR(ENDPOINT, fetcher);

  if (isLoading) {
    return (
      <p>Loading…</p>
    );
  }

  return (
    <p>
      Current temperature:
      {typeof data.temperature === 'number' && (
        <span className="temperature">
          {data.temperature}°C
        </span>
      )}
    </p>
  );
}
```

### 错误状态

为了模拟错误，可以给 `ENDPOINT` 添加查询参数：

```jsx
const ENDPOINT =
  'https://jor-test-api.vercel.app/api/get-temperature?simulatedError=true';
```

服务器会返回 500 [状态码](../12_javascript_primer/21_http_status_codes.md)，而不是 200，同时返回下面的 JSON：

```json
{
  "error": "This request returns an error, because the “simulatedError” query parameter was specified."
}
```

不过，仅凭这些信息，SWR 不会自动把本次调用标记为失败。网络请求由我们编写的 fetcher 管理，因此也应由 fetcher 判断响应并抛出错误：

```jsx
async function fetcher(endpoint) {
  const response = await fetch(endpoint);
  const json = await response.json();

  if (!json.ok) {
    throw json;
  }

  return json;
}
```

对于这个示例 API，失败响应中没有 `ok: true`。因此修改后，失败时 `data` 为 `undefined`，`error` 则是服务器返回的对象。

> 为什么可以抛出一个对象？
>
> JavaScript 通常会抛出 `Error` 实例：
>
> ```jsx
> if (!json.ok) {
>   throw new Error('Some sort of error message');
> }
> ```
>
> `throw` 也允许抛出其他值，因此下面的写法在语法和运行时上同样有效：
>
> ```jsx
> if (!json.ok) {
>   throw json;
> }
> ```
>
> 这样一来，SWR 返回的 `error` 就是原始 JSON 对象，可以直接读取其中的附加字段。实际项目中应保持错误结构一致，并确保调用方知道自己接收的是普通对象还是 `Error` 实例。

下面是同时包含加载、成功和错误状态的完整实现：

```jsx
import React from 'react';
import useSWR from 'swr';

// Remove "?simulatedError=true" to see the success state:
const ENDPOINT =
  'https://jor-test-api.vercel.app/api/get-temperature?simulatedError=true';

async function fetcher(endpoint) {
  const response = await fetch(endpoint);
  const json = await response.json();

  if (!json.ok) {
    throw json;
  }

  return json;
}

function App() {
  const { data, isLoading, error } = useSWR(ENDPOINT, fetcher);

  if (isLoading) {
    return <p>Loading…</p>;
  }

  if (error) {
    return <p>Something's gone wrong</p>;
  }

  return (
    <p>
      Current temperature:
      {typeof data?.temperature === 'number' && (
        <span className="temperature">
          {data.temperature}°C
        </span>
      )}
    </p>
  );
}

export default App;
```
