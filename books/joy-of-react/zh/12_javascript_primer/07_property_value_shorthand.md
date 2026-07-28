# 属性值

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/05-property-value-shorthand

现代对象 JavaScript 他们的袖子上有个小把戏 这是件小事,但是如果你不知道,它会引起 *a lot* 混乱。

假设我们有以下代码:

```js
const name = 'Ahmed';
const age = 26;

const user = {
  name: name,
  age: age,
};

console.log(user);
// { name: 'Ahmed', age: 26 }
```

我们正在创造一个 `user` 两个属性的对象, `name` 和 `age`我们把这些属性分配给同名变量。

感觉有点多余,不是吗? 我们正在分配 `name` 改为: `name`,并指定 `age` 改为: `age`.

现代 JavaScript 给我们一个方便的短手 我们能使用在这种情况下:

```js
const name = 'Ahmed';
const age = 26;

const user = {
  name,
  age,
};

console.log(user);
// { name: 'Ahmed', age: 26 }
```

这被称为 *property value shorthand*。在创建对象时,如果值与属性相同,我们可以省略。

最终结果相同,但稍多一点。
