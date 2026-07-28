# 获取

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/17-fetch

数据比对是大多数数据的一大部分 React 应用。 我们经常有一堆数据 生活在某个地方的数据库里 我们需要从我们那里检索或更新 React 应用。 网络请求最直接的方法之一是使用Freach.

获取是网页平台的内置部分, 现代替代 clunky `XMLHttpRequest`它允许我们通过网络提出请求。

## 获取数据

让我们看看“你好世界”的例子,

```js
async function getData() {
  const response = await fetch('/api/data');
  const json = await response.json();

  // `json` is the raw data returned from the API
}
```

我们打电话来 `fetch` 与 API 端点, `/api/data`。获取是基于承诺的,因此这个表达式开始请求并产生承诺。

我们等待这个回应 `await`. `response` 是描述响应的对象。 它包括有关信头,状态代码的信息,以及其他类似网络的东西.

为了获得原始数据,我们呼叫 `response.json()`,它提供了任何服务器响应。

也许最令人困惑的是 `response.json()` *also* 产生一个承诺。 我们为什么需要 `await` 那个电话? 我们已经得到了回应!

事情是这样的:服务器可以"流"反应. 如果JSON有效载荷足够大,它可能分多个批次出现. 因此,尽管我们已经完成了对API终点的往返访问,但我们可能还没有得到充分的反应.

(实际上, `response.json()` 通常会立即解决 但我们需要 `await` (笑声)

## 请求选项

默认 `fetch` 将发送一个获取请求。 但如果我们想发送一个POST, 或者其他有效的HTTP方法呢?

我们可以具体提出第二个论点:

```js
async function submitData() {
  const response = await fetch('/api/data', {
    method: 'POST',
  });
  const json = await response.json();

  // `json` is the raw data returned from the API
}
```

第二个论点使我们能够具体提出各种有用的选择。 例如,我们可以指定这样的信头:

```js
async function submitData() {
  const response = await fetch('/api/data', {
    method: 'POST',
    headers: {
      'Authorization': 'bearer abc123',
    },
  });
  const json = await response.json();

  // `json` is the raw data returned from the API
}
```

## 查询和身体参数

在提出网络请求时,我们常常需要随附一些数据. 这一般是用查询参数(用于GET请求)或机体参数(用于POST/PUT/PATCH/DELETE请求)完成的.

对于查询参数,我们可以在 URL 中直接指定:

```js
async function search({ name, city }) {
  const url = `/api/search?name=${name}&city=${city}`;

  const response = await fetch(url);
  const json = await response.json();
}
```

查询参数总是从问号开始(`?`),而密钥/值配对则用安眠药分离(`&`).

对于人体抛物,我们可以将它们包括在取物选项中:

```js
async function login({ username, password }) {
  const response = await fetch(`/api/login`, {
    method: 'POST',
    body: JSON.stringify({
      username,
      password,
    }),
  });

  const json = await response.json();
}
```

我们首先需要将数据字符串化,因为我们只能通过网络发送字符串,而不是对象或阵列. `JSON.stringify` 将其变为字符串,后端服务器可以使用 `JSON.parse` 将其转换为对象。
