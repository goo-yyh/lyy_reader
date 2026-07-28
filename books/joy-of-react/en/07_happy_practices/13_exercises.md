# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/06.01-least-privilege-exercises

## Todo List Application

Let's suppose we're building a Todo app:

This app has 3 main pieces of functionality:

1. Adding new todos
2. Marking a todo as complete/incomplete
3. Deleting a todo

Your mission is to refactor the code below so that none of the descendant components have more privilege than they need to accomplish these tasks.

**Acceptance Criteria:**

- The
  
  CreateNewTodo
  
  component should only be able to modify the state in one specific way: to add a new todo to the list
- The
  
  TodoList
  
  component should only be able to modify the state in two specific ways: toggling a todo between complete/incomplete, and deleting a todo.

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

> Video skipped.

In this video, I share my solution, but also a pretty important takeaway near the end. **There's another benefit to structuring things this way.**

Before, our business logic was sprinkled throughout the application, mixed in with the JSX at the extremities of our application, within `CreateNewTodo` and `TodoList`.

Now, though, we've *centralized* this logic in three handy functions, grouped together:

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

Imagine you're brand-new to this codebase. Which version do you think is easier for you to make sense of?

> Solution code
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
