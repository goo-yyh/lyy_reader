# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06.03-iteration-exercises

好吧,让我们去练习!

## 神通选择

下面,我们有一个应用程序,显示用户可以从中选择的多个化身.

那个 `Avatar` 组件已经连接了, 但是它正在手动提供, 复制/粘贴不同的数据。 让我们更新它,利用我们学到的这些教训!

**Acceptance Criteria:**

- 您应该创建一个阵列, 以保存所有外观所需的数据 。
- 这个阵列应该被延长, 创建一个
  
  <Avatar />
  
  用于数组中每个项目的元素。
- 应该有
  
  无密钥警告
  
  在操纵台。

**Solution:**

> 视频跳过 。

此解决方案使用带有模板字符串的字符串插值. 检查一下 [JS Primer lesson on string interpolation 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/03-string-interpolation) 如果你不熟悉这个语法。

> 解决方案代码
>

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

> 使用数组索引作为密钥
>
> 你可能会想,如果可以做这样的事:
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
> 当我们打电话 `.map()`中,调用函数作为第一个参数接收项目本身,但也可以作为当前索引 *second* 参数。
>
> 这些数字在数组中确实是独一无二的,但有一个问题: *really* 唯一识别项目本身, 它们只识别项目在数组中的位置 。 这会导致性能问题,以及奇怪的怪异.
>
> 为了理解这些问题,我们首先需要适应国家如何运作 React我们还没到 所以,让我们把这个 在后燃烧器? 我保证我们会在下一个模块中 深入探索这些东西!
