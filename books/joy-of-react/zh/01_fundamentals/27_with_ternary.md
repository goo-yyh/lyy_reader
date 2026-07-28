# 使用三元运算符

条件满足时，`&&` 运算符可以让我们有选择地渲染一段内容。但如果条件**不满足**时还需要渲染另一段内容，该怎么办？

假设我们正在开发一个管理后台：用户登录后，界面应显示图表、表格等完整内容；用户**尚未登录**时，则应显示一条简短消息，提示其先登录。

可以使用两个 `&&` 运算符实现：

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

这种写法可以工作，但略显笨重。更合适的工具是**三元运算符**：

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

三元运算符并不是什么新语法：早在 1996 年 Internet Explorer 3 发布时，它就已经是 JavaScript 的一部分。不过在很长一段时间里，它都算是比较冷门的语言特性。

三元运算符在 React 中尤其有用，因为它能把 if/else 逻辑直接嵌入 JSX。它是**运算符**而不是**语句**，因此可以出现在 JavaScript 表达式内部。

三元运算符由三部分组成：

```js
condition ? firstExpression : secondExpression
```

如果 `condition` 为真值，就计算第一个表达式；如果它为假值，则改为计算第二个表达式。

> 短路求值
>
> 先思考一个问题：运行下面的代码会发生什么？
>
> ```jsx
> console.log('condition')
>   ? console.log('first condition')
>   : console.log('second condition');
> ```
>
> 哪些日志会输出？顺序又是什么？
>
> 先想一想，再查看答案。
>
> ```text
> condition
> second condition
> ```
>
> 首先必须计算条件，才能决定走哪个“分支”。所有 `console.log` 表达式的求值结果都是 `undefined`，它是假值，因此程序会进入 `second condition` 分支。
>
> 值得注意的是，第一个分支中的代码**根本不会执行**，控制台中永远不会出现 `first condition`。
>
> `&&` 运算符的工作方式非常相似：
>
> ```jsx
> false && console.log('I will never run!');
> // Nothing is logged
> ```
>
> 求值器发现左侧是假值后，就会“短路”，忽略后面的所有内容。
>
> 因此，下面这样的写法是安全的：
>
> ```jsx
> const networkRequest = isLoggedIn && fetch('/user/login-details');
> ```
>
> 只有当 `isLoggedIn` 为 `true` 时，才会执行 `fetch()` 调用，所以不必担心产生无意义的网络请求。
