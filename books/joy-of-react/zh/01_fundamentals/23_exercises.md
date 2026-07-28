# 练习

现在来做一些练习，巩固刚学到的知识。

## 头像选择

下面这个应用会展示多个头像，供用户从中选择。

`Avatar` 组件已经接入应用，但目前的代码通过复制粘贴、手动传入不同数据来重复渲染它。请使用本节学到的方法改造这段代码。

**验收标准：**

- 创建一个数组，保存所有头像所需的数据。
- 遍历这个数组，为数组中的每一项创建一个 `<Avatar />` 元素。
- 控制台中不应出现与 `key` 有关的警告。

**解答：**

下面的解法使用了模板字符串进行字符串插值。如果你还不熟悉这种语法，可以参阅 [JS Primer 中关于字符串插值的课程 👀](../12_javascript_primer/04_string_interpolation.md)。

> 解答代码
>
> ```jsx
> import Avatar from './Avatar';
>
> const data = [
>   {
>     id: '001',
>     alt: 'person with curly hair and a black T-shirt',
>   },
>   {
>     id: '002',
>     alt: 'person wearing a hijab and glasses',
>   },
>   {
>     id: '003',
>     alt: 'person with short hair wearing a blue hoodie',
>   },
>   {
>     id: '004',
>     alt: 'person with a pink mohawk and a raised eyebrow',
>   },
> ];
>
> function App() {
>   return (
>     <div className="avatar-set">
>       {data.map(({ id, alt }) => (
>         <Avatar
>           key={id}
>           src={`https://sandpack-bundler.vercel.app/img/avatars/${id}.png`}
>           alt={alt}
>         />
>       ))}
>     </div>
>   );
> }
>
> export default App;
> ```

> 使用数组索引作为 key
>
> 你或许会想到，能否像下面这样使用数组索引：
>
> ```jsx
> <div className="avatar-set">
>   {data.map((
>     { id, alt },
>     index
>   ) => (
>     <Avatar
>       key={index}
>       src={`https://sandpack-bundler.vercel.app/img/avatars/${id}.png`}
>       alt={alt}
>     />
>   ))}
> </div>
> ```
>
> 调用 `.map()` 时，回调函数的第一个参数是当前项目，**第二个**参数则是它在数组中的索引。
>
> 这些索引在当前数组中确实互不相同，但问题在于：它们并没有真正唯一标识项目本身，只标识了项目在数组中的位置。这可能导致性能问题和一些难以预料的异常行为。
>
> 要真正理解这些问题，首先需要熟悉 React 的状态机制，而我们还没有学到那里。因此先记住不要轻易把数组索引用作 `key`；下一模块会深入探讨其中的原理。
