# Fetch API

`fetch` 启动 HTTP 请求，并返回一个以 `Response` 为结果的 promise：

```js
const response = await fetch('/api/articles');
```

通常在响应头可用后，promise 就会 fulfilled。响应体是一条需要单独消费的流。

## 检查响应

无效 URL、网络失败、被 CORS 阻止或中止等情况会让 Fetch rejected。但服务器仅仅返回 `404` 或 `500`，并不会让它 rejected。

检查 `response.ok`；状态码位于 200 到 299 时，它为 true：

```js
async function getArticles() {
  const response = await fetch('/api/articles');

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}
```

`json`、`text`、`blob` 和 `arrayBuffer` 等方法会异步消费响应体。除非先克隆响应，否则一个 body 通常只能消费一次。

不要对 `204 No Content` 调用 `json()`。响应格式可能变化时，应检查状态和 `Content-Type`。

## 查询参数

使用 `URL` 和 `URLSearchParams` 编码用户输入：

```js
async function searchArticles({ query, page }) {
  const url = new URL('/api/search', window.location.origin);

  url.search = new URLSearchParams({
    query,
    page: String(page),
  });

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Search failed: ${response.status}`);
  }

  return response.json();
}
```

这样可以正确转义空格、`&` 和 `=` 等字符。

## 发送 JSON

指定方法、内容类型和序列化后的 body：

```js
async function createArticle(article) {
  const response = await fetch('/api/articles', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(article),
  });

  if (!response.ok) {
    throw new Error(`Create failed: ${response.status}`);
  }

  return response.json();
}
```

HTTP 传输的是字节，不是 JavaScript 对象。`JSON.stringify` 创建 JSON 文本，header 则告诉服务器如何解释它。

Fetch 默认发送同源凭据。跨域 cookie 需要 `credentials: 'include'`，还需要服务器提供显式允许凭据的 CORS header。身份验证和 CSRF 防护仍然是应用职责。

## 中止与超时行为

Fetch 没有一个通用的自动失败时长。应用需要取消时，应使用 `AbortController`：

```js
async function getWithTimeout(url, milliseconds) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => {
    controller.abort();
  }, milliseconds);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return await response.json();
  } finally {
    window.clearTimeout(timeoutId);
  }
}
```

中止会让 fetch rejected，因此当界面行为不同时，调用者应区分预期取消与网络错误。

## 可复用的 JSON 辅助函数

辅助函数可以集中处理状态检查和 body 解析：

```js
async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  const contentType =
    response.headers.get('content-type') ?? '';
  const normalizedContentType = contentType.toLowerCase();
  const hasBody = response.status !== 204;
  const isJson =
    normalizedContentType.includes('/json') ||
    normalizedContentType.includes('+json');

  let body = null;

  if (hasBody && isJson) {
    body = await response.json();
  } else if (hasBody) {
    body = await response.text();
  }

  if (!response.ok) {
    const error = new Error(
      `Request failed with status ${response.status}`
    );
    error.status = response.status;
    error.body = body;
    throw error;
  }

  return body;
}
```

应用代码可以使用带类型的错误 class，而不是给 `Error` 添加字段。应保留足够的响应上下文来显示有用信息，同时不能暴露秘密。

## 练习

使用 `requestJson` 实现 `updateProfile(userId, changes)`。向 `/api/users/:id` 发送 `PATCH` 请求，安全编码 ID，并发送 JSON。

## 解答

```js
async function updateProfile(userId, changes) {
  const encodedId = encodeURIComponent(userId);

  return requestJson(`/api/users/${encodedId}`, {
    method: 'PATCH',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(changes),
  });
}
```

编码可以保护路径结构，JSON 序列化和内容类型 header 则定义了请求表示。
