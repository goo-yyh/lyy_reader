# 切换/ 大小写

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/07.01-switch-case

在最后一个例子中,我们的减员由一堆假设/假设的声明组成:

```js
function reducer(todos, action) {
  if (action.type === 'create-todo') {
    return /* ✂️ */;
  } else if (action.type === 'toggle-todo') {
    return /* ✂️ */;
  } else if (action.type === 'delete-todo') {
    return /* ✂️ */;
  }
}
```

这工作很顺利,但是在Redux问题上有一个比较常见的公约: **switch/case statements**.

这里看起来是这样的,如果我们重写这个压缩器来使用开关/大小写:

```js
function reducer(todos, action) {
  switch (action.type) {
    case 'create-todo': {
      return /* ✂️ */;
    }
    case 'toggle-todo': {
      return /* ✂️ */;
    }
    case 'delete-todo': {
      return /* ✂️ */;
    }
  }
}
```

内部 `switch()` 帕伦斯,我们把某种 JS 表达式,可以具有多个可接受的值。 在这种情况下,我们想在不同的逻辑分支之间切换,视其价值而定。 `action.type`.

每个 `case` 中给出了匹配值。 因此,如果 `action.type` 等于 `"delete-todo"`它跳过前两个 `case` 语句,第三个语句被执行。

从功能上来说,它和上面的组合完全一样。 对同一结果来说,这是不同的综合选择.

**But, it happens to be an *难以置信* common convention.*几乎所有我在野外看到的减员 都有一个开关/箱子在里面,检查价值 `action.type`.

有几个家伙需要知道 开关/箱子。

## 添加括号

严格地说,我在上面展示的例子有一些不必要的语法:我们不需要每个字的括号. `case`:

```js
switch (status) {
  case 'loading': // <-- No "{"!
    const showSpinner = !action.invisible;

    return {
      loading: true,
      showSpinner,
    };

  case 'ready':
    return {
      loading: false,
      data: action.data,
    }
}
```

通过加盖的括号,我们创建一个 *scope* 每个案例。 这意味着,任何变量都将在 `case` 将适用于该具体案件。

没有这些小混混,我们可以遇到这样的问题:

```js
switch (status) {
  case 'loading':
    const showSpinner = !action.invisible;

    return {
      loading: true,
      showSpinner,
    };

  case 'ready':
    // 🚫 Uncaught SyntaxError:
    // Identifier 'showSpinner' has already been declared
    const showSpinner = false;

    return {
      loading: false,
      showSpinner,
      data: action.data,
    }
}
```

我们宣布 `showSpinner` 第一个变量 `case`但因为整个 `switch` 是一个大范围,当我们尝试在另一个情况中创建一个同名变量时,我们就会发现一个错误。

当我们加入尖锐的括号,这个问题就解决了:

```js
switch (status) {
  case 'loading': {
    const showSpinner = !action.invisible;

    return {
      loading: true,
      showSpinner,
    };
  }

  case 'ready': {
    // ✅ No problem!
    const showSpinner = false;

    return {
      loading: false,
      showSpinner,
      data: action.data,
    }
  }
}
```

在我的精神模型中,每个 `case` 是它自己的分支,它自己的微型环境。 通过增加尖锐的括号,我们把现实与这个精神模型联系起来. 创建于 `let` 或 `const` 将归入其分支。

## 坠落

因此,有一个完全 困惑的事情 关于切换/病例。

看一下以下片段. 你想在控制台上记录什么?

```js
const n = 2;

switch (n) {
  case 1: {
    console.log(1);
  }
  case 2: {
    console.log(2);
  }
  case 3: {
    console.log(3);
  }
  case 4: {
    console.log(4);
  }
}
```

那个 `n` 等于2,所以我期望2号会被记录下来,对吧?

这样吧 *actually* 登录 :

```
2
3
4
```

默认一旦我们找到匹配的病例 案件内部的代码就会运行... *along with every subsequent case!*

为了避免这种行为,我们需要用特殊的关键词结束每个案件 `break`:

```js
switch (n) {
  case 1: {
    console.log(1);
    break;
  }
  case 2: {
    console.log(2);
    break;
  }
  case 3: {
    console.log(3);
    break;
  }
  case 4: {
    console.log(4);
    break;
  }
}
```

当开关/ 大小写在函数内时, 就像它与 `useReducer`,我们还有另一个选择: 我们可以从整个功能中保释出来,使用 `return` 关键字 :

```js
function reducer(todos, action) {
  switch (action.type) {
    case 'create-todo': {
      return /* ✂️ */;
    }

    case 'toggle-todo': {
      return /* ✂️ */;
    }

    case 'delete-todo': {
      return /* ✂️ */;
    }
  }
}
```

我们没有用 `break` 在这里,但没关系,因为我们中止了整个 `reducer()` 函数调用。 我们不是停止执行开关/大小写,而是停止执行整个函数!

我想提出这一点有两个原因:

1. 有时,当我黑入商业逻辑时,我想在代码完成前运行代码,登录一个值,看看我是否在正确的轨道上. 如果我还没有添加
  
  返回时
  
  我可能会看到一些非常特殊的行为!
2. 在几课中,我们讨论一下艾默. 当与Immer合作时,
  
  换行
  
  关键词比较常见.

## 默认案件

通过切换语句,可以添加默认大小写:

```js
switch (fruit) {
  case 'apple': {
    console.log('Keep the doctor away');
    break;
  }
  case 'banana': {
    console.log("You're the top banana!");
    break;
  }
  default: {
    console.log('Unrecognized fruit');
  }
}
```

如果无一匹配的话 里面的密码 `default` 块会运行。

在Redux中,默认案例是必要的,因为对状态是如何初始化的怪异. 与 `useReducer`然而,我们 *don't* 通常需要默认情况。

令人沮丧的,肯定的 [ESLint 👀](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/05-eslint) 如果开关语句没有默认大小写,配置会发出警告. 规则是 [default-case](https://eslint.org/docs/latest/rules/default-case)我建议在与 `useReducer`.
