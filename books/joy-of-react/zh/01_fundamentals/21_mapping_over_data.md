# 绘制数据

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06.01-mapping

假设我们的CRM的数据 被保存在一个阵列中,像这样:

我们想创造一个 `<ContactCard>` 中每个联系人的元素 `data` 数组,以名称/工作/电子邮件传递。

在Vue和Angular等其他框架中,为进行迭代提供了特殊的语法. 内 React然而,我们完全依靠 JavaScript。没有“React 语法”用于进行这种重复。

如果你觉得冒险,就花几分钟,看看能不能想办法解决这个问题! 如果你不确定就没事了 实验,看看会发生什么! 这是建立直觉的最佳方法。

我将在下面分享我的方法。

> 提示
>
> 您可以在 JSX, React 帮你解开
>
> 您可以在 [“Array Iteration Methods” 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/08-array-iteration-methods) 奖金课!

## 我的方法

视频摘要

- 与其他模板语言不同,没有类似指令
  
  v 对
  
  或
  
  每个
  
  帮助进行迭代。
- 还有一件事 React 确是供养我们的,我们可以过一个阵列, React 准备把每件东西都拆了 给我们做 例如,我们可以使
  
  [你好,世界]
  
  我们将看到内容“helloworld”包含在 DOM.
- 因此,解决办法是创建一系列 React 元素,然后将数组传递到 React 输入 JSX.
- 我们有很多方法可以创造一系列要素:
  
  (单位:千美元)
  
  例如,循环。 但迄今为止,最常见的方法是使用
  
  地图
  
  方法。
- 我们可以打电话
  
  数据.地图
  
  产生
  
  <ContactCard>
  
  每个元素。 然后,我们可以在
  
  <ul>
  
  以接收该数组。
  
  - 我们确实在开发者控制台收到关于缺少密钥的警告. 下课时我们会处理这个警告
- 这是美丽的事情 React。我们不需要学习“魔法”新语法,我们可以使用 JavaScript 我们知道和爱! 举例来说,
  
  切点
  
  让我们制作出数组的子集。

> 视频跳过 。

那个 JavaScript 初等奖模块对这种方法有一些相关的经验教训:

- 箭头函数
  
  👀
- 矩阵迭代方法
  
  👀
  
  (特别是
  
  地图
  
  方法)

> 解决方案代码
>

>
> ```jsx
> import ContactCard from './ContactCard';
>
> const data = [
>   {
>     id: 'sunita-abc123',
>     name: 'Sunita Kumar',
>     job: 'Electrical Engineer',
>     email: 'sunita.kumar@acme.co',
>   },
>   {
>     id: 'henderson-def456',
>     name: 'Henderson G. Sterling II',
>     job: 'Receptionist',
>     email: 'henderson-the-second@acme.co',
>   },
>   {
>     id: 'aio-ghi789',
>     name: 'Aoi Kobayashi',
>     job: 'President',
>     email: 'kobayashi.aoi@acme.co',
>   },
> ];
>
> function App() {
>   return (
>     <ul>
>       {data.map((contact) => (
>         <ContactCard
>           name={contact.name}
>           job={contact.job}
>           email={contact.email}
>         />
>       ))}
>     </ul>
>   );
> }
>
> export default App;
> ```

> 父母对squiggles?
>
> 这里有一个很常见的 战术上的CAGHA。 考虑以下代码:
>
> ```jsx
> return (
>   <ul>
>     {data.map((contact) => {
>       <ContactCard
>         name={contact.name}
>         job={contact.job}
>         email={contact.email}
>       />
>     })}
>   </ul>
> );
> ```
>
> 而不是用括号, `(` 和 `)`我们的括号很模糊 `{` 和 `}`。这似乎是一个非常无害的改变,但它在这里造成了大问题:没有任何联系卡会出现!
>
> **Here's what's going on:** 以备 `<ContactCard>` 有待提供的要素, *they need to be returned* 从 `.map()` 调用。
>
> 我们可以通过增加 `return` 关键字 :
>
> ```jsx
> return (
>   <ul>
>     {data.map((contact) => {
>       return <ContactCard
>         name={contact.name}
>         job={contact.job}
>         email={contact.email}
>       />
>     })}
>   </ul>
> );
> ```
>
> 这是箭头函数的“长形式”写法。 平滑的括号让我们有空间增加1个或更多 JavaScript 发言。 我们需要使用 `return` 关键词,控制什么得到返回。
>
> 还有用于箭头函数的"短形"语法. 在这种替代格式中,我们省略了尖括号。 我们只能通过一个表达式,它会自动返回. 为格式化目的,增加了括号。
>
> 我们更深入地研究这个 [“Arrow Functions” 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/04-arrow-functions) 课程 JavaScript 初标.

## JSX 内部 JS 内部 JSX

闲逛的时候 React像这样的建筑 也不少见

```jsx
<ul>
  {items.map(item => (
    <li>{item}</li>
  ))}
</ul>
```

在第二行,我们使用卷曲括号来添加一些"香草" JS" 我们 JSX但是,然后我们使用 JSX 那些卷曲的括号里! 一些开发商因为这"合法"而陷入戒备状态.

那个 JSX 编译器能够解析“ 取消 ” JSX 电话没有问题。 最终的结果是这样的:

```js
React.createElement(
  'ul',
  {},
  items.map(item => (
    React.createElement(
      'li',
      {},
      item
    )
  ))
);
```
