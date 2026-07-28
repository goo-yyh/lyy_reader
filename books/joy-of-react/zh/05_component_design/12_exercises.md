# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/05.01-polymorphism-exercises

## A 列表组件

假设我们在建一个 `List` 组件。

清单有两种类型: HTML: 无序清单(`<ul>`)和订购清单(`<ol>`). 我们 `List` 组件应能够提供其中之一。

**Acceptance Criteria:**

- 消费者应当能够具体说明他们是否想
  
  页:1
  
  或一个
  
  ưμ㼯A
  
  ,通过传递道具
  
  列表
  
  .
- 组件应限制用户,使其只能渲染
  
  ưμ㼯A
  
  和
  
  页:1
  
  (而不是,例如,
  
  页:1
  
  或
  
  按钮
  
  ).

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> // List.js
> import React from 'react';
>
> import styles from './List.module.css';
>
> const VALID_TAGS = ['ul', 'ol'];
>
> function List({
>   // ol | ul
>   as: Tag = 'ul',
>   className = '',
>   children,
>   ...delegated
> }) {
>   if (!VALID_TAGS.includes(Tag)) {
>     throw new Error(
>       `Unrecognized tag: ${Tag}. Expected: ${VALID_TAGS}`
>     );
>   }
>
>   return (
>     <Tag
>       {...delegated}
>       className={`${styles.wrapper} ${className}`}
>     >
>       {children}
>     </Tag>
>   );
> }
>
> export default List;
> ```
>
> ```jsx
> // App.js
> import React from 'react';
>
> import List from './List'
>
> function App() {
>   return (
>     <main>
>       <List>
>         <li>Item 1</li>
>         <li>Item 2</li>
>         <li>Item 3</li>
>       </List>
>       <List as="ol">
>         <li>Item 1</li>
>         <li>Item 2</li>
>         <li>Item 3</li>
>       </List>
>     </main>
>   );
> }
>
> export default App;
> ```

在这个解决方案中,我们使用对象解结构来提取 `as` 道具,并重命名为 `Tag`您可以在 [“Object Destructuring” reference lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/05-object-destructuring).

> 更简单的方法?
>
> 一些学生采取了另一种办法:
>
> ```js
> function List({
>   ordered,
>   className = '',
>   children,
>   ...delegated
> }) {
>   const Tag = ordered ? 'ol' : 'ul'
>
>   return (
>     <Tag
>       {...delegated}
>       className={`${styles.wrapper} ${className}`}
>     >
>       {children}
>     </Tag>
>   );
> }
> ```
>
> 而不是有一个 `as` 道具可以是任意字符串,即 `ordered` prop是一个布尔值. 如果是真的,我们会做一个 `<ol>`否则,这将是一个 `<ul>`.
>
> **I think this is a perfectly valid approach.** 我选择使用 `as` 在我的解决方案中道具,因为我想教一种广泛适用的模式,这个模式可以在很多不同的情况下使用. 那个 `ordered` 道具对于这个特定的练习来说有很多道理,但只有在有确切的2个有效选择时才能使用.
>
> 如果你的解决方案用这样的布林道具,我觉得这很好! 你不必改变任何事情。 但我希望你能留着这个 `as` 因为在各种情况下都很方便
