# 任务V. 变异

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/11-assignment-vs-mutation

那个 `const` 关键词在 JavaScript 用于宣布一个常数。 常数往往被认为是“无法改变的变数”:

```js
const hi = 5;

hi = 10;
// 🛑 Uncaught TypeError: Assignment to constant variable.

console.log(hi);
// -> 5
```

奇怪的是,当我创造一个 *object* 使用康斯特,我可以自由改变它:

```js
const person = {
  name: 'Hassan',
};

person.name = 'Sujata';
// Seems to work?? 🤔

console.log(person);
// -> { name: 'Sujata' }
```

为什么我能够改变 `person` 变量 ? 我曾经 `const`!

为了理解这种明显的矛盾,我们需要了解: *assignment* 和 *mutation*。这是一个核心概念。 JavaScript,以及 *so many things* 当你明白这种区别时,就更有意义。

我们走!

## 作为标签的可变名称

所以,这里有一个完全有效的 JavaScript 程序 :

```js
5;
```

这里还有一个:

```js
['apple', 'banana', 'cherry'];
```

正如我们之前学到的, JavaScript 程序由语句组成,语句有“表达槽”。 在这两种情况下,声明均无内容。 *but* 一个表达槽。 我们正在创造一些 *stuff* (一个数字,一个数组)并存储在记忆中.

然而,这些计划并不十分有用。 我们无法访问我们创造的数据!

变量可以让我们在所创造的东西上贴上标签,这样我们以后可以参考:

```js
// Create it now...
const fruits = ['apple', 'banana', 'cherry'];

// ...and access it later:
console.log(fruits);
// -> ['apple', 'banana', 'cherry']
```

当我第一次学习编程时,我以为代码是从左到右执行的:首先我们创建一个 `fruits` 变量,像一个空框,然后我们在那个框内组装我们的阵列。

事实证明,这不是真的 一个正确的心理模型。 更准确的说法是,阵列先被创建,然后我们指向我们 `fruits` 标签在它。

> “可变性”?
>
> 在此过程中,我将使用“可变”一词来指给数据的任何名称,无论我们是否使用 `let` 或 `const`:
>
> ```js
> // This is a variable:
> let age = 26;
>
> // This is a variable too:
> const favouriteColor = 'hotpink';
> ```
>
> 我承认这令人困惑;“可变”一词意味着某种东西可以 *vary!* 不幸的是,“可变”一词是既定的统称。 JavaScript,包括两者 `let` 和 `const` (以及堕落者) `var` 关键词).

## 更改标签

当我们使用 `let` 为了创建变量,我们可以更改标签中所指的“东西”。

例如,我们可以指出我们的 `fruits` 标签在新值上 :

让

果实

['苹果','香蕉','樱桃']

['durian', '茄子', 'fig']

[亲爱的。

27

无效

![](../../images/12_javascript_primer_14_01_reassignable_thumbnail.png)

这叫做 *re-assignment.* 我们说的是,实际上, `fruits` 标签应指 *entirely different value:*

```js
// We start with a labeled array:
  let fruits = ['apple', 'banana', 'cherry'];

// ⚠️⚠️⚠️⚠️
// Pick a different option from the list above
// to see how it translates in code!
```

我们不修改 *data*我们正在修改 *label*我们把它从原来的阵列中分离出来,然后连接到一个新的阵列。

相对地,变量创建于 `const` **cannot be reassigned:**

针头

果实

['苹果','香蕉','樱桃']

['durian', '茄子', 'fig']

无效

![Diagram showing that the “fruits” constant is locked to a specific value.](../../images/12_javascript_primer_14_02_diagram_showing_that_the_fruits_constant_is_locked_to_a_specific_value.png)

这是根本的区别 `let` 和 `const`。当我们使用 `const`,我们创建了一个不可破坏的链接 一个变量名称和一块数据。

**Here's the thing, though:** 我们还可以修改数据本身! 只要标签完好无损

例如,在一个阵列中,我们可以不带问题地从该阵列中添加/移动项目。 那个 `fruits` 变量仍然连接到相同的数组 :

针头

果实

添加项目

删除项目

[

苹果酱

]

在代码中,这个看起来是这样的:

```js
// Point the `fruits` label at this array:
const fruits = ['apple'];

// ⚠️ Click the “Add Item” button to mutate the array!
```

这叫做 *mutation.* 我们正在通过添加/删除项目来编辑阵列的值.

这里还有一个例子,用一个对象代替一个数组. 我们可以编辑密钥/ 值 *within* 对象,只要标签一直指向同一对象:

针头

事件

{

标题 :

,

启动时间 :

"2023-05-29T16:00:00" 兹"

,

持续时间:

4

,

确认:

真实

,

}

**You can edit the `title` property.** 这相当于: JS 代码 :

```js
const event = {
  title: 'Change me!',
  startsAt: '2023-05-29T16:00:00Z',
  duration: 4,
  confirmed: true,
};
```

**There's a fundamental distinction between *改派*** (pointing a variable name at a new thing) **和 *mutation*** (editing the data within the thing)**.**

当我们创建一个常数与 `const`,我们可以100%确定变量永远不会是 *re-assigned*但是在变异时没有承诺 **`const` doesn't block mutation at all.**

**There's one more wrinkle here, too:** “原始”数据类型,如字符串和数字 *immutable*这使得事情更加混乱。 下节讨论.

> 冻结对象和阵列
>
> 所以,令人沮丧的是, `const` 关键词不会保护我们免于突变 有没有其他方法来保证 我们的数据不会被编辑?
>
> 来了! 这方法很实用 [Object.freeze()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze):
>
> ```js
> // With arrays:
> const arr = Object.freeze([1, 2, 3]);
>
> arr.push(4);
> console.log(arr);
> // -> [1, 2, 3]
>
>
> // With objects:
> const person = Object.freeze({ name: 'Hassan' });
>
> person.name = 'Sujata';
> console.log(person);
> // -> { name: 'Hassan' }
> ```
>
> 据我所知, `Object.freeze()` 是防弹的 无法使用这种方法修改已被冻结的对象/阵列.
>
> 请注意,这只能实行“停放”冻结。 它不会冻结深沉的物体或阵列.

## 原始数据类型

迄今为止,我们所看到的所有例子都涉及到了物体和阵列. 但如果我们有一个“原始”数据类型,比如字符串、数字或布尔值呢?

举个例子:

```js
let age = 36;

age = 37;
```

我们该怎么解释? 难道我们 *reassigning* 联合国 `age` 标签为新值, 或者是我们 *mutating* 此数字, 编辑 `36` 将会是 `37`?

**Here's the deal:** 所有原始数据类型 JavaScript 已经 *immutable*。不可能“编辑”一个数字的价值。 我们只能将变量重新指定为不同的值.

我是这样想的: 假装有一大串可能的数字。 我们指派了 `age` 变量为36号,但我们可以将其指向我们清单上的任何其他数字:

让

年龄

30

31

32

33

34

35

36

37

38

39

40

41

42

![](../../images/12_javascript_primer_14_03_infinite_number_picker_thumbnail.png)

说清楚,浏览器不会 *literally* 有一大索引 所有可能的数字。 我想在这里说明的是 *numbers themselves* 无法改变。 我们只能改变标签指向的号码。

对所有原始值类型都是如此,包括字符串,布尔值,无效等.

> 思想实验
>
> 如前所述,原始价值“不可改变”于 JavaScript;不能编辑.
>
> 但是如果他们可以呢? 语法会是什么样子,如果数字本身 *could* 变异?
>
> 看起来像这样
>
> ```js
> // Edit the value of the number 36:
> 36 = 37;
>
> // The number 36 no longer exists!
> console.log(36); // 37
> ```
>
> 整个想法是: *fundamentally changes that value*。当我们突变一个物体时,我们改变该物体的“静态”,当我们提到它们时,我们可以看到这些变化:
>
> ```js
> const me = { age: 36 };
> me.age = 37;
>
> console.log(me);
> // -> { age: 37 }
> ```
>
> 所以,如果我们 *could* 将原始值在 JavaScript意思是绝对是覆盖某些数字 这样它们就不会再被引用了
>
> 这显然令人困惑和无济于事,这就是为什么原始人无法改变 JavaScript.
