# 字符串内插

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/03-string-interpolation

在以前的版本中, JavaScript,如果我们想要动态创建字符串,我们需要使用添加运算符(`+`):

```js
const userName = 'Mai';
const dynamicString = 'hello ' + userName + '!';
```

这行得通,但有时感觉很阴沉,而且会导致错误(例如忘记其中的空间) `Hello`).

现代 JavaScript 允许我们在字符串内嵌入变量和其他表达式 :

```js
const dynamicString = `hello ${userName}!`;
```

为了使用字符串插值,我们需要使用反键(“% ” )`). If you're using a standard QWERTY North American keyboard, the key is found in the top-left corner, above “Tab”. It shares a key with the tilde (`(原始内容存档于2017-09-29). QQ) 人物.

用反键创建的字符串被称为“ 模板字符串 ”。 在大多数情况下,它们的运作就像其他的字符串一样,但它们有一个超能力:它们可以嵌入动态片段.

我们通过写作在弦中创建动态部分 `${}`划入括号中的任何内容都将被评为 JavaScript [expression](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/02-statements-vs-expressions).

这就是说,我们可以做这样美妙的事情:

```js
const age = 7;
console.log(`Next year, you'll be ${age + 1} years old.`);
```

这就形成了“明年,你8岁”。

> 为甚么退缩.
>
> 你可能会在想: 如果我们能把插图插进去 会不会更简单? *all* 字符串,不管他们使用单引号,双引号,还是反键? 为什么我们需要使用这个怪异的QQ字符来进行字符串插图?
>
> 问题是 **backwards compatibility.**
>
> 那些在网络标准上工作的人真的尽量不改变任何可以打破旧网站的东西. 在以前的版本中, JavaScript,后缀不能作为字符串使用,因此所有旧网站都使用单词或双词.
>
> 由于backticks对于字符串没有被使用,它们能够将这个新的字符串字符作为进行字符串插值的方法. 这样,开发者就可以通过使用回击来"选择"这种新行为,而不会打破可能偶然使用旧网站. `${}` 在他们的绳索中 无意插入任何东西。
