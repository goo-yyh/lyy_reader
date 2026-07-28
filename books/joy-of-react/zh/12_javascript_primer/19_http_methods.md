# HTTP 方法

HTTP 请求把目标 URI 与表达请求语义的方法组合在一起。服务器定义资源行为，但标准方法含义可以让浏览器、缓存、代理和客户端做出安全决策。

## 常用方法

### `GET` 与 `HEAD`

`GET` 请求资源的一份表示：

```http
GET /api/articles?tag=javascript
```

`HEAD` 请求与 `GET` 相同的响应元数据，但不包含响应体。两者都是**安全方法**：客户端没有请求改变状态。它们也都是幂等的。

GET 请求内容没有普遍定义的语义，浏览器 Fetch API 也会拒绝为 `GET` 或 `HEAD` 设置 body。普通搜索输入应放在经过编码的查询字符串中。

### `POST`

`POST` 要求资源处理随请求携带的内容。它通常用来创建下级资源或执行某项动作：

```http
POST /api/articles
Content-Type: application/json

{"title":"Module semantics"}
```

POST 既不安全，也不天然幂等。除非 API 提供幂等保证，否则重复创建请求可能创建重复记录。

### `PUT`

`PUT` 使用随请求提供的表示创建或替换目标资源状态：

```http
PUT /api/articles/a1
Content-Type: application/json

{"title":"Updated title","body":"Complete body"}
```

PUT 是幂等的：重复发送相同请求，其预期效果与只发送一次相同。

### `PATCH`

`PATCH` 会根据 API 定义的格式应用部分修改：

```http
PATCH /api/articles/a1
Content-Type: application/json

{"title":"Updated title"}
```

PATCH 不保证幂等。某种 patch 格式或端点可以定义幂等行为，但客户端不应擅自假设。

### `DELETE`

`DELETE` 要求服务器删除目标资源的关联：

```http
DELETE /api/articles/a1
```

按照规范，DELETE 是幂等的，即使第一次和之后的响应可能不同。重复请求不应产生更多预期副作用。

## 安全性与幂等性

- **安全方法**请求只读语义。`GET`、`HEAD` 和 `OPTIONS` 都是安全方法。
- **幂等方法**重复执行时，对服务器的预期效果与执行一次相同。安全方法、`PUT` 和 `DELETE` 都是幂等的。

这些性质描述的是请求语义，而不是所有附带效果。服务器仍然可以记录安全请求的日志。

幂等操作通常更适合自动重试。对于结果不确定的网络失败，不要重试非幂等请求，除非 API 提供幂等键或其他去重机制。

## 带内容的查询请求

HTTP 可以扩展。2026 年标准化的 [QUERY 方法](https://www.rfc-editor.org/rfc/rfc10008.html)定义了一种安全且幂等、把查询输入放在请求内容中的查询。生态和服务器支持可能滞后，跨域浏览器请求也可能触发 CORS 预检。应遵循 API 契约，不要假设所有服务器都支持它。

## 面向资源的路由

方法让同一条资源路径可以暴露相关操作：

```text
GET    /api/articles/a1
PUT    /api/articles/a1
PATCH  /api/articles/a1
DELETE /api/articles/a1
```

方法本身不会强制实现某种行为。授权、验证、并发控制和响应状态仍然是服务器职责。

## 练习

选择符合惯例的方法，并说明它是否幂等：

1. 读取文章 `a1`。
2. 在 `/api/articles` 下创建一篇新文章。
3. 用完整表示替换文章 `a1`。
4. 只修改它的标题。
5. 删除文章 `a1`。

## 解答

1. `GET /api/articles/a1`——安全且幂等。
2. `POST /api/articles`——通常不幂等。
3. `PUT /api/articles/a1`——幂等。
4. `PATCH /api/articles/a1`——不保证幂等。
5. `DELETE /api/articles/a1`——幂等。

API 契约仍然具有最高权威。服务器可以暴露不同方法，但违反标准语义会降低互操作性，让缓存或重试更难推理。
