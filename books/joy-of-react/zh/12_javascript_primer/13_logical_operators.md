# 逻辑运算符

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/10-logical-operators

如果你一直合作着 JavaScript 暂时,你可能已经熟悉And操作员(And操作员).`&&`)和OR运算符(`||`):

```js
const isLoggedIn = true;
const userRole = 'administrator';

if (isLoggedIn && userRole === 'administrator') {
  // This code only runs if BOTH conditions above are truthy
}
```

有很多东西 JavaScript 然而,开发人员并没有意识到这些操作符: **they also act as control flow operators.**

> 练习内容跳过 。

完全有理由期望答案是: `true`:

- 年龄 < 50
  
  决定
  
  真实
- 我的年龄
  
  决定
  
  35
  
  ,这是一个真实值

如果双方都是诚实的,整个事情应该评估到 `true`是吗?

恐怕不会! 那个 `&&` 运算符不是用来产生布尔值的。 它旨在下定决心 **one of the expressions** 在操作员的两侧。

你可以考虑 `&&` 像一个门。 左手执真经者,准经门而行.

当我们连锁多重时,情况会变得更清楚 `&&`合计:

```js
const numOfChildren = 4;
const parkingHasBeenValidated = true;
const signatureOnWaiver = '';

const admissionTicket =
  numOfChildren &&
  parkingHasBeenValidated &&
  signatureOnWaiver &&
  generateTicket();
```

这个链条的第一个表达式是 `numOfChildren`,这是 `4`这是一个真实的价值,所以第一个 `&&` 门是解锁的。

第二个表述是: `parkingHasBeenValidated`,这是 `true`我们穿过第二扇门

第三个表情, `signatureOnWaiver`,是一个空字符串(`''`),是恶臭. 这意味着第三个 `&&` 门一直锁着 我们不能走远了 目前的表达方式, `''`解决了

结果, `admissionTicket` 将分配 `''`选择 `false`.

假设 `signatureOnWaiver` *wasn't* 空字符串 :

```js
const numOfChildren = 4;
const parkingHasBeenValidated = true;
const signatureOnWaiver = 'Becky Chambers';

const admissionTicket =
  numOfChildren &&
  parkingHasBeenValidated &&
  signatureOnWaiver &&
  generateTicket();
```

现在,当我们到达第三个表达式时,我们得到一个真实值(字符串) `"Becky Chambers"`). 最后的大门解锁了

因为所有的门都解锁了,最后的表达会随之传递. `admissionTicket` 将等于万物, `generateTicket` 函数返回。

这就是我们如何设置 完全相同的代码, 但使用如果/else 而不是逻辑操作符:

```js
let admissionTicket;

if (!numOfChildren) {
  admissionTicket = numOfChildren;
} else if (!parkingHasBeenValidated) {
  admissionTicket = parkingHasBeenValidated;
} else if (!signatureOnWaiver) {
  admissionTicket = signatureOnWaiver;
} else {
  admissionTicket = generateTicket();
}
```

`admissionTicket` 将被分配到第一个 falsy 表达式 。 如果我们能穿过所有的大门 `admissionTicket` 将被分配到最后的表达式, **whether it's truthy or falsy.**

这里还有一个有趣的外卖: `generateTicket` 函数只有在我们通过时才被调用 **all the gates.** 在第一个例子中,当 `signatureOnWaiver` 病态的 `generateTicket` 函数从未调用 。

这是因为 **short-circuiting.** 如果一个词之前有一个表达式 `&&` 运算符评估为 falsy 值,其余的表达式被跳过 。 他们不会被处死

以下是一个不太复杂的例子:

```js
false && console.log('I will never run');
```

因为 `false` 是一个 falsy 值,即 `&&` 大门仍然锁着, `console.log` 永远不要开火。 这和控制台一样 `if` 语句 :

```js
if (false) {
  console.log('I will never run');
}
```

## OR 运算符

那个 `||` 接线员就像 `&&` 运算符,有一个关键区别: `||` 不停止提供第一个 *falsy* 数值。 它停止并提供第一个 *truthy* 数值。

例如:

```js
const userImageSrc = null;
const teamImageSrc = null;
const defaultImageSrc = '/images/cat.jpg';

const src = userImageSrc || teamImageSrc || defaultImageSrc;
```

我们检查第一个表情, `userImageSrc`,这是 `null`因为它的病态, `||` 闸门已解锁,我们继续前进。

第二个表达, `teamImageSrc`时, `null`所以第二个 `||` 门锁

一样 `&&`,当我们到达最后的项目, 最终的项目提供 不管它是真实的还是虚伪的。 这样 `src` 将指派给 `defaultImageSrc`.

然而,在这种情况下:

```js
const userImageSrc = '/images/my-avatar.png';
const teamImageSrc = null;
const defaultImageSrc = '/images/cat.jpg';

const src = userImageSrc || teamImageSrc || defaultImageSrc;
```

第一个项目, `userImageSrc`这是事实! 因为这是事实,第一个 `||` 门仍然锁着,而且 `src` 分配给 `userImageSrc`.

这就是我们如何代表这个代码 使用如果/ else:

```js
let src;

if (userImageSrc) {
  src = userImageSrc;
} else if (teamImageSrc) {
  src = teamImageSrc;
} else {
  src = defaultImageSrc;
}
```
