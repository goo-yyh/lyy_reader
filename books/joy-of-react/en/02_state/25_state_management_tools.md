# State Management Tools

Should an application use Redux or manage shared state with React's built-in APIs? There is no universal answer. The decision depends on what owns the data, how updates are coordinated, and which debugging or caching guarantees the product needs.

This section explains Redux's role, separates client state from server state, and provides a model for choosing the smallest suitable tool.

## Some background info

In the early days of React, it was expected that React would only be *one piece* of your front-end stack. The best practice was to combine React with something like Flux, Redux, or MobX.

Specifically, the idea was to use React for *local state*, and a tool like Redux for *global state*.

"Local state" is state that is only needed in one particular part of the application. Most of the examples we've seen in this module have been local state. Things like how many times you've clicked the toonie, or what the current value is of a controlled text input.

"Global state", on the other hand, is for broader things. For example, data about the currently-logged-in user. Or maybe the currently-selected color theme (dark/light). A single piece of global state might be used in a dozen different corners of the application.

(The line between these two categories can be blurry; it's more of a spectrum than a binary choice.)

The thinking was that React state was well-suited for small, simple pieces of local state, but it wasn't powerful or flexible enough for global state. It was too difficult to move a state variable across the application, and it was hard to orchestrate complex state changes.

From ~2014-2016, a number of packages were competing to be the "global state" partner for React. In the end, the undisputed champion was [Redux](https://redux.js.org/).

### Intro to Redux

It's difficult to describe Redux without going on a *huge* tangent, but I'll do my best to summarize it quickly.

In Redux, our global state is represented as a single object that floats outside our React application. This state can't be directly edited; instead, Redux listens for "actions", events that signify that something's happening in our application.

All of the actions are meticulously logged by Redux, and can almost be read like a story to understand what's going on in our application. For example, the log for an e-commerce app might look like this:

- User logs in
- User submits search form
- Search results received from server
- User clicks on "Page 2" of search results
- Search results received from server
- User adds "Hello Kitty Coffee Machine" item to cart

Each of these actions fires through Redux, and we can write some code that controls how these actions should affect the state. For example, here's how we might process that last "add item to cart" action:

```js
// This isn't *exactly* how code looks in Redux,
// but the core idea is the same:
function addItemToCart(state, action) {
  const nextState = [
    // All of the current items in our cart...
    ...state,
    // ...and this one new item:
    {
      id: action.item.id,
      quantity: action.quantity,
    }
  ];

  return nextState;
}
```

Like in React, state updates in Redux are immutable. In fact, Redux state has a lot in common with React state! But Redux gives us additional super-powers.

The Redux devtools, for example, has a feature known as "time-travel debugging". We can step through Redux's meticulous log of actions and inspect the UI at each moment in time, rewinding and pausing. Redux is the *ultimate* detective tool when it comes to debugging.

And Redux is incredibly customizable. It offers a bunch of additional APIs, like middleware and store enhancers, to extend what Redux does out-of-the-box. As a result, there is a rich ecosystem of Redux add-ons, tools that make Redux even more powerful.

**But all of this power and flexibility comes at a cost:** there's a significant amount of friction when using Redux. Everything takes a bit longer and requires a bit more code, because you have to scaffold out a bunch of stuff. The #1 complaint about Redux is that there's "too much boilerplate".

It also has a pretty steep learning curve. Redux leans heavily on functional programming principles that take a while to wrap your mind around.

### Relevance in modern React

Redux is still useful, but it is no longer a default requirement for every React application. React's built-in state, reducer, and context APIs cover many local and moderately shared-state needs. Redux becomes valuable when an application benefits from centralized client state, event-style updates, predictable reducer logic, middleware, or the Redux DevTools.

The decision should follow the application's state model, not Redux's popularity. A small site, a client-heavy editor, and a server-data dashboard have different constraints and should not automatically use the same state tool.

## Application types

As a decision aid, web applications can be viewed along three broad categories:

![A 3-column diagram showing types of applications. Each category is discussed below](../../images/02_state_25_03_a_3_column_diagram_showing_types_of_applications_each_category_is_discussed_belo.png)

### 1. Not much state

This first category includes most things we'd call "websites". Static sites, news websites, and blogs all fit into this category.

These applications may still contain dynamic widgets and substantial *local* state, but their shared client state is usually limited.

### 2. Mostly client state

This category is mostly "things that used to be desktop applications". Photoshop, video editors, and word processors all fit into this category.

In this category, there's a lot of complex global state. We're doing a lot of state manipulation *in the browser*. We may still save the result "in the cloud" rather than on the user's device, but they're fundamentally client-heavy applications.

### 3. Mostly server state

In this final category, we have web applications that work primarily with *server* state.

An analytics dashboard is a clear example:

![a generic analytics dashboard, showing traffic analytics](../../images/02_state_25_04_a_generic_analytics_dashboard_showing_traffic_analytics.png)

We have a bunch of complex data in a database, and our app fetches that data and presents it to the user. These applications are essentially interfaces that let users read and manipulate data that lives in a database somewhere.

This is a broad category. Most CRUD apps fit into it, including most SaaS applications, social networks, search engines, e-commerce sites, etc.

Alright, now that we've defined these categories, let's talk about why they matter.

## The right tool for the job

These categories matter because they create different state-management problems.

- Mostly static sites often need only local React state and a small amount of context.
- Client-heavy applications may benefit from Redux when many features coordinate over complex state and a traceable event log is valuable.
- Server-heavy applications primarily need a data-fetching and cache layer. Their hardest problems usually include:

  - Fetching the right data at the right time.
  - Revalidating stale data.
  - Caching data so multiple components do not repeat requests unnecessarily.
  - Coordinating optimistic updates and mutation errors.
  - Pagination and request deduplication.

Purpose-built options include [RTK Query](https://redux-toolkit.js.org/rtk-query/overview), [TanStack Query](https://tanstack.com/query/latest), [SWR](https://swr.vercel.app/), and GraphQL clients such as [Apollo](https://www.apollographql.com/). They can coexist with local React state; choosing one does not require putting every UI value into a global store.

Start with the smallest model that clearly owns each piece of state. Add Redux or another state library when concrete coordination, debugging, or performance requirements justify it.

## Redux Toolkit and RTK-Query

[Redux Toolkit](https://redux-toolkit.js.org/) is the Redux team's standard, strongly recommended way to write Redux logic. New applications should use `@reduxjs/toolkit` rather than assembling a store with the legacy `redux` core APIs.

Its main tools include:

- `configureStore`, which supplies safe defaults, development checks, middleware setup, and Redux DevTools integration.
- `createSlice`, which generates action creators and reducers together and uses Immer for concise immutable updates.
- `createAsyncThunk` for common request lifecycles.
- [RTK Query](https://redux-toolkit.js.org/rtk-query/overview) for fetching, caching, invalidation, polling, and mutations.

Using slices does **not** require treating actions as private setters. The Redux style guide still recommends event-oriented action names. A slice can handle actions created elsewhere through `extraReducers`, so one event such as `userLoggedOut` can update several independent slices.

Redux Toolkit reduces accidental mutation and boilerplate without changing Redux's core model: actions describe events, reducers calculate the next state, and the store records the resulting sequence. Use RTK Query when its Redux integration is useful; choose another server-state library when it better matches the application's stack and requirements.
