# 表达式槽

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.01-expression-slots

视频摘要

- 内 JSX,我们在打开/关闭标记之间的内容被视为静态字符串。 如果我们尝试引用一个变量,它将打印变量名称本身,而不是它引用的值.
- 我们可以创造
  
  表达式槽
  
  带有卷曲括号(
  
  {}
  
  ). 任何放在卷括号内的东西都将被视为纯度 JavaScript,而不是字符串。
- 说到这里,没有什么规则 JSX。汇编过程不会检查它是否有效! 是信使,它把内容带给纯洁的人 JS 输出。
- 因为 JSX 变成
  
  React创建元素 ()
  
  函数调用,我们会得到一个 JavaScript 如果我们尝试把一个语句放在那个槽中,则语法错误. 它必须是
  
  表达式
  
  .

> 视频跳过 。

欲了解更多关于差异的信息 *statements* 和 *expressions*检查 [“Statements Vs. Expressions” lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/02-statements-vs-expressions) 从 JavaScript 初标模块.

以上影片的沙盒如下:

## 评论意见 JSX

在 JSX,我们使用表达槽:

```jsx
const element = (
  <div>
    {/* Some comment! */}
  </div>
);
```

我们特别需要使用多行注释语法(`/* */`)代替单行语法(`//`). 这是因为单行语法评论 *everything* 包括结束 `}` 为表达槽!

![Code snippet with a double-slash comment, not working](../../images/01_fundamentals_06_01_code_snippet_with_a_double_slash_comment_not_working.png)

## 属性表达式槽

对动态属性值,我们可以使用相同的技巧!

以下是一个例子:

```jsx
const uniqueId = 'content-wrapper';

const element = (
  <main id={uniqueId}>
    Hello World
  </main>
);
```

正如我们上文所看到的那样,尖锐的括号`{}`)让我们建立一个 *expression slot*。这次,我们正在创建一个插槽 值 `id` 属性。

以下是它如何编译:

```js
const element = React.createElement(
  'main',
  {
    id: uniqueId,
  },
  'Hello World'
);
```

比较一下,看起来是这样 *without* 表达式槽,当值为 `id` 已固定 :

```jsx
const element = (
  <main id="content-wrapper">
    Hello World
  </main>
);

const compiledElement = React.createElement(
  'main',
  {
    id: "content-wrapper",
  },
  'Hello World'
);
```

每当需要值为动态时,都可以使用属性表达槽. 我们可以放 *any valid JavaScript* 这里的表达式, 不仅仅是变量 :

```jsx
const userEmail = 'sumeet@thegreat.com';

const element = (
  <main id={userEmail.replace('@', '-')}>
    Hello World
  </main>
);

// Will get compiled as:
const compiledElement = React.createElement(
  'main',
  {
    id: userEmail.replace('@', '-'),
  },
  'Hello World'
);
```

**Note that when we compile the code, it doesn't actually get *评估*.** We've written some logic which will turn that `userEmail` string into `"sumeet-thegreat.com"`, replacing the `@` character with a `-`, but that only happens when we *运行 * 代码。

何时 JSX 编译到 JS我们复制了所有的东西 `{` 和 `}`。我们不调用任何函数或运行任何逻辑。 这发生在以后,当处理 JavaScript 在浏览器中运行。

这是区别于 *compile-time* (代码运行于浏览器之前发生的代码处理)和 *run-time* (浏览器中发生的代码执行).

### 强迫类型

跑步时 React 在表达槽中提供属性时,会根据需要自动转换类型。

例如,这两个要素是相同的:

```jsx
// This works:
<input required="true" />

// And so does this!
<input required={true} />
```

第一个例子是,我们正在设定 `required` 属性等于字符串 `"true"`。在第二个例子中,它等于 *boolean* 属性 `true`内。 HTML,值必须是字符串,所以布尔 `true` 转换为字符串 `"true"`.

同样,我们可以通过数字或字符串来表示数字属性:

```jsx
// ✅ Valid
<input type="range" min="1" max="20" />
// ✅ Valid
<input type="range" min={1} max={20} />
```

> 布尔属性
>
> 内 HTML,可以设置属性到 `true` 只指定密钥, 像这样:
>
> ```html
> <input required>
> ```
>
> 这一模式已在 JSX;这两个要素等同:
>
> ```jsx
> <input required />
> <input required={true} />
> ```
>
> 说实话,虽然, **I don't recommend doing this.** 我宁愿写出来,写出来 `required={true}`.
>

>
> 为了理解原因 我觉得值得考虑一下 JavaScript 当我们只提供钥匙,而不是价值。
>
> 例如:
>
> ```js
> const name = 'Spot';
> const dog = { name };
>
> console.log(dog);
> → { name: 'Spot' }
> ```
>
> 当涉及到 JavaScript 对象, `{ name }` 等同为 `{ name: name }`,而不是 `{ name: true }`.
>
> JSX 有点混合 HTML 和 JS,因此对于新的开发者来说,它可能含糊不清。 如果你看着 JSX 通过一个 HTML 镜片,你期望值是 `true`但是如果你通过一个 JavaScript 镜片,你会期望 值等于键。
>
> 事实上,甚至有人谈到对“仅属性”语法的贬值。 JSX,消除这一模糊之处。 最终球队决定暂时保留,但如果这个将来被移除,我也不会感到惊讶.
>
> 所以,为了让事情尽可能简单 和未来的防守, 我选择写出全部的事情, `required={true}`.
