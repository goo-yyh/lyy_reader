# 与三年级

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/07.03-ternary

那个 `&&` 操作员允许我们在满足条件时有条件地做一些东西. 但如果我们想做点什么 *else* 如果条件 *isn't* 认识了?

比如说,假设我们在建造一个管理仪表板。 如果用户被登录,我们想要制作图表和表格以及所有东西。 如果他们是 *not* 登录后,我们想发出一个短信息,要求他们登录.

我们 *could* 使用两个 `&&` 操作员,像这样:

```jsx
function App({ user }) {
  const isLoggedIn = !!user;

  return (
    <>
      {isLoggedIn && <AdminDashboard />}
      {!isLoggedIn && <p>Please login first</p>}
    </>
  );
}
```

这行得通,但有点乱 幸运的是,我们可以使用 **ternary operator** 帮助我们。

是这样的:

```jsx
function App({ user }) {
  const isLoggedIn = !!user;

  return (
    <>
      {isLoggedIn
        ? <AdminDashboard />
        : <p>Please login first</p>}
    </>
  );
}
```

三角操作员不是新手,而是其中的一部分 JavaScript 1996年推出"互联网探索者3"以来的语言!. 但很长一段时间以来, 这是一个相当模糊的语言特征。

特别有用 React 上下文,因为它使我们能够将逻辑嵌入我们内部 JSX。因为三角操作员是一个 *operator* 代替 *statement*,可以在内部使用 JavaScript 表达法。

三位操作员由三部分组成:

```
condition ? firstExpression : secondExpression
```

若为 `condition` 是真实的,第一个表达式将是被评价的表达式. 如果它是falsy,第二个表达式会被评价代替.

> 短路
>
> 快速问题:当以下代码运行时,你认为会发生什么?
>
> ```jsx
> console.log('condition')
>   ? console.log('first condition')
>   : console.log('second condition');
> ```
>
> 哪个日志会开火? 什么顺序?
>
> 仔细考虑一下,然后扩充这一节,以显示答案:
>

>
> ```
> condition
> second condition
> ```
>
> 首先,需要对此条件进行评估,以便我们知道要遵循哪个"分支". 全体 `console.log` 表达式评价到 `undefined`,这是一个 falsy 值,所以"第二个条件"分支被遵循.
>
> 有趣的是第一个分支的代码 *is never executed*我们永远不会看到 "第一条件" 在我们的操纵台。
>
> 那个 `&&` 操作员的工作方式大致相同:
>
> ```jsx
> false && console.log('I will never run!');
> // Nothing is logged
> ```
>
> 当评估者看到左手值是falsy时,它就会"短路",忽略之后出现的一切.
>
> 换句话说,这样做是安全的:
>
> ```jsx
> const networkRequest = isLoggedIn && fetch('/user/login-details');
> ```
>
> 那个 `fetch()` 调用将仅在 `isLoggedIn` 没错 因此我们不必担心"浪费"的网络请求.
