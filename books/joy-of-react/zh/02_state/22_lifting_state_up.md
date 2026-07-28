# 状态提升

如果你关注过 React 社区，很可能听过“状态提升”（lift state up）这个说法。它几乎已经成了 React 开发者的口头禅。

这并非偶然：状态提升是让兄弟组件共享同一个事实来源的标准方式。

下面通过一个示例应用，看看状态提升如何解决组件之间共享数据的问题：

- 在 React 应用中，状态主要通过 prop 传递，因此数据总是从父组件流向子组件。兄弟组件之间无法直接共享状态。
- 解决办法是把 state 移到它们共同的父组件中，再由父组件把数据分发给两个需要它的子组件。
- 状态更新函数也可以作为 prop 传递，让子组件能够触发父组件中的状态更新。
- 整个过程可以分成以下步骤：

  - 用户在文本框中输入内容，触发 change 事件。
  - 作为 prop 传入的状态更新函数被调用。
  - 这份 state 由 `App` 组件拥有，因此更新会触发 `App` 重新渲染；`SearchForm` 和 `SearchResults` 也会随之重新渲染。
  - `SearchForm` 收到新的 `searchTerm` 值，并据此更新输入框。
  - `SearchResults` 同样收到新的 `searchTerm` 值，因此可以显示对应结果。
- 为什么不把所有 state 都提升到应用最顶层？这样会让所有权变得模糊、prop 传递路径变长，还可能让无关更新扩大 React 需要安排的工作范围。每个值应放在真正需要协调它的最近共同所有者中。

> 一时难以理解也很正常
>
> 初次接触状态提升时，“父组件把一个**函数**向下传递，让子组件借此更新父组件的 state”可能显得很反直觉。
>
> 建议复现下面的示例，并在各组件中加入 `console.log`。依次追踪谁拥有 state、哪个子组件调用 setter，以及更新后哪些组件执行渲染，数据流会更直观。

原始代码如下：

```jsx
import React from 'react';

import SearchForm from './SearchForm';
import SearchResults from './SearchResults';

function App() {
  return (
    <>
      <header>
        <a className="logo" href="/">
          Wanda’s Fruits
        </a>
        <SearchForm />
      </header>
      <main>
        <SearchResults />
      </main>
    </>
  );
}

export default App;
```

状态提升后的最终代码如下：

```jsx
import React from 'react';

import SearchForm from './SearchForm';
import SearchResults from './SearchResults';

function App() {
  const [searchTerm, setSearchTerm] = React.useState('');

  return (
    <>
      <header>
        <a className="logo" href="/">
          Wanda’s Fruits
        </a>
        <SearchForm
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </header>
      <main>
        <SearchResults searchTerm={searchTerm} />
      </main>
    </>
  );
}

export default App;
```
