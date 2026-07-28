# 箭头函数

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/04-arrow-functions

历史上,功能于 JavaScript 已使用 `function` 关键字 :

```js
function exclaim(string) {
  return string + '!';
}
```

2015年,该语言收到了用于创建函数的替代语法: **arrow functions.** 他们看起来像这样:

```js
const exclaim = string => string + '!';
```

箭头函数是由来自其他功能编程语言的lambda函数启发的. 他们的主要好处是他们更短,更清洁. 减少“功能杂乱”可能看起来是微不足道的好处, 例如:

```js
const arr = ['hey', 'ho', 'let\'s go'];

// This:
arr
  .map(function(string) {
    return string + '!'
  })
  .join(' ');

// …Becomes this:
arr
  .map(string => string + '!')
  .join(' ');
```

## 箭头函数规则

箭头的功能乍一看可能看起来是直截了当的,但有一些“gotchas”需要注意。 被这些规矩绊倒是很常见的

### 短式对长式

箭头功能有两种:短形和长形.

简表如下:

```js
const add1 = n => n + 1;
```

这里的长式:

```js
const add1 = n => {
  return n + 1;
};
```

我们选择采用长式,增加卷曲支架(`{ }`)围绕函数体。

这两种形式的根本区别在于:

- 短形函数体
  
  必须是单一的表达式。
  
  这个表情是
  
  自动返回。
- 长形函数的躯体
  
  可包含一些声明。
  
  我们需要
  
  手动指定返回。

在上一节课中, [“Statements vs. Expressions”](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/02-statements-vs-expressions),我们涵盖了发言和表达的区别。 理解这种区分会更容易理解这两种箭形功能形式到底是怎么回事.

有了短形,我们的函数体由单一的表达式组成,这个表达式将被返回. 这有时被称为“隐性”返回,因为没有 `return` 关键词

当我们加满括号时(`{` `}`),我们创建了一组声明. 我们可以在这里发表我们想要的发言。 我们需要具体说明使用 `return` 语句。

有趣的是,如果我们尝试添加 `return` 关键词 *short-form* 语法,我们会得到一个语法错误:

```js
const add1 = n => return n + 1;
// Uncaught SyntaxError: Unexpected token 'return'
```

为什么这是个错误? 那个 `return n + 1` 是一个 *statement*,而不是一个 *expression*。简短的形式需要一个表达式。 我们不允许在那里发表声明。

> 双胞胎而不是 s?
>
> 有时,我们会看到箭头功能 这样写:
>
> ```js
> const shout = sentence => (
>   sentence.toUpperCase()
> );
> ```
>
> 我们用括号是什么意思?`(` `)`而不是卷曲支架(`{` `}`)?
>
> 可以添加括号来帮助我们格式化. 通过添加parens,我们可以将返回的表达式推向新的一行. 因此,我们仍然在使用短式的“隐性”返回结构,但我们正在调整结构,使之更易读取。
>
> 换句话说,这两个功能是相同的:
>
> ```js
> // On multiple lines, with parens:
> const shoutWithParens = sentence => (
>   sentence.toUpperCase()
> );
>
> // Or, in a single line without parens:
> const shoutWithoutParens = sentence => sentence.toUpperCase();
> ```

### 可选参数括号

如果箭头函数使用单个参数,括号是可选的:

```js
// This is valid:
const logUser = user => {
  console.log(user);
}

// This is also valid:
const logUser = (user) => {
  console.log(user);
}
```

如果有一个以上的参数,括号是强制性的:

```js
const updateUser = (user, properties, isAdmin) => {
  if (!isAdmin) {
    throw new Error('Not authorized')
  }

  user.setProperties(properties);
}
```

如果我们有的话,括号也是强制性的 *no* 参数 :

```js
const sayHello = () => console.log('Hello!')
```

### 无糖功能

内 JavaScript传统功能的袖子上还有几招

例如,函数可以用作构造器:

```js
function Car(make, model) {
  this.make = make;
  this.model = model;

  return this;
}

new Car('honda', 'civic');
// Produces a new `Car` instance:
//   Car {make: 'honda', model: 'civic'}
```

箭头功能是轻量级,低脂肪,无糖功能. 它们不能用作建造者. 他们没有自己的原型.

这是好消息: **when you work with modern React, you don't have to worry about any of this stuff.**

因为它没有关系 React 我们不会太深入到这里

## 隐性返回对象

假设我们有一个函数返回对象:

```js
function makeObject() {
  return {
    hi: 5,
  };
}
```

当我们尝试把它转换成一个短形式的箭头函数时,发生了一些有趣的事情:

```js
const makeObject = () => { hi: 5 };
```

有两种方法我们可以解释这个代码:

- 返回对象的短形箭头函数,
  
  嗨,5号
- 带有单语句的长形箭头函数,
  
  嗨,5号

问题在于卷曲支架`{}`用于两个目的: JavaScript用于标注对象,但 *also* 用于创建块, 如 `if` 发言。

当卷轴跟随箭头`=>`页:1 JS 引擎假设我们在创建一个新块, 所以我们会得到一个语法错误,因为 `hi: 5` 无效 JS 语句。

如果我们想隐含地还原一个对象,我们需要将其置于括号内:

```js
const makeObject = () => ({ hi: 5 });
```

内 JavaScript,括号中可以添加任何表达式,以改变其评价顺序。 在这种情况下,我们并不关心评价命令,只需要明确我们试图通过一个表达.

同样,当短形式表达方式太长,不能与单行合用时,通常用括号包裹:

```js
const matchedItem = items.find(item => (
  item.color === 'red' && item.size === 'large'
));
```

我们可以包装任何 *expression* 在括号中, 但我们不能包 *block* 在括号中。 所以,当我们包装 `{}` 字符在 parens 中,引擎可以发现我们试图创建一个对象,而不是一个块.
