# Truthy 与 Falsy 值

条件接受任意 JavaScript 值。语言会把这个值转换为布尔值，以决定运行哪个分支：

```js
const user = { name: 'Ada' };

if (user.name) {
  console.log('The user has a non-empty name');
}
```

`user.name` 是字符串，但非空字符串是 truthy 值。

## Falsy 值

几乎所有 JavaScript 值都是 truthy。标准 falsy 值如下：

```js
false;
0;
-0;
0n;
'';
null;
undefined;
NaN;
```

空数组和空对象是 truthy，因为所有对象都是 truthy：

```js
Boolean([]); // true
Boolean({}); // true
```

空白字符仍然是字符串内容，所以 `' '` 也是 truthy。

## 显式转换为布尔值

`Boolean` 可以清晰表达有意进行的转换：

```js
Boolean('hello'); // true
Boolean(''); // false
Boolean(0); // false
Boolean(12); // true
```

双重否定也会进行同样的转换：

```js
!!'hello'; // true
!!0; // false
```

第一个 `!` 完成转换并取反，第二个再次取反。应选择在当前代码中最清晰的形式。

## 缺失值不等于 Falsy 值

使用 `||` 提供默认值会替换所有 falsy 值：

```js
const savedVolume = 0;
const volume = savedVolume || 0.5;

console.log(volume); // 0.5, probably unintended
```

如果只有 `null` 或 `undefined` 表示“缺失”，应使用空值合并：

```js
const volume = savedVolume ?? 0.5;

console.log(volume); // 0
```

空字符串、`false` 和 `0n` 也存在同样的区别。选择 fallback 之前，应先确定业务领域是否把它们视为有效值。

## 练习

实现 `normalizePreferences`，让显式音量 `0` 和显式 compact 值 `false` 保持不变。只有相应值为 nullish 时，才使用 `0.8` 和 `true`。

```js
normalizePreferences({ volume: 0, compact: false });
// { volume: 0, compact: false }

normalizePreferences({});
// { volume: 0.8, compact: true }
```

## 解答

```js
function normalizePreferences(preferences) {
  return {
    volume: preferences.volume ?? 0.8,
    compact: preferences.compact ?? true,
  };
}
```

`||` 会错误替换两个有效的 falsy 值。`??` 只会在值为 `null` 或 `undefined` 时回退。
