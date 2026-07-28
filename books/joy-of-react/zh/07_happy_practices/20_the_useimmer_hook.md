# “使用immer”钩

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/08.03-use-immer

所以,希望你同意 Imme 很酷。 特别是当工作 复杂/深沉的数据, 它常常 *so much simpler* 以使用变异。 Immer给了我们两个最好的世界。

但它确实有代价。 减压器已经相当的锅炉板重,而Immer则增加了:

```js
function reducer(state, action) {
  return produce(state, (draftState) => {
    switch (action.type) {
      ...
    }
  });
}
```

每当我们需要一个减员器时,就有很多东西可以打出来!

我个人不介意 正如我最近提到的,我发现它有助于建立势头,使球滚滚。 但很多开发者发现这很可笑 每次他们需要减员的时候 都要写这堆脚手架

英默队释放了一名官员 NPM 调用软件包 [use-immer](https://github.com/immerjs/use-immer)。它包括一个叫 `useImmerReducer` 哪个 *automatically applies* 联合国 `produce` 函数。

看起来是这样的:

```jsx
import React from 'react';
import { useImmerReducer } from 'use-immer';

const initialState = { count: 0 };

function reducer(draftState, action) {
  switch (action.type) {
    case 'increment': {
      draftState.count++;
      return;
    }

    case 'decrement': {
      draftState.count--;
      return;
    }

    case 'reset': {
      return initialState;
    }
  }
}

function Counter() {
  const [state, dispatch] = useImmerReducer(reducer, initialState);

  return (
    <>
      Count: {state.count}
      <button onClick={() => dispatch({ type: 'increment' })}>
        Increment
      </button>
      <button onClick={() => dispatch({ type: 'decrement' })}>
        Decrement
      </button>
      <button onClick={() => dispatch({ type: 'reset' })}>
        Reset
      </button>
    </>
  );
}
```

在这个范围内 `reducer` 函数,我们从来没有给 原始状态,只有 `draftState` 创建于 `produce` 函数。

基本上,它使我们能够扭转:

```js
function reducer(state, action) {
  return produce(state, (draftState) => {
    switch (action.type) {
      ...
    }
  });
}
```

...进入这个:

```js
function reducer(draftState, action) {
  switch (action.type) {
    ...
  }
}
```

同一套装还包括: `useImmer` 钩子,基本上是一个浸泡的 `useState` 选项 :

```js
import React from 'react';
import { useImmer } from 'use-immer';

function App() {
  const [person, updatePerson] = useImmer({
    name: 'Michel',
    age: 33
  });

  function becomeOlder() {
    updatePerson((draft) => {
      draft.age++;
    });
  }

  return (
    <div className="App">
      <h1>
        Hello {person.name} ({person.age})
      </h1>

      <button onClick={becomeOlder}>Older</button>
    </div>
  );
}
```

现在,我不 *personally* 使用此软件包。 Immer的锅炉板不困扰我, 我有点担心这个包裹会让 Immer如此 *implicit*。你无法分辨 从看 `reducer` 函数,是否允许我们改变状态(除了我们已经命名参数之外) `draftState`). 我想在使用Immer时表现得超级,超级清晰,因为我不想让较新的开发者对何时被允许突变事物感到困惑.

这么说,我怀疑我是少数派 许多开发者真正受益于这个软件包. 所以我想跟你分享它 以防你觉得有用

你可以更多地了解这个软件包 [over on Github](https://github.com/immerjs/use-immer)。感谢Discord用户Nachos提醒我这个软件包存在!

> 要练习吗?
>
> 所以,我没有任何新的练习, 但我已经确保包括 `use-immer` 所有沙盒中的依赖性 [previous set of exercises](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/08.02-immer-exercises).
>
> 你可以更新你的解决方案,使用这个软件包, 如果你愿意有机会使用这个钩子练习!
>
> 您想要从替换导入开始 :
>
> ```jsx
> // Remove this:
> import { produce } from 'immer';
>
> // ...and replace with this:
> import { useImmerReducer } from 'use-immer';
> ```
