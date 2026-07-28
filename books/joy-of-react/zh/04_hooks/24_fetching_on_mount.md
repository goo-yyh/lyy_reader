# 在挂载中获取

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/07.02-fetching-on-mount

在上一节课中,我们看到如何针对一个事件提出网络请求,就像提交表格一样. 但是如果我们需要 获取数据 充斥 *initial* 风景?

例如,让我们假设我们正在建立一个天气应用软件. 我们要向用户显示当前温度所在区域:

![Screenshot showing that the current temperature is 15 degrees celsius](../../images/04_hooks_24_01_screenshot_showing_that_the_current_temperature_is_15_degrees_celsius.png)

我们要显示温度 *immediately*,当组件上架时。

**This is a surprisingly thorny problem.** 这似乎有点不同, 继续 *mount* 而不是获取上 *event*但它打开了一大罐蠕虫。

首先,人类基因组学很棘手。 为了上山 我们一般会使用 `useEffect` 钩子,但有的用Aync/await 在一个效果(覆盖在一种 [upcoming lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/07.04-async-await)).

而且,如果我们想以稳健,生产准备的方式解决这个问题, *all sorts* 需要我们关切的一些问题,包括:

- 缓存
  
  反应可以被整个应用程序的多个组件重用。
- 重新调整
  
  数据不会变得太僵硬

这是一个兔子洞 我们可以迷路几天。

因此,使用工具帮助这些东西成为了社区的标准. 那个 [React docs](https://react.dev/learn/synchronizing-with-effects),* 例如,建议使用类似 [React Query](https://tanstack.com/query/v4/?from=reactQueryV3&original=https://react-query-v3.tanstack.com/) 或 [SWR](https://swr.vercel.app/)事实上,在这个课程平台上,我用SWR来解决所有这些难题!

![Screenshot of the SWR homepage](../../images/04_hooks_24_02_screenshot_of_the_swr_homepage.png)

让我们看看它是如何工作的。

## 介绍给 SWR

这是MVP吗? 执行。 随便摸摸看 我们再看看下面的工作方式

```html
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

> 什么语法?
>
> 此代码使用 **optional chaining operator** (`?.`). 你可以从我这里学到更多 [“Operator Lookup” tool](https://www.joshwcomeau.com/operator-lookup?match=optional-chaining).

我们来查查密码:

视频摘要

在2号线上,我们输入 `useSWR` 来自库的函数 :

```jsx
import useSWR from 'swr';
```

这个是 [custom hook](https://courses.joshwcomeau.com/joy-of-react/03-hooks/06-custom-hooks)我认为,这是 *super cool*我们可以从本质上"借"他们的解决方案,并用一行代码执行它,从团队花费的数百/数千小时开发,战斗测试,以及在其中的延展中受益.

我们这样使用它:

```jsx
const { data, error } = useSWR(ENDPOINT, fetcher);
```

那个 `useSWR` 钩子需要两样东西:

1. 一个独特的密钥, 典型的终点 您想要请求
2. 获取器函数

人们觉得,像SWR这样的图书馆 实际上是对我们网络的要求, **but this is a misconception.** 不管我们是否使用这样的图书馆,我们仍然是用手写取号的。 图书馆是 *agnostic* 在数据对比方面。 SWR决定何时执行请求,以及如何处理结果.

获取器功能如下:

```jsx
async function fetcher(endpoint) {
  const response = await fetch(endpoint);
  const json = await response.json();

  return json;
}
```

不管我们从我们那里回来 `fetcher` 函数将设置为 `data` 内置的变量。 在这种情况下, `json` 等于:

```json
{
  "ok": true,
  "temperature": -19
}
```

("温"为随机值.

在我们 `App` 组件,我们提取 `data` 和 `error` 从 `useSWR`,我们在渲染时使用这些变量。 若为 `data` 它意味着请求已经解决了 我们可以用它来显示温度

何时 `useSWR` 调用我们的获取器函数, 它提供作为第 1 参数的密钥 。 举例来说,这看起来很傻, 当我们可以使用 `ENDPOINT` 但这个想法是 *fetcher functions are meant to be generic*我可以定义一个 `fetcher` 函数在“ helpers.js”文件中并用于 **every** 在应用程序中挂载网络请求。

现在,这似乎是一个很大的麻烦。 如果我们仍然是提出网络请求的人,这个工具能提供什么好处?

一个好处是“重新确认”。 在名字里是正确的, SWR代表 Stale While Revalidate。

网络请求将在挂载时立即提出,以获取原始值,但将会 *repeated* 在某些战略时期, 使价值永远不会变得太陈旧。

例如,假设我们切换标签,我们花一些时间在另一个标签上. 当用户返回时, `useSWR` 将自动重复网络请求,以获取新值,让用户看到最新的温度。

这叫做 *revalidating*。如果数值已经改变,将立即替换旧值。

然而,虽然这一请求尚待处理,但我们继续显示出旧的价值。 **The stale value is shown while revalidating.**

这种行为是习惯性的,所以我们可以调整它,满足我们的确切需要。 还有一些其他好处(如缓冲)。

> 视频跳过 。

## 装入和错误状态

上面的MVP不包括加载或错误状态. 让我们看看如何与SWR一起执行.

### 正在装入

除提供 `data` 数值, `useSWR` 钩子还告诉我们请求是否正在装入 。 我们可以拔出 `isLoading` 键 :

```jsx
const { data, isLoading } = useSWR(ENDPOINT, fetcher);
```

`isLoading` 是一个布尔值。 初始值为 `true`它翻转到 `false` 一旦获取请求完成。

我们可以使用这个值 有条件地使装入UI像这样:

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

### 错误

为了模拟错误,我们可以在 `ENDPOINT`:

```jsx
const ENDPOINT =
  'https://jor-test-api.vercel.app/api/get-temperature?simulatedError=true';
```

这将使服务器返回500 [status code 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/18-http-status-codes),而不是200个。 它还将归还以下JSON:

```jsx
{
  "error": "This request returns an error, because the “simulatedError” query parameter was specified."
}
```

然而,对水资源小组委员会来说,这些事情都不足以将这一点标为错误。

**Remember: we manage the network request!** 我们 `fetcher` 函数负责检索数据,并将其传送给 SWR。 如果我们想把这算作一个错误,我们需要抛出它:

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

有了这个改变, `data` 将被取消定义, `error` 将是我们从服务器上得到的物体。

> 扔东西?
>
> 这是传统的 JavaScript 投出一个 `Error`,像这样:
>
> ```jsx
> if (!json.ok) {
>   throw new Error('Some sort of error message');
> }
> ```
>
> 然而,在与SWR合作时,我宁愿扔出JSON对象.
>
> ```jsx
> if (!json.ok) {
>   throw json;
> }
> ```
>
> 这同样有效 这意味着 `error` 将是一个对象而不是一个 `Error` 举个例子 这样做比较容易,因为我可以访问与错误有关的数据。

最终执行如下,加载和错误表示:

```html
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
