# 练习

## 图书搜索

假设我们正在开发一个类似 Goodreads 的图书发现网站，现在要实现搜索功能。

项目已经提供了用于展示单条结果的 `<SearchResult>` 组件。请把搜索表单接入后端 API，取得结果并渲染出来。

下面是一组请求与响应示例：

```text
// REQUEST:
GET '/api/book-search?searchTerm=winter'

// RESPONSE:
{
  "ok": true,
  "results": [
    {
      "isbn": "1234567890123",
      "name": "Winter's Orbit",
      "author": "Everina Maxwell",
      "coverSrc": "/image-path/cover.png",
      "abstract": "While the Iskat Empire has long dominated the system…"
    }
  ]
}
```

**验收标准：**

- 提交表单时，向给定 API 发起 GET 请求，并通过 `searchTerm` 查询参数传递关键词。
- 如果存在搜索结果，遍历结果，为每本书渲染一个 `<SearchResult>`。
- 搜索进行期间显示文本 “Searching…”。
- 用户尚未搜索时，显示包含 “Welcome to Book Search!” 的段落。
- 没有匹配结果时，显示包含 “No Results” 的段落。
- API 返回错误时，显示包含 “Something went wrong!” 的段落。

  - 可以添加 `simulatedError=true` 查询参数来模拟错误。
- 控制台中不应出现缺少 key 的警告。

这个场景不必使用 SWR。SWR 更适合管理挂载取数，而这里的请求由用户提交搜索这一事件触发，直接在事件处理函数中按需请求会更清楚。

> 测试数据
>
> 后端只有大约 20 本书，大多数常见关键词可能找不到结果。可以用下面几组数据验证各分支：
>
> - `fifth` — 1 条结果
> - `a` — 18 条结果
> - `becky` — 4 条结果
> - `hello` — 0 条结果

起始代码如下：

```jsx
import React from 'react';

import TextInput from './TextInput.js';
import SearchResult from './SearchResult.js';

/*
  API INSTRUCTIONS

  This endpoint expects a GET request,
  with a query parameter of `searchTerm`.
  Eg. `/api/book-search?searchTerm=winter`

  To simulate an error, attach the following
  query parameter: `simulatedError=true`

  To test the results, here are some suggested
  search terms:

    • `fifth` — 1 result
    • `a` — 18 results
    • `becky` — 4 results
    • `hello` — 0 results
*/

const ENDPOINT =
  'https://jor-test-api.vercel.app/api/book-search';

function App() {
  const [
    searchTerm,
    setSearchTerm,
  ] = React.useState('');
  const [
    searchResults,
    setSearchResults,
  ] = React.useState(null);

  return (
    <>
      <header>
        <form>
          <TextInput
            required={true}
            label="Search"
            placeholder="The Fifth Season"
            value={searchTerm}
            onChange={(event) => {
              setSearchTerm(event.target.value);
            }}
          />
          <button>Go!</button>
        </form>
      </header>

      <main>
        <div className="search-results">
          <h2>Search Results:</h2>
          {/*
            Here's an example of the element
            we want to render:
          */}
          <SearchResult result={EXAMPLE} />
        </div>
      </main>
    </>
  );
}

const EXAMPLE = {
  isbn: '9781473621442',
  name: 'A Closed and Common Orbit',
  author: 'Becky Chambers',
  coverSrc: 'https://sandpack-bundler.vercel.app/img/book-covers/common-orbit.jpg',
  abstract:
    "Lovelace was once merely a ship's artificial intelligence. When she wakes up in an new body, following a total system shut-down and reboot, she has no memory of what came before. As Lovelace learns to negotiate the universe and discover who she is, she makes friends with Pepper, an excitable engineer, who's determined to help her learn and grow.",
};

export default App;
```

> 出现 “Failed to fetch” 时
>
> 拼接请求地址时，不要在查询参数前多加一个尾部斜杠：
>
> ```text
> GET '/api/book-search/?searchTerm=winter'
> //                   ^ This little fella causes problems
> ```
>
> 该后端会把 `/book-search/` 重定向到 `/book-search`，但重定向响应没有经过 CORS 中间件，因此浏览器会拒绝请求。应直接使用无尾部斜杠的接口地址。

**参考答案：**

> 对 URL 参数编码
>
> 为 `fetch` 构造 URL 时，应正确编码 `&`、`?` 等特殊字符，否则用户输入可能被解析成 URL 结构的一部分。
>
> 例如，书名 “Red, White & Royal Blue” 中包含 `&`。这个字符通常用于分隔查询参数，例如 `searchTerm=hello&sort=publishedDate`。为了让它继续属于搜索词，应把它编码为 `%26`。
>
> 单个值可以使用内置的 `encodeURIComponent`：
>
> ```js
> const searchTerm = encodeURIComponent('Red, White & Royal Blue');
> // → Red%2C%20White%20%26%20Royal%20Blue
> ```
>
> 查询参数较多时，可以使用 `URLSearchParams`。它会负责编码，并按正确格式组合多个参数：
>
> ```js
> const params = new URLSearchParams({
>   searchTerm: 'Red, White & Royal Blue',
>   sort: 'publishedDate',
> });
> ```
>
> 下面的两种答案都对搜索词进行了编码。

两种实现采用了不同方式表示“没有结果”。

> **方案一：单独使用 `empty` 状态**
>
> ```jsx
> import React from 'react';
>
> import TextInput from './TextInput.js';
> import SearchResult from './SearchResult.js';
>
> const ENDPOINT =
>   'https://jor-test-api.vercel.app/api/book-search';
>
> function App() {
>   const [searchTerm, setSearchTerm] = React.useState('');
>   const [searchResults, setSearchResults] =
>     React.useState(null);
>
>   // idle | loading | success | error | empty
>   const [status, setStatus] = React.useState('idle');
>
>   async function handleSearch(event) {
>     event.preventDefault();
>
>     setStatus('loading');
>
>     const url = `${ENDPOINT}?searchTerm=${encodeURIComponent(
>       searchTerm
>     )}`;
>     try {
>       const response = await fetch(url);
>       const json = await response.json();
>
>       if (!response.ok || !json.ok) {
>         setStatus('error');
>         return;
>       }
>
>       setSearchResults(json.results);
>       setStatus(
>         json.results.length > 0 ? 'success' : 'empty'
>       );
>     } catch (error) {
>       setStatus('error');
>     }
>   }
>
>   return (
>     <>
>       <header>
>         <form onSubmit={handleSearch}>
>           <TextInput
>             required={true}
>             label="Search"
>             placeholder="The Fifth Season"
>             value={searchTerm}
>             onChange={(event) => {
>               setSearchTerm(event.target.value);
>             }}
>           />
>           <button disabled={status === 'loading'}>
>             Go!
>           </button>
>         </form>
>       </header>
>
>       <main>
>         {status === 'idle' && (
>           <p>Welcome to Book Search!</p>
>         )}
>         {status === 'loading' && <p>Searching…</p>}
>         {status === 'error' && <p>Something went wrong!</p>}
>         {status === 'empty' && <p>No Results</p>}
>         {status === 'success' && (
>           <div className="search-results">
>             <h2>Search Results:</h2>
>             {searchResults?.map((result) => (
>               <SearchResult
>                 key={result.isbn}
>                 result={result}
>               />
>             ))}
>           </div>
>         )}
>       </main>
>     </>
>   );
> }
>
> export default App;
> ```

这里把无结果建模为独立的 `empty` 状态，因此渲染分支一目了然。

> **方案二：提取 `SearchResultList` 组件**
>
> ```jsx
> import React from 'react';
>
> import TextInput from './TextInput.js';
> import SearchResult from './SearchResult.js';
>
> const ENDPOINT =
>   'https://jor-test-api.vercel.app/api/book-search';
>
> function App() {
>   const [searchTerm, setSearchTerm] =
>     React.useState('');
>   const [searchResults, setSearchResults] =
>     React.useState(null);
>
>   // idle | loading | success | error
>   const [status, setStatus] =
>     React.useState('idle');
>
>   async function handleSearch(event) {
>     event.preventDefault();
>
>     setStatus('loading');
>
>     const url = `${ENDPOINT}?searchTerm=${encodeURIComponent(
>       searchTerm
>     )}`;
>     try {
>       const response = await fetch(url);
>       const json = await response.json();
>
>       if (!response.ok || !json.ok) {
>         setStatus('error');
>         return;
>       }
>
>       setSearchResults(json.results);
>       setStatus('success');
>     } catch (error) {
>       setStatus('error');
>     }
>   }
>
>   return (
>     <>
>       <header>
>         <form onSubmit={handleSearch}>
>           <TextInput
>             required={true}
>             label="Search"
>             placeholder="The Fifth Season"
>             value={searchTerm}
>             onChange={(event) => {
>               setSearchTerm(
>                 event.target.value
>               );
>             }}
>           />
>           <button disabled={status === 'loading'}>
>             Go!
>           </button>
>         </form>
>       </header>
>
>       <main>
>         {status === 'idle' && (
>           <p>Welcome to Book Search!</p>
>         )}
>         {status === 'loading' && (
>           <p>Searching…</p>
>         )}
>         {status === 'error' && (
>           <p>Something went wrong!</p>
>         )}
>         {status === 'success' && (
>           <SearchResultList
>             searchResults={searchResults}
>           />
>         )}
>       </main>
>     </>
>   );
> }
>
> function SearchResultList({ searchResults }) {
>   if (searchResults.length === 0) {
>     return <p>No Results</p>;
>   }
>
>   return (
>     <div className="search-results">
>       <h2>Search Results:</h2>
>       {searchResults.map((result) => (
>         <SearchResult
>           key={result.isbn}
>           result={result}
>         />
>       ))}
>     </div>
>   );
> }
>
> export default App;
> ```

第二种方案不增加 `empty` 状态，而是让 `SearchResultList` 根据数组长度决定显示空状态还是结果列表。两种建模都有效：前者把所有请求状态集中在 `status` 中，后者把与结果列表有关的分支封装进专用组件。
