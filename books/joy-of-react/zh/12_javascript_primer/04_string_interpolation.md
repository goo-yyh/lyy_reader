# 模板字面量与字符串插值

模板字面量使用反引号，并能在 `${...}` 中对表达式求值：

```js
const userName = 'Mai';
const greeting = `Hello, ${userName}!`;

console.log(greeting); // Hello, Mai!
```

插值插槽接受任意表达式，具体可参考[语句与表达式](./03_statements_vs_expressions.md)：

```js
const quantity = 3;
const unitPrice = 12;

const message = `${quantity} items cost $${quantity * unitPrice}.`;
```

表达式会先求值，其结果再转换为字符串。对象通常会变成 `"[object Object]"`，因此结构化值应明确格式化。

## 多行字符串

模板字面量会保留换行：

```js
const message = `First line
Second line`;

console.log(message);
```

反引号内部的缩进也会保留。生成用户可见文本时，要检查源代码缩进是否引入了多余空格。

## 转义特殊序列

在反引号前添加反斜杠可以转义它。如果插值标记需要按字面显示，就在 `${` 前写一个反斜杠：

```js
const documentation = `Write \`Hello\` and \${name}.`;

console.log(documentation);
// Write `Hello` and ${name}.
```

模板字面量不会自动让不受信任的内容安全地用于 HTML、SQL、shell 命令或 URL。应使用目标环境要求的转义或参数化 API。构造查询字符串时，应使用 `URLSearchParams`，不要手动插入原始输入。

## 练习

根据以下数据创建句子 `"Ada has 3 unread messages."`。使用模板字面量，并在 `unreadCount` 为 `1` 时使用单数名词。

```js
const user = {
  name: 'Ada',
  unreadCount: 3,
};
```

## 解答

```js
const user = {
  name: 'Ada',
  unreadCount: 3,
};

const noun = user.unreadCount === 1 ? 'message' : 'messages';
const summary = `${user.name} has ${user.unreadCount} unread ${noun}.`;

console.log(summary);
```

两个插值插槽中都是表达式。先单独计算语法形式，能让最终模板保持易读。
