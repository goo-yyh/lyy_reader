# 对象解析结构

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/05-object-destructuring

对象的解构提供了从对象中提取一些变量的流利方式.

举个例子:

```js
const user = {
  name: 'François Bouchard',
  city: 'Saint-Louis-du-Ha! Ha!',
  province: 'Québec',
  country: 'Canada',
  postalCode: 'A1B 2C3',
};

const { name, country } = user;

console.log(name); // ‘François Bouchard’
console.log(country); // ‘Canada’
```

这实际上与这样做相同:

```js
const name = user.name;
const country = user.country;
```

我们可以拿出我们想要的多少或多少价值。

## 重命名提取值

考虑这种情况:

```js
const name = 'Hello!';

const user = { name: 'Marie-Hélene Pelletier' };

const { name } = user;
// Uncaught SyntaxError:
// Identifier 'name' has already been declared
```

我们试图调整结构 `name` 属性进入自己的变量,但我们遇到了一个问题:已经有一个变量叫做 `name`!

在这种情况下,我们可以 *rename* 打开时的值 :

```js
const name = 'Hello!';

const user = { name: 'Marie-Hélene Pelletier' };

const { name: userName } = user;

console.log(name); // ‘Hello!’
console.log(userName); // ‘Marie-Hélene Pelletier’
```

## 默认值

这里有一个问题:如果我们试图从一个没有定义的对象中解构一个密钥,会发生什么?

```js
const user = { name: 'Marie-Hélene Pelletier' };

const { status } = user;

console.log(status); // ???
```

那个 `user.status` 没有定义,所以 `status` 将设定为 `undefined`.

如果需要, 我们可以使用任务运算符设置默认值 :

```js
const { status = 'idle' } = user;
```

如果 `user` 对象有一个 `status` 属性中,该值将被提取并分配给新的 `status` 不变。 否则 `status` 将被分配到字符串 `"idle"`.

换句话说,这是一个现代版本:

```js
const status = typeof user.status === 'undefined'
  ? 'idle'
  : user.status;
```

## 调整函数参数

假设我们有一个函数,它把一个对象作为第一个参数:

```js
function validateUser(user) {
  if (typeof user.name !== 'string') {
    return false;
  }

  if (user.password.length < 12) {
    return false;
  }

  return true;
}
```

如果我们愿意,我们可以在功能的顶端解析这些值:

```js
function validateUser(user) {
  const { name, password } = user;

  if (typeof name !== 'string') {
    return false;
  }

  if (password.length < 12) {
    return false;
  }

  return true;
}
```

使用 *parameter destructuring*,我们可以在函数参数中进行此解构:

```js
function validateUser({ name, password }) {
  if (typeof name !== 'string') {
    return false;
  }

  if (password.length < 12) {
    return false;
  }

  return true;
}
```

这些代码片段全部3个都是等效的,但许多开发者都享受使用函数参数解构. 特别流行在 React 来解构我们组件中的道具

> 命名参数
>
> 一些语言有"命名参数",其中开发者可以选择将其传递到函数的参数标注.
>
> JavaScript 没有这个特征,因此,可能很难理解不同论点的作用是什么.
>
> 例如,假设你在做一个代码库, 你偶然发现了这个代码:
>
> ```js
> trackSession(user.id, 5, null);
> ```
>
> 为什么此函数收到 `5` (单位:千美元) `null`这是完全神秘的。 我们需要查找这个函数被定义的文件,以了解这些值是什么.
>
> 假设,虽然, `trackSession` 吃了个 *object* 作为它唯一的论据。
>
> 然后它会是这样的:
>
> ```js
> trackSession({
>   userId: user.id,
>   version: 5,
>   additionalMetadata: null,
> });
> ```
>
> 通过提供物品,我们实际上必须给每个值贴上标签! 这与其他语言中的“名声辩论”相当有效。
>
> 当我写一个函数时, 我将经常使用参数解构 特定的,这样我就可以通过一个 *object* 而不是一堆个人论点 这样,更容易理解所提供的数据是什么.

### 重新命名函数参数

更名新创造的变量:

```jsx
const name = 'Hello!';

const user = { name: 'Marie-Hélene Pelletier' };

// Pluck out the `name` property, but define the
// variable as `userName` instead:
const { name: userName } = user;

console.log(name); // ‘Hello!’
console.log(userName); // ‘Marie-Hélene Pelletier’
```

不错的一点对称是,我们可以 *also* 3⁄4 ̄ ̧漯B 我想最清楚的就是举个例子:

```js
function validateName({
  name: userName,
}) {
  return userName.length > 0;
}

validateName({
  name: 'Joyce',
});
```

我们提供 `validateName` 与物体, `{ name: 'Joyce' }`我们提取 `name` 属性来自此对象,但我们也将它重新命名为 `userName`在 `validateName` 函数, `name` 未定义和 `userName` 分配给 `Joyce`.

这是一个相当特殊的东西,但它可以帮助。 内 React,组件需要从 Capital Letter 开始,这样我们就可以使用这个技巧转换小写道具.

以下是模块4的快速预览:

```jsx
// Renames the `icon` prop so that it is accessed as `Icon`
// within the component:
function IconButton({ icon: Icon }) {
  console.log(Icon); // “ArrowRight” component
}

// Rendered as:
<IconButton icon={ArrowRight} />
```

### 默认参数值

和典型的对象解构一样,我们可以提供默认值,用于参数.

举个例子:

```js
function sendApiRequest({ method = 'GET', numOfRetries }) {
  // Stuff
}
```

当我称之为这个功能,我可以提供我自己的价值 `method`:

```js
sendApiRequest({ method: 'PUT', numOfRetries: 4 });
```

或者,如果我想让它和 `GET`我可以完全省略这个

```js
sendApiRequest({ numOfRetries: 4 });
```

> 找到: 必须提供论据
>
> 假设我们添加默认值 *both* 我们函数中的属性:
>
> ```js
> function sendApiRequest({ method = 'GET', numOfRetries = 5 }) {
>   // Stuff
> }
> ```
>
> 然后我们调用此函数而不指定参数,因为我们想要使用所有默认值:
>
> ```js
> sendApiRequest();
> ```
>
> 不幸的是,我们发现一个错误:
>
> 未发生类型错误: 无法读取未定义的属性( 正在读取“ 方法 ”)
>
> 问题是,我们正在分解 `method` 和 `numOfRetries` 来自对象的属性,但当我们调用 `sendApiRequest` 函数,我们不是 *providing* 一个物体。
>
> 下面是同一问题的另一个例子,这可能会使问题更加明确:
>
> ```js
> function sendApiRequest(properties) {
>   // `properties` is undefined, and so we'll get the same
>   // error when we try and extract values from it:
>   const {
>     method = 'GET',
>     numOfRetries = 5
>   } = properties;
> }
>
> sendApiRequest();
> ```
>
> 为了解决这个问题,我们可以设定第一个参数的默认值,即我们正在从下列参数中解析的对象:
>
> ```js
> function sendApiRequest(
>   { method = 'GET', numOfRetries = 5 } = {}
> ) {
>   // Stuff
> }
>
> sendApiRequest(); // ✅ No problem!
> ```
>
> 当我们打电话 `sendApiRequest` 在不通过任何参数的情况下,第一个参数被初始化为空对象。 接下来, `method` 和 `numOfRetries` 属性是使用它们的默认值初始化的,因为它们没有在该空对象中定义。
>
> **This stuff gets pretty complex.** 你当然不会 *need* 利用这些现代语法 我只是想让你知道 这是一个你可能会遇到的问题。
