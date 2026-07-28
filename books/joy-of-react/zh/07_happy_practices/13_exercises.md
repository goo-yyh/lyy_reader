# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/06.01-least-privilege-exercises

## 待办事宜列表应用程序

假设我们在制作一个TODO应用程序:

此应用程序有三个主要功能:

1. 添加新待办事宜
2. 标记待办事宜为完整/不完整
3. 删除待办事宜

你的任务是重构下面的代码 这样所有后裔部分 都比他们完成这些任务需要的特权多

**Acceptance Criteria:**

- 那个
  
  创建新待办事宜
  
  组件只能以特定方式修改状态: 在列表中添加新的待办事宜
- 那个
  
  托多列表
  
  组件只能以两种特定方式修改状态:在完整/不完全之间选择待办事宜,删除待办事宜。

```html
import React from 'react';

import CreateNewTodo from './CreateNewTodo';
import TodoList from './TodoList';

function App() {
  const [todos, setTodos] = React.useState([]);

  return (
    <div className="wrapper">
      <div className="list-wrapper">
        <TodoList todos={todos} setTodos={setTodos} />
      </div>
      <CreateNewTodo setTodos={setTodos} />
    </div>
  );
}

export default App;
```

**Solution:**

> 视频跳过 。

我分享我的解决方案, **There's another benefit to structuring things this way.**

之前,我们的业务逻辑 被喷洒在整个应用程序, 混合在 JSX 在我们申请的极限, `CreateNewTodo` 和 `TodoList`.

现在,虽然,我们已经 *centralized* 这个逻辑在三个手动函数中组合在一起:

```jsx
function App() {
  const [todos, setTodos] = React.useState([]);

  function handleCreateTodo(value) {
    ...
  }

  function handleToggleTodo(id) {
    ...
  }

  function handleDeleteTodo(id) {
    ...
  }

  return (
    <div className="wrapper">
      ...
    </div>
  );
}
```

想象一下,你是一个全新的密码库。 你觉得哪个版本更容易理解?

> 解决方案代码
>

>
> ```jsx
> // App.js
> import React from 'react';
>
> import CreateNewTodo from './CreateNewTodo';
> import TodoList from './TodoList';
>
> function App() {
>   const [todos, setTodos] = React.useState([]);
>
>   function handleCreateTodo(value) {
>     setTodos([
>       ...todos,
>       {
>         value,
>         id: crypto.randomUUID(),
>       },
>     ]);
>   }
>
>   function handleToggleTodo(id) {
>     setTodos(
>       todos.map((todo) => {
>         if (todo.id !== id) {
>           return todo;
>         }
>
>         return {
>           ...todo,
>           isCompleted: !todo.isCompleted,
>         };
>       })
>     );
>   }
>
>   function handleDeleteTodo(id) {
>     setTodos(todos.filter((todo) => todo.id !== id));
>   }
>
>   return (
>     <div className="wrapper">
>       <div className="list-wrapper">
>         <TodoList
>           todos={todos}
>           handleToggleTodo={handleToggleTodo}
>           handleDeleteTodo={handleDeleteTodo}
>         />
>       </div>
>       <CreateNewTodo
>         handleCreateTodo={handleCreateTodo}
>       />
>     </div>
>   );
> }
>
> export default App;
> ```
>
> ```jsx
> // CreateNewTodo.js
> import React from 'react';
>
> function CreateNewTodo({ handleCreateTodo }) {
>   const [value, setValue] = React.useState('');
>
>   return (
>     <div className="create-new-todo-wrapper">
>       <form
>         onSubmit={(event) => {
>           event.preventDefault();
>
>           handleCreateTodo(value);
>
>           setValue('');
>         }}
>       >
>         <label htmlFor="new-list-form-input">New item:</label>
>
>         <div className="row">
>           <input
>             id="new-list-form-input"
>             type="text"
>             value={value}
>             onChange={(event) => {
>               setValue(event.target.value);
>             }}
>           />
>           <button>Add</button>
>         </div>
>       </form>
>     </div>
>   );
> }
>
> export default CreateNewTodo;
> ```
>
> ```jsx
> // TodoList.js
> import React from 'react';
> import { X } from 'react-feather';
>
> import VisuallyHidden from './VisuallyHidden';
>
> function TodoList({ todos, handleToggleTodo, handleDeleteTodo }) {
>   return (
>     <ol className="todo-list">
>       {todos.map(({ id, value, isCompleted }) => (
>         <li key={id}>
>           <button
>             className={`
>               toggle
>               ${isCompleted ? 'completed' : undefined}
>           `}
>             onClick={() => {
>               handleToggleTodo(id);
>             }}
>             aria-label="toggle item"
>           >
>             {value}
>             {isCompleted && (
>               <VisuallyHidden> (Completed)</VisuallyHidden>
>             )}
>           </button>
>           <button
>             className="delete-btn"
>             onClick={() => {
>               handleDeleteTodo(id);
>             }}
>           >
>             <X />
>             <VisuallyHidden>Delete Item</VisuallyHidden>
>           </button>
>         </li>
>       ))}
>     </ol>
>   );
> }
>
> export default TodoList;
> ```
