# 如果声明

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/07.01-if-else

用卷曲的括号,我们可以添加 JavaScript *expressions* 在我们内部 JSX不幸的是,虽然,我们不能添加 JavaScript *statements*.

因此,这种事情是非法的:

```jsx
function Friend({ name, isOnline }) {
  return (
    <li className="friend">
      {if (isOnline) {
        <div className="green-dot" />
      }}

      {name}
    </li>
  );
}
```

为什么这样不行? 好吧,让我们来考虑 如何汇编下来 JavaScript:

```jsx
function Friend({ name, isOnline }) {
  return React.createElement(
    'li',
    { className: 'friend' },
    if (isOnline) {
      React.createElement('div', { className: 'green-dot' });
    },
    name
  );
}
```

问题是,我们不能放 `if` 语句在这样的函数调用中间——看一个简单的示例,就等于尝试这样做:

```js
console.log(
  if (isLoggedIn) {
    "Logged in!"
  } else {
    "Not logged in"
  }
)
```

(用于更新关于 *expressions* 和 *statements* 输入 JavaScript,查看初级课程 [“Statements vs. Expressions” 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/02-statements-vs-expressions).)

好消息是 我们还可以用 `if` 声明! 但是我们必须把它拉起来 这样它就不会在中间 `React.createElement` 电话 :

```html
function Friend({ name, isOnline }) {
  let prefix;

  if (isOnline) {
    prefix = <div className="green-dot" />;
  }

  return (
    <li className="friend">
      {prefix}
      {name}
    </li>
  );
}

export default Friend;
```

**There's no rule that says that our JSX has to be part of the `return` statement.** 我们绝对可以分配一些 JSX 到一个变量, 在我们组件定义的任何地方!

那个 JSX 编译到此 :

```jsx
function Friend({ name, isOnline }) {
  let prefix;

  if (isOnline) {
    prefix = React.createElement(
      'div',
      { className: 'green-dot' }
    );
  }

  return React.createElement(
    'li',
    { className: 'friend' },
    prefix,
    name
  );
}
```

上面的代码, `prefix` 将指定给 React 元素,或者它不会被定义。 **This works because React ignores undefined values.**

> 未定义属性
>
> 考虑以下代码:
>
> ```jsx
> function Greeting() {
>   let someClass;
>
>   return (
>     <div className={someClass}>
>       Hello World
>     </div>
>   );
> }
> ```
>
> 你期待的标记是什么样子?
>
> 猜测一下,然后扩展本节,看看答案:
>

>
> 以下是: HTML 将制作:
>
> ```html
> <div>
>   Hello World
> </div>
> ```
>
> 在上面的代码中,一个名为 `someClass` 被创建,但它没有给出一个值。 这意味着它决心 `undefined`.
>
> 何时 React 将属性设定为 `undefined`,它完全省略了该属性。 DOM 节点。 而不是给它一个空值 像 `className=""`似乎我们还没试着设定一个值
>
> 对于其他的病态值也是如此,比如 `null` 和 `false`.
