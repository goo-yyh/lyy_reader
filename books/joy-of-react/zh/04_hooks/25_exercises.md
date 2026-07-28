# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/07.03-fetch-exercises

## 书本搜索

假设我们正在建立一个Goodreads类型的网站,一个用户发现新书的地方. 我们的工作是执行搜索功能:

在下面的沙盒里 你会发现你有一个 `<SearchResult>` 准备用于显示结果的组件。 你的任务是把搜索表连接起来 以便从后端API中获取结果 已经提供了一个终点。

以下是请求/答复的例子:

```js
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

**Acceptance Criteria:**

这里面有很多事情要做!

- 提交表格应当向所供应的 API 端点提交请求,并经过
  
  搜索时间
  
  作为
  
  查询参数
  
  .
- 如果有搜索结果,我们应该在地图上画出
  
  <SearchResult>
  
  每个元素。
- 我们应该在搜索过程中展示"搜索"的文字.
- 在用户搜索之前,我们应该显示一个包含"欢迎到书搜索!"文本的段落.
- 如果有的话
  
  无
  
  匹配结果,我们应该显示一个包含“无结果”文本的段落。
- 如果 API 返回错误, 我们应该显示一个包含“ 出错! ” 文本的段落 。
  
  - 您可以通过路过模拟一个错误
    
    模拟错误=真
    
    作为查询参数。
- 控制台中不应有关键警告.

**You don't have to use SWR for this.** 在挂载上获取数据时, SWR 主要是有用的 。 在这种情况下,当用户进行搜索时,更容易使请求成为"按需".

> 如何测试
>
> 后端API有一个很小的样本库,大约有20本书. 大多数常见的搜索查询可能会返回0个结果.
>
> 以下是您可以使用的一些名词, 其中包含预期成果 #:
>
> - 第五届
>
>   - 1个结果
> - (单位:千美元)
>
>   - 18项成果
> - 贝基
>
>   - 4项成果
> - 哈啰
>
>   - 0个结果

```html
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

> 获取失败 ?
>
> 在向您提出请求时, 请避免在查询参数之前添加一条线索斜线 :
>
> ```js
> GET '/api/book-search/?searchTerm=winter'
> //                   ^ This little fella causes problems
> ```
>
> 问题是后端 API 将自动从 `/book-search/` 改为: `/book-search`,但CORS中间软件在重定向期间不会运行,因此请求会被拒绝.
>
> 未来我希望更新后端,以允许任一URL结构. 抱歉弄错了!

**Solution:**

> 视频跳过 。

> 编码 URL 参数
>
> 构建 URL 时 `fetch`越狱越好 `&` 和 `?`。否则,它们可能会改变URL的结构。
>
> 例如,如果用户搜索“红色、白色和皇家蓝色”,则该书的标题包括一个Ampersand(`&`),用于分离多个查询参数(例如. `searchTerm=hello&sort=publishedDate`). 为了保证搜索词不会打破我们的URL结构,我们要改变 `&` 进入它的UTF-8编码, `%26`.
>
> 我们可以利用内置功能来做到这一点, `encodeURIComponent`:
>
> ```js
> const searchTerm = encodeURIComponent('Red, White & Royal Blue');
> // → Red%2C%20White%20%26%20Royal%20Blue
> ```
>
> 当使用多个查询参数时,我们可以使用 `URLSearchParams` 构造器,它将处理编码,并同时以逻辑方式结合参数:
>
> ```js
> const params = new URLSearchParams({
>   searchTerm: 'Red, White & Royal Blue',
>   sort: 'publishedDate',
> });
> ```
>
> 下面的解决方案代码已经更新,以包含这个编码.

> 解决方案代码
>

>
> 在以上视频中,我探讨了两种可能的解决办法。 他们都在这里列出。
>
> **Option 1 — An “empty” status:**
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
>     const response = await fetch(url);
>     const json = await response.json();
>
>     if (json.ok) {
>       setSearchResults(json.results);
>       setStatus(
>         json.results.length > 0 ? 'success' : 'empty'
>       );
>     } else {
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
>           <button>Go!</button>
>         </form>
>       </header>
>
>       <main>
>         {status === 'idle' && (
>           <p>Welcome to book search!</p>
>         )}
>         {status === 'loading' && <p>Searching...</p>}
>         {status === 'error' && <p>Something went wrong!</p>}
>         {status === 'empty' && <p>No results</p>}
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
>
> **Option 2 — A “SearchResultList” component:**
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
>     const response = await fetch(url);
>     const json = await response.json();
>
>     if (json.ok) {
>       setSearchResults(json.results);
>       setStatus('success');
>     } else {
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
>           <button>Go!</button>
>         </form>
>       </header>
>
>       <main>
>         {status === 'idle' && (
>           <p>Welcome to book search!</p>
>         )}
>         {status === 'loading' && (
>           <p>Searching...</p>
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
>     return <p>No results</p>;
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
