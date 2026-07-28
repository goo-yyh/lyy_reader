# 逻辑运算符与空值运算符

JavaScript 的逻辑运算符会短路，而且返回操作数，并不总是返回布尔值。

## 逻辑与：`&&`

`left && right` 返回第一个 falsy 操作数。如果左侧操作数为 truthy，就会计算并返回右侧操作数：

```js
'ready' && 42; // 42
0 && expensiveOperation(); // 0; function is not called
```

在更长的链中，求值会在第一个 falsy 值处停止。如果前面的值全是 truthy，则返回最后一个操作数。

如果结果必须明确是 `true` 或 `false`，应使用 `Boolean(expression)`。

## 逻辑或：`||`

`left || right` 返回第一个 truthy 操作数：

```js
const avatar =
  userAvatar ||
  teamAvatar ||
  '/images/default-avatar.png';
```

找到 truthy 值后，求值立即停止。如果前面的操作数全是 falsy，则返回最后一个操作数。

因为 `0`、`''` 和 `false` 都是 falsy，所以当它们是有效值时，`||` 不适合提供默认值。

## 空值合并：`??`

只有左侧操作数为 `null` 或 `undefined` 时，`left ?? right` 才会计算并返回右侧操作数：

```js
0 ?? 10; // 0
'' ?? 'Untitled'; // ''
null ?? 'Untitled'; // Untitled
```

这让 `??` 成为处理可空数据时很精确的默认值运算符。

JavaScript 要求直接混用 `??` 与 `&&` 或 `||` 时添加括号：

```js
const label = (customLabel ?? generatedLabel) || 'Untitled';
```

括号也让预期优先级更加明显。

## 逻辑非：`!`

`!value` 会把值转换为布尔值并取反：

```js
!0; // true
!'hello'; // false
```

双重否定完成转换，但保留原本真假含义：

```js
!!'hello'; // true
```

## React 中的条件渲染

下面的模式很常见：

```jsx
{items.length > 0 && <ItemList items={items} />}
```

不要直接把数字放在左侧：

```jsx
{items.length && <ItemList items={items} />}
```

数组为空时，表达式返回 `0`，React 会渲染这个零。比较表达式会产生真正的布尔值，从而避免多余文本。

## 练习

根据以下规则完成 `getDisplayName`：

1. 只要 `explicitName` 不是 nullish，就选择它，即使它是空字符串。
2. 否则选择 `profile.name`。
3. 显示时，把空或缺失的已选值替换为 `"Anonymous"`。

## 解答

```js
function getDisplayName(explicitName, profile) {
  const selectedName = explicitName ?? profile.name;
  return selectedName || 'Anonymous';
}

console.log(getDisplayName('', { name: 'Ada' }));
// Anonymous
```

第一步使用 `??`，因此会选择显式空字符串，而不是 `profile.name`。第二步有意把已选择的空字符串视为不适合显示，并应用最终标签。把选择和值的展示分开，可以让两条规则都清晰可见。
