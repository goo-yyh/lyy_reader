# Exercises

## Book search

Suppose we're building a Goodreads-type site, a place for users to discover new books. Our job is to implement a search feature:

The starter code includes a `<SearchResult>` component for displaying each result. Wire the search form to the supplied backend endpoint.

Here's an example request/response:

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

**Acceptance Criteria:**

There's quite a bit to do in this one!

- Submitting the form should make a GET request to the supplied API endpoint, passing along `searchTerm` as a query parameter.
- If there are search results, we should map over them, rendering a `<SearchResult>` element for each one.
- We should show the text "Searching…" while the search is in progress.
- Before the user has searched, we should show a paragraph containing the text "Welcome to Book Search!"
- If there are no matching results, we should show a paragraph containing the text "No Results".
- If the API returns an error, we should show a paragraph containing the text "Something went wrong!".

  - You can simulate an error by passing simulatedError=true as a query parameter.
- There should be no key warnings in the console.

**You don't have to use SWR for this.** SWR is primarily useful when fetching data on mount. In this case, it's easier to make the request "on-demand", when the user performs a search.

> How to test
>
> The backend API has a very small sample library of about 20 books. Most common search queries will likely return 0 results.
>
> Here are some terms you can use, with the expected # of results:
>
> - fifth — 1 result
> - a — 18 results
> - becky — 4 results
> - hello — 0 results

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

> Failed to fetch?
>
> When making your request, make sure to avoid adding a trailing slash before the query parameters:
>
> ```text
> GET '/api/book-search/?searchTerm=winter'
> //                   ^ This little fella causes problems
> ```
>
> The issue is that the backend API will automatically redirect from `/book-search/` to `/book-search`, but the CORS middleware won’t run during that redirect, and so the request will be rejected.
>
> In the future I hope to update the backend to allow for either URL structure. Sorry for any confusion!

**Solution:**

> Encoding URL parameters
>
> When constructing URLs for `fetch`, it’s a good practice to escape characters like `&` and `?`. Otherwise, they could change the structure of the URL.
>
> For example, if the user searches for “Red, White & Royal Blue”, that book title includes an ampersand (`&`), which is used to separate multiple query parameters (eg. `searchTerm=hello&sort=publishedDate`). To ensure that the search term doesn’t break the structure of our URL, we want to transform `&` into its UTF-8 encoding, `%26`.
>
> We can do this using the built-in function, `encodeURIComponent`:
>
> ```js
> const searchTerm = encodeURIComponent('Red, White & Royal Blue');
> // → Red%2C%20White%20%26%20Royal%20Blue
> ```
>
> When working with multiple query parameters, we can use the `URLSearchParams` constructor, which will handle the encoding and also combine the parameters in a logical way:
>
> ```js
> const params = new URLSearchParams({
>   searchTerm: 'Red, White & Royal Blue',
>   sort: 'publishedDate',
> });
> ```
>
> The solution code below has been updated to include this encoding.

> The two solutions below model the “no results” state in different ways.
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
