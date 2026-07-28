# 绘制请求时间线

把工作放到时间线上，加载性能就更容易理解。下面比较三种渲染含有慢商品查询页面的方法。

## 三种流程

### 阻塞式服务器渲染

```text
request
  -> query data
  -> render all HTML
  -> send response
  -> download client JavaScript
  -> hydrate interactive components
```

初始 HTML 包含数据，但在慢查询和完整渲染结束前，浏览器看不到有用内容。

### 客户端数据获取

```text
request
  -> render and send shell
  -> download JavaScript
  -> hydrate
  -> request data from browser
  -> render results
```

外壳很早到达，但数据请求开始得更晚。如果浏览器必须先下载并执行 JavaScript，就会产生瀑布。

### 流式服务器渲染

```text
request
  ├─> render and send shell plus fallback
  └─> query data -> render boundary -> stream result
browser
  -> paints shell
  -> hydrates available Client Components
  -> inserts streamed boundary when it arrives
```

数据查询与浏览器工作重叠。服务器渐进发送同一个响应，初始数据无需再由客户端发起第二个请求。

## 比较取舍

| 策略 | 尽早提供可用外壳 | 初始数据位于服务器响应中 | 发起数据请求前必须完成 hydration |
| --- | --- | --- | --- |
| 阻塞式服务器渲染 | 否 | 是 | 否 |
| 客户端获取 | 是 | 否 | 通常是 |
| 流式服务器渲染 | 是 | 是，在后续分块中 | 否 |

流式传输不会让数据库变快。它减少的是数据库工作阻塞无关界面的时间。

## 避免服务器瀑布

只有独立工作能够独立开始时，Suspense 边界才有帮助。下面是顺序执行：

```ts
const profile = await getProfile(id);
const activity = await getActivity(id);
```

应先启动两个请求，再等待：

```ts
const profilePromise = getProfile(id);
const activityPromise = getActivity(id);

const [profile, activity] = await Promise.all([
  profilePromise,
  activityPromise,
]);
```

也可以把独立异步组件放在并列的 Suspense 边界后面，让 React 和框架分别调度。

多个组件需要同一个请求级结果时，使用 `React.cache`。并行启动同一个数据库查询两次，仍然是重复工作。

## 测量正确的事件

至少记录：

- **TTFB：**第一个响应字节到达的时间。
- **FCP：**第一段内容绘制的时间。
- **LCP：**最大的主要元素绘制的时间。
- **INP：**用户交互响应性。
- 服务器查询和渲染耗时。
- 每个流式边界的到达时间。

应在真实延迟下测试生产构建。开发工具、本地数据库、热缓存和本机环回网络都可能隐藏实际关键路径。

还要测试基础设施。缓冲响应的代理或适配器，会把流式时间线重新压缩成一个阻塞式响应。
