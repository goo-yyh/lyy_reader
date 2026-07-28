# 待办 App

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.03-todo-app

试探而真实的面试挑战!

下面,您会找到一个待办事宜列表应用程序的静态标记. 你的工作是让它具有反应性, 这样国家被追踪到 React,也可以在列表中添加新项目。

## 困难

我想说这是一个中等难度的挑战, 在初级开发商的采访中你可能会被期望做那种事情。 这和我们在课程中做过的类似 所以希望这能让事情变得简单点!

## 规则

- Immer已经安装在这个游乐场, 如果你想使用它。 否则,不允许设立第三方图书馆。
- 随便你挑什么

## 游戏场

> 提示
>
> 在单元5中,我们解决了一个非常相似的挑战。 [“Todo List Application” exercise](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/06.01-least-privilege-exercises)。如果你被困在这个挑战上,你可以审查这个练习的解决方案,以获得一些想法。

## 我的尝试

> 视频跳过 。

> 尝试代码
>

>
> ```jsx
> import React from 'react';
>
> function reducer(state, action) {
>   switch (action.type) {
>     case 'ADD_TODO': {
>       return [
>         ...state,
>         {
>           label: action.label,
>           id: crypto.randomUUID(),
>           completed: false,
>         },
>       ];
>     }
>
>     case 'TOGGLE_TODO': {
>       return state.map((todo) => {
>         if (todo.id === action.id) {
>           return {
>             ...todo,
>             completed: !todo.completed,
>           };
>         }
>
>         return todo;
>       });
>     }
>   }
> }
>
> function App() {
>   const [tentativeTodo, setTentativeTodo] =
>     React.useState('');
>   const [state, dispatch] = React.useReducer(
>     reducer,
>     []
>   );
>
>   function handleSubmitForm(event) {
>     event.preventDefault();
>
>     dispatch({
>       type: 'ADD_TODO',
>       label: tentativeTodo,
>     });
>
>     setTentativeTodo('');
>   }
>
>
>   return (
>     <main>
>       <form onSubmit={handleSubmitForm}>
>         <label htmlFor="todo-input">
>           What needs to be done?
>         </label>
>         <input
>           id="todo-input"
>           value={tentativeTodo}
>           onChange={(event) =>
>             setTentativeTodo(event.target.value)
>           }
>         />
>       </form>
>       <ol>
>         {state.map(({ label, id, completed }) => (
>           <li key={id}>
>             <input
>               type="checkbox"
>               id={id}
>               checked={completed}
>               onChange={() =>
>                 dispatch({
>                   type: 'TOGGLE_TODO',
>                   id,
>                 })
>               }
>             />
>             <label htmlFor={id}>{label}</label>
>           </li>
>         ))}
>       </ol>
>     </main>
>   );
> }
>
> export default App;
> ```
