# 道具

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03.03-props

到目前为止,我们 `FriendlyGreeting` 组件有点酷,但它不是非常有用。 每次我们做出 `<FriendlyGreeting />`我们得到同样的结果。 一点都不灵活!

谢天谢地,组件有一个东西叫 *props*。 Props就像一个函数的参数:它们允许我们把数据传给我们的组件,这样组件就可以包括基于数据的定制。

我教书的时候 React 在一个本地的编码后备营,道具是一个常见的绊脚石。 概念“点击”可能需要一段时间。 如果你对不马上拿到它感到沮丧,请知道 **it's normal to feel that way,** 你总是可以在我们的社区里提问!

好吧,让我们假设 我们想调整我们的问候 取一个人的名字, 这样我们可以迎接他们!

视频摘要

- 使用表达槽,我们可以将内容更改为
  
  问候, {姓名}
  
  但我们从哪里得到
  
  名称
  
  价值?
- React 猪背上 HTML 将数据传递给元素的模式。 如果我们想在元素中添加一个ID,我们会说
  
  <div id="some-div">
  
  我们也可以做同样的事情 React 要素!
  
  <FriendlyGreeting name="Josh">
- 何时 React 它会把所有的道具都收集起来
  
  道具
  
  对象。 所以,我们可以进入
  
  名称
  
  指定值
  
  {props.name}.
  
  输入 JSX.
- 更常见的是 React 要使用的社区
  
  调整转让结构
  
  .
- 经常 React 感觉很神奇 我们理所当然地认为,我们可以将一个道具应用到一个要素上,而它却被某种方式提供给这个功能。 下半段,我们整理
  
  其实
  
  发生在这里。 怎么样 React 接收我们所写的数据
  
  提交( )
  
  语句并将其应用到组件中?

> 视频跳过 。

在视频中,我们使用 *destructuring assignment* 从函数参数中提取道具。 如果你以前没看过这个语法,看起来很疯狂. 你可以在电影里学到更多 [Object Destructuring 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/05-object-destructuring) 学习 JavaScript 初标参考模块.

这是录像里的沙盒:

```html
import React from 'react';
import { createRoot } from 'react-dom/client';

function FriendlyGreeting({ name }) {
  return (
    <p
      style={{
        fontSize: '1.25rem',
        textAlign: 'center',
        color: 'sienna',
      }}
    >
      Greetings, {name}!
    </p>
  );
}

// The video was filmed using React 17, but this code
// has been updated for React 19:
const root = createRoot(document.querySelector('#root'));

root.render(
  <div>
    <FriendlyGreeting name="Josh" />
    <FriendlyGreeting name="Anita" />
    <FriendlyGreeting name="Rahul" />
  </div>
);
```

## 默认值

假设我们正在努力 `FriendlyGreeting` 组件。 我们想问候用户,但有一个问题: **We don't know everyone's name.**

我在制作通讯时遇到了这个问题。 我不知道每个用户的名字。 如果我不知道他们的名字, 我想让一个“回落”的价值:

```
// If I know their name:
Hey Josh!

// If not:
Hey there!
```

我们 *could* 这样做在 React 与 `||` 操作员,像这样:

```jsx
function FriendlyGreeting({ name }) {
  return (
    <p>
      Hey {name || 'there'}!
    </p>
  );
}
```

若为 `name` 提供,它将被使用。 否则,我们将撤退,使用“那里”。

这种方法有效,但有 **an even better way** 要做到这一点在 React。我们可以为每个道具指定默认值:

```jsx
function FriendlyGreeting({ name = 'there' }) {
  return (
    <p>
      Hey {name}
    </p>
  );
}
```

这种办法有几种好处:

- 如果我们有多个带有默认值的道具,我们可以在同一地方看到所有的默认,而不是把它们洒在组件周围
- 默认值为“锁定” 。 我们不必记得在任何地方 都加回扣检查
  
  名称
  
  螺旋桨。
- 那个
  
  ||
  
  操作员偶尔会用默认值来给我们惊喜
  
  即使我们提供了价值!
  
  当提供的值是
  
  麻风病
  
  👀
  
  .

因此,它成为了在道具对象内指定默认值的既定惯例.

这里还有一个例子。 我们有一个装饰性的“Horizontal Rule”部分,基本上是在各节之间划线的一种方式。 它的默认宽度为100px,但我们可以覆盖该值:

```jsx
function HorizontalRule({ size = '100px' }) {
  return (
    <div style={{ width: size }}>
      {/* Line-drawing stuff here */}
    </div>
  );
}

<HorizontalRule size="250px" /> // Will be "250px"
<HorizontalRule />              // Will be "100px"
```

> Nullish 加工操作员
>
> 设置倒置值的另一种选项是: [Nullish Coalescing operator](https://www.joshwcomeau.com/operator-lookup?match=nullish-coalescing):
>
> ```jsx
> function FriendlyGreeting({ name }) {
>   return (
>     <p>
>       Hey {name ?? 'there'}!
>     </p>
>   );
> }
> ```
>
> 如果你还没有看到这个好奇的家伙, 它非常类似于 `||`但是它只是防守着 *nullish* 数值(`null` 和 `undefined`). 这意味着我们不必担心“惊奇”的病态价值观,比如 `0`.
>
> 但归根结底,我倾向于在涉及“违约价值”时使用“违约价值”办法。 React 道具ps. 我喜欢能够将倒数值全部放在一个位置,并确保每当引用道具时,同样的倒数值被一致使用.
>
> 你可以多了解一下我的操作员 [JavaScript Operator Lookup tool](https://www.joshwcomeau.com/operator-lookup?match=nullish-coalescing).

> “违约处理”财产
>
> 旧版本 React我们有一个明确的 `defaultProps` 我们可以适用于组件。 令人沮丧的是,如果你google“React 默认道具,你会发现过时的资源 教授这种过时的方法。
>
> 放心吧,不用用这个 `defaultProps` 现在! 建议采用的方法是使用这一课程中显示的调整结构的任务。
