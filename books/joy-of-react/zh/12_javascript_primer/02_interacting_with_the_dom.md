# 与 The 交互 DOM

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/01-dom-operations

使用一个框架最好的东西之一 React 我们不需要大惊小怪 DOM 直接说 我们告诉 React 这是什么 DOM 应该看起来像, React 负责创建/修改/移动/删除 DOM 我们的节点。

说到这里,我认为仍然值得了解一下这些操作是如何运作的. React 毕竟是用它们来对付我们

在这个课中,我们会挖掘一些最常见的 DOM 操作。

## 选择节点

假设我们想要找到一个参考 页面上已经存在的元素。

我们能用这个 `querySelector` 方法 :

```js
// Grab the <body> tag:
const body = document.querySelector('body');
```

`querySelector` 用途 CSS 选择者喜欢 `.some-class` 和 `#some-id`如果你已经写进 CSS,它将与 `querySelector`:

```js
const enabledButton =
  document.querySelector('button:not(:disabled)');

const thirdNavLink =
  document.querySelector('.nav-link:nth-of-type(3)');
```

通常使用这种方法 `document`既然是顶级 DOM 页面上的节点,但我们可以在任何 DOM 节点! 这样我们就可以更精确地搜索:

```js
// Grab the header
const header = document.querySelector('#header');

// Find the first `<a>` tag inside the header
const firstLink = header.querySelector('a');
//                ^^^^^^ header, not document!
```

有时,页面上的多个元素会匹配所提供的查询. `querySelector` 会抓住它发现的第一个 还有另一种方法 [querySelectorAll](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll),它将收集所有匹配元素的类似数组对象。

若为 `querySelector` 找不到匹配的元素,它会返回 `null`.

一旦我们找到一个参考 DOM 节点 我们可以用它做很多事情 让我们来检查一下我们可支配的一些行动.

## 编辑节点

让我们想象一下,我们的用户名单 HTML。如果用户目前在线,则显示一个小绿点。 标记是这样的:

```html
<ul>
  <li id="user-andrew" class="offline">
    Andrew
  </li>
  <li id="user-beatrice" class="offline">
    Beatrice
  </li>
  <li id="user-chen" class="online">
    Chen
  </li>
</ul>
```

假设我们想将第一个用户安德鲁从线下切换到线上,方法是改变 `class` 属性。 我们能用这个 `setAttribute` 方法 :

```html
const node = document.querySelector('#user-andrew');

node.setAttribute('class', 'online');
```

如果我们想在一个元素内修改文本呢? 例如,也许我们想把安德鲁的用户名改为 `Andrew (online)`.

我们可以做到这一点与 `innerText` 属性 :

```js
const node = document.querySelector('#user-andrew');

node.innerText = 'Andrew (online)';
```

`innerText` 是一种可写的财产,而不是一种方法。 我们不再称之为一种功能,而是将其价值重新分配给我们希望包括的文本内容。

## 创建和附加节点

最后,让我们谈谈创造全新的 DOM 从头到尾的节点!

我们可以使用 `document.createElement`:

```js
const element = document.createElement('div');
```

`createElement` 需要1个参数,作为要创建的标记。 我们可以通过任何有效的 HTML 标记(例如) `'a'`, `'ul'`, `'footer'`).

新创建的元素没有属性和内容. 我们可以用我们已经看到的方法和工具加强它。 例如:

```html
const element = document.createElement('div');

element.setAttribute('style', 'color: red;');
element.innerText = "Hello world!";

// Something's missing...
```

**Something curious is happening here, though…** 我们已经创造了一个元素, 但我们没有看到它在任何一页!

原因是,虽然我们已经 *created* (单位:千美元) DOM 节点,我们没有 *attached* 随处可见 它现在在空旷中,漂浮在太空中

我们可以用 `appendChild` 方法 :

```js
const body = document.querySelector('body');
body.appendChild(element);
```

**Try copying this code to the playground above,** 已经存在的密码下面 红色的"Hello World!!"文本应该出现!.

大部分方法,我们已经看到,像 `querySelector` 和 `appendChild`,可以调用任意 DOM 节点。 `createElement` 不同:它只能被调用到 `document` 对象。

为了一个 DOM 节点对用户来说是可见的,必须在 `<body>` 标记。 用户不会看到任何 HTML 页面其他部分的标记。 所以,当我们创建一个元素, 它与文档有关, 但是它不会被看到,直到我们把它附加在某处 `<body>`.

## 摧毁节点

我们可以使用 `remove` 方法 :

```js
const elem = document.querySelector('#some-element');
elem.remove(); /* No more element! 💨 */
```

## 允许 React 为了我们

很高兴知道这些方法的存在 给我们一种感觉 React 正在做下层。 最终,虽然,我们通常不需要做一吨 DOM 操作 React.

**And that's a very good thing.** 我做过很多大型项目 涉及很多实际操作 DOM 不可避免的是,我们用粘糊糊的意大利面条代码 很难追踪到哪个代码在操纵
