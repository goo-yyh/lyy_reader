# 与 DOM 交互

文档对象模型（DOM）把 HTML 文档表示为一棵节点树。浏览器 API 允许 JavaScript 选择、创建、更新、移动和删除这些节点。

React 通常根据声明式描述来完成这些操作。直接操作 DOM 仍然值得理解：它能帮助我们看清 React 在协调什么，也适用于聚焦、测量、媒体和第三方小组件等命令式集成。

## 选择元素

`querySelector` 返回第一个匹配元素；没有匹配项时返回 `null`：

```js
const dialog = document.querySelector('[data-dialog]');

if (dialog === null) {
  throw new Error('Expected the dialog to exist');
}
```

参数是 CSS 选择器。可以从 `document` 开始搜索，也可以从某个元素开始：

```js
const header = document.querySelector('header');
const firstHeaderLink = header?.querySelector('a');
```

可选链会在 `header` 为 `null` 时让第二个结果成为 `undefined`。它并不能证明元素存在；如果代码必须获得该节点，就应该显式检查并报错。

`querySelectorAll` 返回一个静态 `NodeList`，其中包含当前的所有匹配项：

```js
const enabledButtons = document.querySelectorAll(
  'button:not(:disabled)'
);

enabledButtons.forEach((button) => {
  button.classList.add('ready');
});
```

查询之后新增的元素不会自动进入这份列表。需要最新快照时，应重新查询。

## 安全地更新元素

应选择最能表达修改意图的 API：

```js
const status = document.querySelector('[data-status]');

if (status !== null) {
  status.textContent = 'Online';
  status.classList.remove('offline');
  status.classList.add('online');
  status.setAttribute('aria-live', 'polite');
  status.dataset.state = 'connected';
}
```

- `textContent` 在不解析 HTML 的情况下读写文本。
- `classList` 可以添加、删除、切换或替换单个 class。
- `setAttribute` 处理 `aria-live` 之类的属性。
- `dataset.state` 对应 `data-state` 属性。

不要用 `innerHTML` 插入不受信任的字符串。它会解析标记，并可能产生跨站脚本漏洞。文本应使用 `textContent`，结构应使用 `createElement`。

## 创建、附加和删除元素

`createElement` 会创建一个尚未附加的元素。只有把它接入文档后，用户才能看到它：

```js
const list = document.querySelector('[data-items]');

if (list === null) {
  throw new Error('Expected an item list');
}

const item = document.createElement('li');
item.textContent = 'Learn DOM fundamentals';
item.classList.add('item');

list.append(item);
```

`append` 接受节点和字符串。相关方法还有 `prepend`、`before`、`after` 和 `replaceWith`。

把已附加节点加入另一个位置会移动它，因为一个 DOM 节点只能有一个父节点。使用 `remove()` 删除节点：

```js
item.remove();
```

需要插入很多节点时，可以先在 `DocumentFragment` 中构建，再一次性附加：

```js
const fragment = document.createDocumentFragment();

for (const label of ['Alpha', 'Beta', 'Gamma']) {
  const item = document.createElement('li');
  item.textContent = label;
  fragment.append(item);
}

list.append(fragment);
```

## React 中的 DOM 所有权

不要随意修改由 React 管理的节点。下一次渲染时，React 可能覆盖这些修改，因为 JSX 树仍然是事实来源。

应用界面应使用状态和 JSX。对于狭窄的命令式操作，可以使用 ref 和 effect：

```jsx
import { useEffect, useRef } from 'react';

function SearchField() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return <input ref={inputRef} aria-label="Search" />;
}
```

React 提交元素后，effect 会在浏览器中运行。事件订阅和第三方小组件也应放在 effect 中，并提供相应清理。

## 练习

给定以下 HTML，让第一个按钮添加带编号的列表项，让第二个按钮删除最后添加的列表项。不要使用 `innerHTML`。

```html
<button type="button" data-add>Add item</button>
<button type="button" data-remove>Remove last</button>
<ul data-items></ul>
```

## 解答

```js
const addButton = document.querySelector('[data-add]');
const removeButton = document.querySelector('[data-remove]');
const list = document.querySelector('[data-items]');

if (addButton === null || removeButton === null || list === null) {
  throw new Error('The item controls are incomplete');
}

let nextNumber = 1;

addButton.addEventListener('click', () => {
  const item = document.createElement('li');
  item.textContent = `Item ${nextNumber}`;
  nextNumber += 1;
  list.append(item);
});

removeButton.addEventListener('click', () => {
  list.lastElementChild?.remove();
});
```

列表拥有其中的子节点，因此 `lastElementChild` 可以确定要删除的节点。当列表为空时，可选链会让删除操作成为无操作。
