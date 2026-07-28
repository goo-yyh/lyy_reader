# 减少使用量

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/07-use-reducer

早在模块2,我分享了我的想法 [global state management tools](https://courses.joshwcomeau.com/joy-of-react/02-state/10-global-state) 像雷杜一样 我说的是 React “吸收”了Redux的一些最佳部分。

在这个课上,我们要谈谈 *reducers*,这个功能直接从 Redux 中提取,并在 React 与 `useReducer` 钩子.

现在,Redux以一个相当陡峭的学习曲线而闻名; 有很多抽象的概念和方言我们需要熟悉。 很遗憾, `useReducer` 钩子也吸收了所有这些复杂性。 我们要在这个课上讲很多新想法!

> 一个满是困惑的面孔的房间
>
> 我不确定这在世界各地有多常见, 但在北美,大学的计算机科学课程往往有一个“合作”部分, 学生们在那里花了几个月时间在一个现实世界的公司或组织实习。 在汗学院,我们每年夏天雇用大约十几名实习生.
>
> 为了帮助他们开始 我们将在他们的第一周 在我们堆的每一个主要部分举办培训班 一个开发商在Python上做一个,另一个在Google App引擎上等.
>
> 在汗学院第一年,我自愿参加雷杜克斯训练,这是一场无法缓解的灾难。 原来是这样 *super hard* 解释Redux是怎么工作的! 从一开始,这些可怜的学生就非常非常困惑。
>
> 次年,我又有机会了, 我完全改变了我如何掩盖它。 幸运的是,那次进展得比较顺利。 但它真的让我很感激Redux有多狡猾!

## 使用缩写器的内置

视频摘要

内 React,有两种方法可以创建状态变量: `useState` 钩子,就像我们一直使用 在整个课程,和 `useReducer` 钩子. 两个钩子都允许我们创建和更新状态变量.

大创新与 `useReducer` 是它挑逗了两个不同的想法:

1. 那个
  
  动作
  
  就像用户添加了新待办事宜 或标记已完成的待办事宜
2. 动作发生时的状态更新逻辑 。

在这段视频中,我展示了 `useReducer` 通过移动我们的待办事宜列表应用程序来使用 `useReducer` 改为 `useState`这是一个难以全面总结的视频, 但本质上我们:

- 创建一个
  
  减号
  
  函数以持有所有状态更新逻辑
- 使用
  
  发送
  
  要告诉的函数 React 行动发生时
- 更新3比特的商业逻辑——创建一个待办事宜,拖动一个待办事宜,删除一个待办事宜——来使用这个新流程.

缺点 `useReducer` 需要更多的脚手架 我们必须跳过几圈。

好处在于 *forces* 将我们的状态更新逻辑组合在一起 没有 `setTodos` 函数; *only* 如何改变 `todos` 州将发出行动。

而且,因为 `reducer` 我们很容易建立单位测试 而不要求我们安装任何组件

其实, `useReducer` 呈现出另一种结构,我们可以用于我们的状态更新逻辑。 在简单的情况下,它可能不值得锅炉板,但它确实使我们转向良好的结构,这在复杂的情况下会真正有所帮助。

> 视频跳过 。

> 一个相对合适的钩子
>
> 那个 `useReducer` 根据我的经验 钩子没有用过 *super* 广泛。 例如,在这个课程平台的代码库中,我使用 `useReducer` 钩子就是 *3 times*说到这个,我用 `useState` 钩子>300倍.
>
> 我甚至辩论了不覆盖它在这个课程, 因为我不想浪费你的时间 与你不会每天使用的东西。 但我决定列入,原因有两个:
>
> 1. 这个模块被称为“快乐的做法”,没有什么东西能让我像一个结构完善的削减器一样快乐。 它可以是一个
>
>   厉害
>
>   用于组织具有复杂状态要求的组件的工具。 我不经常使用,但我发现它
>
>   真不错
>
>   当我使用它。
> 2. 这是核心部分 React 图书馆,还有你
>
>   将
>
>   时不时地碰上它 有些开发者很喜欢
>
>   减少使用量
>
>   并将其作为国家管理的主要工具。 因此,为了防止在遇到这些资源时出现任何混乱,值得高度理解.
>
> 这一切,百分之百有可能 建立一个生产准备的应用程序, *never uses* `useReducer`如果你觉得有问题 请不要紧张 如果你愿意的话,你绝对可以跳过这部分课程。

这是 *original* 游乐场,无 `useReducer`:

```html
import React from 'react';

import CreateNewTodo from './CreateNewTodo';
import TodoList from './TodoList';

function App() {
  const [todos, setTodos] = React.useState([]);

  function handleCreateTodo(value) {
    setTodos([
      ...todos,
      {
        value,
        id: crypto.randomUUID(),
      },
    ]);
  }

  function handleToggleTodo(id) {
    setTodos(
      todos.map((todo) => {
        if (todo.id !== id) {
          return todo;
        }

        return {
          ...todo,
          isCompleted: !todo.isCompleted,
        };
      })
    );
  }

  function handleDeleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <div className="wrapper">
      <div className="list-wrapper">
        <TodoList
          todos={todos}
          handleToggleTodo={handleToggleTodo}
          handleDeleteTodo={handleDeleteTodo}
        />
      </div>
      <CreateNewTodo
        handleCreateTodo={handleCreateTodo}
      />
    </div>
  );
}

export default App;
```

这是上面录像的最后密码 `useReducer`:

```html
import React from 'react';

import CreateNewTodo from './CreateNewTodo';
import TodoList from './TodoList';

function reducer(todos, action) {
  if (action.type === 'create-todo') {
    return [
      ...todos,
      {
        value: action.value,
        id: action.id,
      },
    ];
  } else if (action.type === 'toggle-todo') {
    return todos.map((todo) => {
      if (todo.id !== action.id) {
        return todo;
      }

      return {
        ...todo,
        isCompleted: !todo.isCompleted,
      };
    });
  } else if (action.type === 'delete-todo') {
    return todos.filter((todo) => todo.id !== action.id);
  }
}

function App() {
  const [todos, dispatch] = React.useReducer(reducer, []);

  function handleCreateTodo(value) {
    dispatch({
      type: 'create-todo',
      id: crypto.randomUUID(),
      value,
    });
  }

  function handleToggleTodo(id) {
    dispatch({
      type: 'toggle-todo',
      id,
    });
  }

  function handleDeleteTodo(id) {
    dispatch({
      type: 'delete-todo',
      id,
    });
  }

  return (
    <div className="wrapper">
      <div className="list-wrapper">
        <TodoList
          todos={todos}
          handleToggleTodo={handleToggleTodo}
          handleDeleteTodo={handleDeleteTodo}
        />
      </div>
      <CreateNewTodo handleCreateTodo={handleCreateTodo} />
    </div>
  );
}

export default App;
```

**Note:** 我从视频里对这个代码做了个小调整 之前,ID是在减码器内部生成的,使用 `crypto.randomUUID()`。在这个更新的游乐场中,我们在 `handleCreateTodo` 函数,用动作传递。 这样做是为了保持压缩器的纯度;下文对此作了更多的阐述。

> 为什么它被称为“削减者”?
>
> “减少”一词来自 JavaScript 数组方法, `reduce`。它使我们能够将一系列项目合并为一个最终数值。
>
> 我们不覆盖 `reduce` 由于我不建议使用 `reduce`. 这 *used* 成为我最喜欢的方法之一, 直到我意识到 它使我的代码 不必要的难以理解。 我还没有找到任何情况 `reduce` 与采用类似方法相比, `forEach`.
>
> 例如:最常用的用于 `reduce` 即加数组。 大多数教程使用此示例来引入 `reduce` 方法,因为它显示它可以有多有用:
>
> ```js
> function sumNumbers(list) {
>   return list.reduce((acc, item) => {
>     return acc + item;
>   }, 0);
> }
> ```
>
> 挺滑稽的,但是我们用更普遍的理解 就能解决同样的问题 `.forEach` 循环 :
>
> ```js
> function sumNumbers(list) {
>   let sum = 0;
>   list.forEach(item => {
>     sum += item;
>   });
>
>   return sum;
> }
> ```
>
> 但是,是的,如果你想 了解更多关于 `reduce` 我建议查看Dave Ceddia的博客文章:
>
> - 什么是Redux减速器?

## 减排器应当是纯函数

一个有减员器的 *pure functions.*

纯函数是总是返回相同的函数 *output* 同样的 *inputs*。例如,这是一个纯函数:

```js
function addNums(a, b) {
  return a + b;
}
```

当我运行代码 `addNums(1, 1)`它会回来 `2` 每次都这样

相比之下,这是 *impure* 函数 :

```js
function getRandomNumber() {
  return Math.random();
}
```

每次我运行代码 `getRandomNumber()`我得到不同的结果,因为它每次产生随机值:

```js
getRandomNumber(); // 0.0564345954320411
getRandomNumber(); // 0.8482841158362815
```

当涉及到 `useReducer` 钩子,我们的减少功能必须是纯的. 由于输入相同,它们必须始终返回相同的输出。

犯这个错误很容易 事实上, **I made this mistake myself,** 拍摄这段课的视频时,

在以上视频中,我最后会看到一个像这样的简化器:

```js
function reducer(todos, action) {
  if (action.type === 'create-todo') {
    return [
      ...todos,
      {
        value: action.value,
        id: crypto.randomUUID(),
      },
    ];
  }
  // ✂️ Other actions omitted for brevity
}
```

那个 `crypto.randomUUID()` 表达式每次都产生不同的值。 因此,我们在使用相同的输入调用函数时获得不同的输出:

```js
reducer([], { type: 'create-todo', value: 'buy groceries' });
// -> [{ value: 'buy-groceries', id: 'c455ebae-db9f-42f7-8ec5-c3a0e169938c' }]

reducer([], { type: 'create-todo', value: 'buy groceries' });
// -> [{ value: 'buy-groceries', id: '5f3c38bb-1b32-430e-8282-d489b546ac1b' }]
```

**Here's the solution:** 我们可以传递这些不纯的价值观 *into* 减少器,通过动作。

例如:

```js
function reducer(todos, action) {
  if (action.type === 'create-todo') {
    return [
      ...todos,
      {
        value: action.value,
        id: action.id,
      },
    ];
  }
  // ✂️ Other actions omitted for brevity
}

// We would then use it like this:
const action = {
  type: 'create-todo',
  value: 'buy groceries',
  id: crypto.randomUUID(),
};

reducer([], action);
```

正如我所提到的,这是一个很容易的错误,但幸运的是,解决办法往往是相当直截了当的,大多数时候都是如此.

你可以更多地了解 `useReducer` 钩子 [official documentation](https://react.dev/learn/extracting-state-logic-into-a-reducer).

> 削减器真的需要纯度吗?
>
> 所以,你可能已经注意到:尽管我打破了以上视频中的规则,但一切似乎依然有效! 我的减肥器不干净似乎不重要
>
> 实际上,不洁的减少 *do* 在大多数情况下工作,但那里 *are* 一些罕见的边缘案例, 奇怪的事情可能会发生 如果我们的减少器不干净。
>
> **What are those rare edge-cases?** 一个例子与Suspense有关,我们将在下一个模块中讨论这个问题。 在某些情况下, React 将重新运行减号,并使用原状态+动作. 事情一旦发生 我们的待办事宜就会用不同的身份证重现
>
> 现在,假设我们坚持在数据库中做待办事宜, 使用ID作为标识。 可能会引起一些奇怪的虫子 如果 React 决定稍后随机更改ID!
>
> 老实说,事情会好的 *probably* 如果你的减员器不是100%的纯度,就没事,但是 **here's the thing:** 联合国 React 团队 *expects* 我们写纯减员。 他们做一个 [big deal](https://react.dev/learn/extracting-state-logic-into-a-reducer#writing-reducers-well) 关于这个 在官方文件。
>
> 只是因为一个不洁的减少工作正常 *today* 这并不意味着它会 与未来的版本 React就我个人而言,我不想在我的密码库里有定时炸弹!
