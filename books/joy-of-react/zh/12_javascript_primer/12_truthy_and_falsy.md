# 真理与法尔西

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/09-truthy-falsy

我们考虑一下 JavaScript 语句 :

```js
const user = {
  name: 'J. Script',
};

if (user.name) {
  console.log('This user has a name!');
}
```

我们有一个用户对象,我们希望根据条件运行一个控制台.log. 条件是 JavaScript 表达式 `user.name`.

有趣的是,我们... `user.name` 这不是布尔值。 用户的名字都不是 `true` 也没有 `false`. 在许多编程语言中,这将是非法操作. 语言如何知道一些随机字符串是否足够?

内 JavaScript,每个值要么是"真实"要么是"虚伪". 一个真实值就是 `true` 当涉及到条件。

大多数值在 JavaScript 说实话 列出所有的病态值会更快:

- 虚假
- 无效
- 未定义
- ''
  
  (空弦乐)
- 0
  
  (和相关价值,如:
  
  0.0
  
  和
  
  -0
  
  )
- 纳恩

上面的代码, `user.name` 是一个真实值,因为它是一个至少具有1个字符的字符串。 除了每个字符串 `''` 真实的。

有点奇怪, `[]` (空阵列)和 `{}` (空物体)是真实值,而不是虚幻值. 这意味着每个对象/阵列都是真实的.

## 转换为布尔

有时,将真实值转换成 `true`,或向 `false`.

最公开的方式是使用 `Boolean()` 构造器 :

```js
Boolean(4); // true
Boolean(0); // false
Boolean([]); // true
Boolean(''); // false
```

还有另一种更常见的方法可以转换为布尔. 而且,如果你不熟悉它, 它可以看起来有点古怪:

```js
!!4; // true
!!0; // false
!![]; // true
!!''; // false
```

`!!` 其实不是 JavaScript 运算符; 我们重复 NOT 运算符(`!`)两次.

我们可以用 `!` 以翻转布尔值 :

```js
!true; // false
!false; // true
```

如果我们使用 `!` 它会将一个真实值翻转到 `false`,或向 `true`:

```js
!4; // false, since 4 is truthy
!0; // true, since 0 is falsy
```

我们可以堆叠多个 `!` 前后翻转的操作符 :

```js
!4; // false
!!4; // true
!!!4; // false
!!!!4; // true
```

来分解这里发生的一切: `!` 被评估,一次一个。 仿佛每集都有画廊,像这样:

```
!(!(!4))
    ^^ !4 resolves to `false`

!(!false)
  ^^^^^^ !false resolves to `true`

!true
^^^^^ !true resolves to `false`
```

我不知道为什么 `!!` 已成为转换为布尔的事实上的标准方式; `Boolean()` 建筑师看起来更直观
