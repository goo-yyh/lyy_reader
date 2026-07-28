# JSX vs 模板

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.06-jsx-vs-template

## (备选课程)

JSX 有时被比作模板语言,如Handlebars或EJS或Pug. 这两个概念虽然有重要的区别. 在这个课上,我们来看看如何 JSX 有点不一样了

> 选修课?
>
> 这一课程的一些经验教训将定为“可选的”。 这些课程旨在为特别好奇的人提供更深入一些,或为特定的学生提供背景。
>
> 在这种情况下,这一课是针对曾经使用过模板语言的开发者,如Handlebars或Pug(原Jade). 如果你有这种语言的经验,这个课也许能帮助你把什么 JSX 和它是如何不同的。

## 比较 JSX 到模板语言

作为比较,让我们想象一下,我们有一个像这个Handlebars模板:

```html
<div>
  {{#if user}}
    <h1>{{user.name}}</h1>
  {{/if}}
</div>
```

Handlebars 库包括一个 JavaScript 函数需要 Handlebars 模板和一些数据,并生成一个 HTML 字符串 。 例如,如果有一个用户的名字叫Sujata,我们就用以下字符串结束: `"<div><h1>Sujata</h1></div>"`.

模板语言一般也有自定义的DSL?,有特殊的语法和关键词. 在上述例子中, `#if` 是一个内在的帮助者,将有条件地使一些孩子。 又一个帮手 `#each`,会通过数组排列。

**Here's the important distinction:** 所有这些动态/自定义的东西 发生在我们编译模板时。

与 React我们正在编集 JSX 改为: JS. **We aren't resolving any of the dynamic stuff yet.**

我们会学会的 [more about conditional rendering soon](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/07-conditional-rendering),但作为一个快速的预览,这里我们如何做同样的事情在 JSX:

```jsx
<div>
  {user && <h1>{user.name}</h1>}
</div>
```

这就是它编译的:

```js
React.createElement(
  'div',
  {},
  user && React.createElement(
    'h1',
    {},
    user.name
  )
);
```

**Notice that our condition hasn't been resolved yet.** 我们不知道有没有用户

模板语言是他们自己的特殊事物. 他们发明了习惯语法 `{{#if}}`从本质上讲,你必须学习一种完全独立的语言,从中吸取它微妙的区别。 JavaScript.

JSX 其实是一个非常 *thin* 层层抽象。 这不是一个完全独立的语言。 我们用普通的ol JavaScript 用于管理条件和迭代。 这意味着你只需要懂一种语言 JavaScript,以有效地使用.

我花了一段时间才把头围住 另一种说法是:

- 模板语言将您所写的标记转换为
  
  HTML
  
  这意味着他们需要发明一种定制的迷你语言来做动态的事情,因为 HTML 没有这些东西内置。
- JSX 将您写的标记转换为
  
  JavaScript
  
  它"向前走"任何你包含的逻辑,而不解决它。

**Personally, I prefer the JSX approach.** 我喜欢只懂一种语言

另一个好处是: *full power of JavaScript* 我们写标注时可以使用! Template languages 往往在范围上相当狭小,所以它们不会让你像过滤一个阵列那样只选择某些项目. 而不是局限于少数的帮助者喜欢 `{{#each}}`我们有所有 JS 我们可以利用的方法,比如 `.filter`, `.slice`,以及 `.reduce`.
