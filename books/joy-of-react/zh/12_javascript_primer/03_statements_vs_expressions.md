# 声明与表达式

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/02-statements-vs-expressions

工作时 React我们被允许放置 *expressions* 在我们 JSX但我们不能放 *statements*因此,理解两者之间的区别至关重要!

## 表达式

其核心是,一个表达方式有点 JavaScript 代码 **produces a value.**

例如,这些都是表达式:

- 1
  
  生产
  
  1
- "哈罗"
  
  生产
  
  "哈罗"
- 5 * 10
  
  生产
  
  50
- 数字 > 100
  
  - 无论是生产
  
  真实
  
  或
  
  虚假
- 开心吗?
  
  - 产生一个emoji
- [1, 2, 3]. pop( ).
  
  生成数字
  
  3

表达式可以包含表达式. 例如,在这个块中的 JS 密码? 猜猜看,接着 *drag the slider* 看到他们各自强调:

突出显示的表达式

## 发言

页:1 JavaScript 程序由语句组成。 每个语句都是对计算机的指令,以做特定的事情.

下面是一些发言的例子。 JavaScript:

```js
let hi = 5;
```

```js
if (hi > 10) {
  // More statements here
}
```

```js
throw new Error('Something exploded!');
```

我想的是这样的: 发言是僵硬的结构, 将我们的程序团结在一起, 而表达则填充细节。

语句往往有用于表达的"槽". 我们可以把任何我们喜欢的表达 放在那些插槽。

例如,宣布变量有一个表达式槽:

```js
let hi = /* some expression */;
```

我们可以使用我们刚才在那段时间里看到的任何表达:

```js
let hi = 1;
let hi = "hello";
let hi = 5 * 10;
let hi = num > 100;
let hi = isHappy ? "🙂" : "🙁";
let hi = [1, 2, 3].pop();
```

在有效语法方面,表达式是: *interchangeable*如果一个语句有表达槽,我们可以放 **any** 表达式,代码会运行。 我们不会得到一个语法错误。

*That said,* 我们仍然可以遇到其他问题。 例如,以下代码在策略上是有效的,但是如果我们尝试运行它,我们会崩溃浏览器标签,因为它会产生无限的循环:

```js
while ("hello") {
  // Because “hello” never changes, this loop will
  // run over and over until the script crashes.
  // Syntactically valid, but still problematic.
}
```

声明一般以分号结尾,该分号标志着声明的结束. 如果被省略,浏览器会在运行代码前自动添加. * 分号对于某些语句是不必要的,比如 `if` 声明, `while` 循环和函数声明。

### 一个小把戏

想知道有没有 JS 是表达还是声明? 试着登出它!

```js
console.log(/* Some chunk of JS here */);
```

如果运行,代码是 *expression*。如果你得到一个错误,这是一个 *statement* (或可能无效) JS).

作为奖金,我们甚至可以看到表达式决心是什么,因为它会在浏览器控制台上打印!

这样做是因为 **all function arguments must be expressions.** 表达式产生一个值,该值将传递到函数中. 语句不产生值,因此不能用作函数参数.

即使作为一个有经验的开发者,我信赖一个 *ton* 打开 `console.log`这是一个非常多用途的工具!

## 作为声明的表达方式

以下是一个表达式: `1 + 2 + 3`.

如果我们创造了一个 JS 仅包含此表达式的文件 ? 假设我们保存以下内容: `test.js`:

```js
1 + 2 + 3
```

这个文件有多少个声明? 零还是一个?

交易是这样的:表达方式不能单独存在. 他们是 *always* 说明的一部分。 因此,在这种情况下,我们有一个声明 看起来像这样:

```js
/* expression slot */;
```

每篇声明都是具体的指令. 在这种情况下,这个语句告诉计算机"执行这个表达槽中的表达式".

当我们运行这个代码,表达式 `1 + 2 + 3` 填充此槽,计算机执行程序,运行表达式并生成数字 `6`.

为了把要点带回家,这里有一套声明,每个声明都有不同的目的:

```js
// Statement 1: Create a variable
let hi = /* expression slot */;

// Statement 2: Return a value in a function
return /* expression slot */;

// Statement 3: Loop until the provided expression is falsy
while (/* expression slot */) { }

// Statement 4: Execute the provided expression
/* expression slot */;
```

通常,教程会错误地说表达式是表达式,但这并不完全正确. 表达和声明是不同的事物. 但是,一个声明可以环绕一个表达式而不提供任何额外的字符, **like wrapping a sandwich in clear shrink wrap.**

---

这种区分需要一段时间才能真正直观,但这里是重要的外卖:

- 表达式
  
  生成一个值。
  
  我们可以登录它们,指定它们为变量,或者将它们传递给函数. 每当看到表达槽时,我们可以弹出表达式。
- 发言有:
  
  指示要做某件事
  
  ,比如声明变量或运行一个循环。 我们只能把发言放在非常具体的地方。
