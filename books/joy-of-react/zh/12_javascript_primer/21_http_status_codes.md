# HTTP 状态码

HTTP 响应状态会表达请求结果：

```js
const response = await fetch('/api/articles/a1');

console.log(response.status);
console.log(response.ok);
```

200–299 范围内的 `response.ok` 为 true。代码仍然需要理解重要的单个状态，因为成功响应也可能有不同的 body 规则。

## 状态类别

| 范围 | 含义 |
| --- | --- |
| 100–199 | 信息性响应 |
| 200–299 | 成功 |
| 300–399 | 重定向 |
| 400–499 | 客户端请求问题 |
| 500–599 | 服务端失败 |

类别提供宽泛含义，单个状态码则提供具体契约。

## 常见成功状态

- `200 OK`：操作成功，通常包含一份表示。
- `201 Created`：资源已创建；响应可能通过 `Location` 提供其 URL。
- `202 Accepted`：处理已被接受，但不一定已经完成。
- `204 No Content`：操作成功，但没有响应体。

对 204 响应调用 `response.json()` 会失败，因为没有 JSON 文档可供解析。

## 重定向状态

- `301 Moved Permanently` 和 `308 Permanent Redirect` 表示永久移动。
- `302 Found` 和 `307 Temporary Redirect` 表示临时重定向。
- `303 See Other` 指示客户端用 `GET` 获取另一个资源，常见于 POST 之后。

Fetch 默认跟随重定向。在 Fetch 和 CORS 规则允许的范围内，`response.redirected` 和 `response.url` 可以揭示最终响应。

## 常见客户端错误状态

- `400 Bad Request`：请求格式错误或无效。
- `401 Unauthorized`：身份验证缺失或无效。
- `403 Forbidden`：服务器理解该身份，但拒绝访问。
- `404 Not Found`：目标资源不存在，或被有意隐藏。
- `409 Conflict`：请求与当前资源状态冲突。
- `422 Unprocessable Content`：语法可以理解，但语义验证失败。
- `429 Too Many Requests`：客户端超过速率限制。

尽管历史名称是 `401 Unauthorized`，它实际表示身份验证问题。`403` 才是常见的授权拒绝。

## 常见服务端错误状态

- `500 Internal Server Error`：意外的服务端失败。
- `502 Bad Gateway`：中间层从上游收到了无效响应。
- `503 Service Unavailable`：临时过载或维护。
- `504 Gateway Timeout`：中间层未能及时收到上游响应。

客户端代码不应暴露服务端内部细节。应安全记录诊断上下文，并向用户显示可操作且不敏感的消息。

## 把状态映射为行为

不要以相同方式处理所有非 2xx 响应：

```js
async function loadArticle(id) {
  const response = await fetch(
    `/api/articles/${encodeURIComponent(id)}`
  );

  if (response.status === 404) {
    return { kind: 'not-found' };
  }

  if (response.status === 401) {
    return { kind: 'sign-in-required' };
  }

  if (!response.ok) {
    throw new Error(`Unexpected status: ${response.status}`);
  }

  return {
    kind: 'success',
    article: await response.json(),
  };
}
```

只有方法和失败类型允许安全重试时才重试。`429` 和 `503` 可能包含 `Retry-After`。应使用有上限且带抖动的指数退避，尊重取消，也不要自动重放结果不确定的非幂等请求。

## 练习

为以下情况选择合适的界面行为：

1. 创建文章后得到 `201`。
2. 删除文章后得到 `204`。
3. 加载私有设置时得到 `401`。
4. 已登录用户打开管理页面时得到 `403`。
5. 提交表单后得到 `422`。
6. 加载公开 feed 时得到 `503`。

## 解答

1. 把创建视为成功，并使用返回的表示或 `Location`。
2. 把删除视为成功，不要解析 body。
3. 要求用户进行身份验证，同时保留安全的返回目标。
4. 显示拒绝访问状态；再次登录不一定会获得所需角色。
5. 显示响应中经过验证的字段错误或表单错误。
6. 显示临时失败状态并提供可控重试；存在 `Retry-After` 时应遵循它。

状态处理属于 API 契约。应使用真实响应 body 和 header 进行测试，而不能只依赖数字类别。
