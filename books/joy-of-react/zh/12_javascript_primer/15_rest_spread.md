# 休息/ 展开

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/12-rest-spread

在这个课中,我们将涵盖 我最喜欢的两个小节现代 JS 语法 : *rest* 和 *spread*.

哲学上,休息和扩散 做相反的事情。 “恢复”将收集一系列单独的价值观,而“扩展”将解开一套收集的价值观。

两种操作都使用相同的语法,一个三元点(`...`). 令人困惑的是,技术上 *not* 接线员,虽然它真的觉得应该! 为了与正式文献保持一致,我将称之为 *syntax* 而不是一个 *operator*.

> 浏览器支持
>
> 休息参数和扩展语法都有非常好的浏览器支持:它们在所有现代浏览器中都得到了支持.
>
> 如果您需要支持遗留浏览器, 如 Internet Explorer ? 只要您使用一个像 Babel 这样的编译器, 您就不必担心; 您的代码将被编译成一个更友好的语法, 它在所有浏览器上都有效。

## 剩余参数

假设我们在写一个需要 *variable number* 参数。

例如,也许我们想创建一个将添加的函数 **all** 无论有多少人:

```js
addNums(1, 1); // 2
addNums(1, 2, 3, 4); // 10
addNums(1, 10, 100, 1000, 10000); // 11111
```

我们可以通过使用 **rest parameters:**

```js
function addNums(...nums) {
  let sum = 0;

  nums.forEach(num => {
    sum += num;
  });

  return sum;
}
```

`nums` 是一个将所有其他参数集合成数组的单一参数:

```js
function logArgs(...args) {
  console.log(args);
}

logArgs(1, 2, 'hi!');
// logs: [1, 2, 'hi']
```

和任何其他函数参数一样,我们可以随意命名它. 这是常见的 `...rest`但它可能同样容易 `...allTheThings`.

有时,我们会有一个或多个已知/固定的参数,以及几个可变的参数. 我们可以与其他参数同步使用一个休息参数,比如:

```js
function removeFirstArg(first, ...rest) {
  return rest;
}

removeFirstArg(1, 2, 3, 4); // Produces [2, 3, 4]
```

这么说 **there are some rules.** 你只能有一个休息参数 它必须最后。

**Neither of these functions are valid:**

```js
function nope(...firstRest, ...rest) {}

function notAllowed(...rest, second, third) {}
```

## 散开语法

散语法与休息参数相反. 它不是将一组参数收集到一个数组中,而是将一系列数据分散到单个参数中.

例如:

```js
function createDate(year, month, day) {
  return new Date(year, month, day);
}

const myDateInfo = [2020, 01, 01];

createDate(...myDateInfo);
```

我们"解包" `myDateInfo` 因此它提供了3个单个参数,而不是一个单一的数组参数. 这相当于这样做:

```js
const myDateInfo = [2020, 01, 01];

createDate(
  myDateInfo[0],
  myDateInfo[1],
  myDateInfo[2]
);
```

还有 *a bunch* 用来做这个的手提箱

例如,我们可以用它把孩子们从一个阵列复制到另一个阵列:

```js
const myArray = [1, 2, 3, 4];

const arrayCopy = [...myArray];

console.log(arrayCopy); // [1, 2, 3, 4];
console.log(myArray === arrayCopy); // false. Different arrays.
```

那个 `...myArray` 语法将扩展为单个值。 因为我们把它包在方括号里`[ ]`),它将创建一个全新的阵列来持有这些扩展的值.

同样,我们可以使用它来合并两个阵列:

```js
const myNumbers = [1, 2, 3];
const yourNumbers = [4, 5, 6];

const ourNumbers = [...myNumbers, ...yourNumbers];

console.log(ourNumbers); // [1, 2, 3, 4, 5, 6]
```

### 对对象的使用

这个语法的最早版本只和数组一起工作,但现在我们也可以和对象一起使用!

例如,我们可以创建一个现有对象的新副本:

```js
const originalObject = {
  latitude: 1.234,
  longitude: 4.321,
};

const clonedObj = { ...originalObject };
```

我们可以将现有的对象扩展为具有额外属性的新对象:

```js
const sharedCharacteristics = {
  species: 'human',
  location: 'earth',
};

const human1 = {
  ...sharedCharacteristics,
  name: 'Tina',
  eyeColor: 'green',
};

const human2 = {
  ...sharedCharacteristics,
  name: 'James',
  eyeColor: 'brown',
};
```

我们可以合并两个或两个以上这样的物体:

```js
const myObj = { hi: 5 };
const yourObj = { bye: 10 };

const ourObj = { ...myObj, ...yourObj };
console.log(ourObj); // { hi: 5, bye: 10 }
```

### 冲突

当我们分散阵列时,我们不必担心冲突. 我们总是会得到一个新的阵列,它包括每个散射阵列的每个项目:

```js
const arr1 = [1, 2, 3];
const arr2 = [3, 4, 5];

const merged = [...arr1, ...arr2];

console.log(merged);
// [1, 2, 3, 3, 4, 5] <- 6 items
```

物体有点不一样 当多个对象定义同一个密钥时会发生什么?

```js
const obj1 = {
  color: 'red',
  border: '2px solid',
  zIndex: 5,
};
const obj2 = {
  fontSize: '2rem',
  fontWeight: 500,
  zIndex: 10,
};

const merged = { ...obj1, ...obj2 };

console.log(merged);
/*
  {
    color: 'red',
    border: '2px solid',
    fontSize: '2rem',
    fontWeight: 500,
    zIndex: ???,
  }
*/
```

威尔 `zIndex` 设为5还是10? 它如何解决冲突?

它解决了这些问题,将以后的项目优先放在先前的项目之上。 所以在这种情况下, `zIndex` 将设定为 **10**.

我是这样想的: 散开的语法有用 *sequentially*我们传播第一个物体, *then* 第二个对象。

了解这个逻辑,它可以让我们创建可以覆盖的"默认":

```js
const defaultValues = {
  type: 'user',
  password: '12345',
};

const firstUser = {
  ...defaultValues,
  username: 'helloWorld',
};

const secondUser = {
  ...defaultValues,
  username: 'cheeseCrackers',
  password: 'salty-5%-heroic-cheesy-adventure'
};

console.log(firstUser);
/*
  {
    type: 'user',
    password: '12345',
    username: 'helloWorld',
  }
*/

console.log(secondUser);
/*
  {
    type: 'user',
    username: 'cheeseCrackers',
    password: 'salty-5%-heroic-cheesy-adventure',
  }
*/
```

`firstUser` 没有定义密码,所以它会使用默认密码, `12345`. `secondUser` *does* 提供密码,从而覆盖默认值。

重要的是我们传播默认值 *first*。否则,逻辑会被翻转,所有用户都会使用默认密码!

```js
const whoops = {
  username: 'misterSkydive',
  password: '10,000-free-falling-watermelons :O'
  ...defaultValues,
};

console.log(whoops);
/*
  {
    username: 'misterSkydive',
    type: 'user',
    password: '12345',
  }
*/
```

休息/散开的语法非常有力。 我们将看到许多例子,说明如何在整个课程中有效地使用它。
