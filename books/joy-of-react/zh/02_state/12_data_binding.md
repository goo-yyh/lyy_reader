# 数据绑定

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/04.01-data-binding

在构建 Web 应用程序时,我们常常想要同步到特定的表单输入的一点状态. 例如,“用户名”字段应该与一个字段的值绑定 `username` 状态变量。

这通常称为“数据约束”。 大多数前端框架提供了一种将特定一点状态与特定形式控制绑定在一起的方法.

这是典型的样子 React:

如果你愿意,请花几分钟 并戳这个。 如果改变或删除 `value` 或 `onChange` 属性?

让我们来研究一下:

视频摘要

- 那个
  
  价值
  
  属性在 React 而不是用它来表达 HTML.
  
  - 内 HTML,
    
    价值
    
    设置默认值,并可编辑
  - 内 React,
    
    价值
    
    锁定输入到指定的值,并变成只读。
- 通过设置
  
  价值
  
  等于我们
  
  搜索时间
  
  状态变量,我们保证输入会
  
  永远
  
  显示搜索术语。
- 让我们添加一个将搜索词设置为随机数字的按钮. 我们看到,通过点击此按钮,输入将被更新以显示这个新值.
- 基本上,我们的数据绑定完成50%。 输入将始终显示
  
  搜索时间
  
  状态,即使更新该值,
  
  不过
  
  输入不能改变状态。 约束只是一种方式。
- 当我们增加一个
  
  更改时
  
  处理器,我们看到输入实际上
  
  简短
  
  更新以显示新值。 问题是 React 在改变事件发生后, 浏览器甚至有时间完成一次重新油漆之前,
- 我们可以打电话
  
  设置搜索术语
  
  用输入的当前值作为持续编辑的方法。 何时 React 重报, 输入将被更新以显示状态中的最新值 。
- 我们真的需要
  
  价值
  
  ?
  
  这似乎只是与 改变的听众!
  
  - 这也是一个单向的数据绑定, 但它与我们以前看到的相反。 输入可以更新状态,但状态不能更新输入. 如果我们点击我们的随机数生成器按钮,状态会被更新到一个新的数字,但输入没有更新以显示这个新值.
  - 同样,如果我们的状态 最初的价值像
    
    猫
    
    ,我们不会看到这个初始值,除非我们通过设置来控制输入
    
    值( 搜索术语 )
    
    .

> 视频跳过 。

以下是影片结尾的沙盒:

```html
import React from 'react';

function SearchForm() {
  const [searchTerm, setSearchTerm] = React.useState('cats!');
  
  return (
    <>
      <form>
        <label htmlFor="search-input">
          Search:
        </label>
        <input
          type="text"
          id="search-input"
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
        />
      </form>

      <p>
        Search term: {searchTerm}
      </p>

      <button
        onClick={() => setSearchTerm(Math.random())}
      >
        Click me
      </button>
    </>
  );
}

export default SearchForm;
```

> 合成事件
>
> 我在上面的视频中提到 React 使用“合成”事件系统。 事件是由 React, *not* 使用的标准事件 JavaScript.
>
> 为什么 React 这样做? 有几个原因:
>
> - 它可以确保一致性,消除一些边缘情况问题,在浏览器之间执行本地事件略有不同。
> - 它可以包括一些有用的“extras”,以改进开发者的经验。
> - 在早先的版本中,这一事件系统对业绩略有有益影响,尽管这些变化后来已被删除。 如果您在网上看到“活动集合”的参考文献或
>
>   事件. persist ()
>
>   ,你可以忽略它们,因为这个系统被删除了 React 17.
>
> 如果您需要访问“ 真实” 事件对象, 您可以像这样访问 :
>
> ```jsx
> <input
>   onChange={(event) => {
>     const realEvent = event.nativeEvent;
>
>     console.log(realEvent); // DOM InputEvent object
>   }}
> />
> ```
>
> 如果你对事件特别好奇,你可以读到更多 [official “Events” documentation](https://react.dev/reference/react-dom/components/common#react-event-object).

## 控制对非控制输入

当我们设定 `value` 属性在窗体输入上,我们告诉 React 它应该是一个 *controlled input*。“控制”一词在 React;这意味着 React 正在管理输入。

相比之下,如果我们不设置 `value`,输入是一个 *uncontrolled input*。这意味着 React 不做任何管理。

这里有个金色的规则: **An input should always either be controlled or uncontrolled.** React 不喜欢我们从一个元素翻到另一个元素

这会导致常见的脚枪. 学人之学,以避之.

考虑这种情况:

```html
import React from 'react';

function SignupForm() {
  // No default value:
  const [username, setUsername] = React.useState();
  
  return (
    <form>
      <label htmlFor="username">
        Select a username:
      </label>
      <input
        type="text"
        id="username"
        value={username}
        onChange={event => {
          setUsername(event.target.value);
        }}
      />
    </form>
  );
}

export default SignupForm;
```

尝试在文本输入中输入, 然后切换到“ Console” 标签 。 你应该看到一个警告 这样开始:

**Warning:** 一个组成部分正在改变不受控制的投入,以便加以控制。

这很奇怪吧? 此输入 *is* 控制! 控制! 我们准备好了 `value={username}` 从第一步开始!

**Here's the problem:** `username` 初始时未定义,因为状态钩中没有默认值。 下面是一个简化的版本 我们在做什么:

```js
const username = undefined;

<input
  type="text"
  id="username"
  value={username}
  onChange={event => {
    setUsername(event.target.value);
  }}
/>
```

当我们准备好 `value` 改为: `undefined`这和完全没有设定一样 React 将输入作为 *uncontrolled input*.

当用户开始输入时, `onChange` 事件更新值 `username` 从 `undefined` 给一个字符串。 于是, React 将元素翻转到一个 *controlled input*并发出警告。

**Here's how to solve the problem:** 我们总是想确保我们通过一个定义 `value`我们可以通过初始化 `username` 改为空字符串 :

```jsx
// 🚫 Incorrect. `username` will flip from `undefined` to a string:
const [username, setUsername] = React.useState();

// ✅ Correct. `username` will always be a string:
const [username, setUsername] = React.useState('');
```

有了这个变化 我们的输入被控制在 React 我们总是在传递一个定值 即使考虑空字符串 [falsy 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/09-truthy-falsy),它们仍然“计算”在控制 React 投入。

> 行动 React 19
>
> React 19 采用了一种新的工作方式,使用所谓的表格。 *Actions.* 情况如下:
>
> ```jsx
> function ContactForm() {
>   const [error, submitAction, isPending] = React.useActionState(
>     async (previousState, formData) => {
>       const name = formData.get("name");
>       const msg = formData.get("message")
>
>       const error = await sendMessageToServer(name, msg);
>
>       if (error) {
>         return error;
>       }
>
>       redirect("/path");
>       return null;
>     },
>     null,
>   );
>
>   return (
>     <form action={submitAction}>
>       <input type="text" name="name" />
>       <textarea type="text" name="message" />
>       <button type="submit" disabled={isPending}>Update</button>
>       {error && <p>{error}</p>}
>     </form>
>   );
> }
> ```
>
> 一、导 言 [“About React 19” lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/01-about-react-19),该课程尚未涵盖动作API。 如果/当这个API被社区采纳,我可能会在这个课程中增加一些内容. 但即便如此,你正在学习的这些课程仍然具有相关性。
>
> 使用动作, 没有数据约束;相反, React 收集窗体时所有输入的所有数据 *submitted.* 然后,我们可以做我们需要的数据(例如发送到服务器).
>
> 这种方法的主要优点在于它不那么乏味,因为我们不必为每个单形字段设置状态变量。 对于有很多田地的长形式来说,这可以算是有点折叠. 动作还包括额外的抽象来帮助诸如乐观更新之类的事物(在服务器确认该修改之前改变UI).
>
> **But Actions won’t solve all of our form-related problems.** 在此课中考虑第一个例子,即搜索表. 举个例子,我们 *displaying* 用户的实时搜索词, 下方表格 :
>
> ![screenshot of the first exercise, showing the search term “cats”](../../images/02_state_12_01_screenshot_of_the_first_exercise_showing_the_search_term_cats.png)
>
> 有了行动,我们只能查阅提交时的表格数据。 如果我们想做点什么 *before* 提交表格后, 因此,在这样的情况下,我们仍然想使用一个有控制的输入, 即使我们采取了其他形式。
