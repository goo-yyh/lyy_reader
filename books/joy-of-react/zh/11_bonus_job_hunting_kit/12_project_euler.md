# 挑战：区间最小公倍数

实现一个函数，返回能被闭区间内每个整数整除的最小正整数。

例如，`smallestMultiple(1, 4)` 是 `12`，因为 12 能被 1、2、3 和 4 整除。

## 验收标准

- 接受两个正整数，顺序不限。
- 包含两个端点。
- 返回数学意义上的最小公倍数。
- 拒绝零、负数、非整数，以及超出 JavaScript 安全整数范围的结果。
- 不要逐个检查所有候选数字。

## 提示

1. `a` 和 `b` 的最小公倍数是 `a / gcd(a, b) * b`。
2. 欧几里得算法通过不断把 `(a, b)` 替换成 `(b, a % b)` 来求最大公约数。
3. 把整个区间归并成一个结果：用当前最小公倍数继续合并下一个整数。

## 参考实现

```js
function greatestCommonDivisor(a, b) {
  let left = a;
  let right = b;

  while (right !== 0) {
    [left, right] = [right, left % right];
  }

  return left;
}

function leastCommonMultiple(a, b) {
  const result = (a / greatestCommonDivisor(a, b)) * b;

  if (!Number.isSafeInteger(result)) {
    throw new RangeError('Result exceeds the safe-integer range');
  }

  return result;
}

function smallestMultiple(rangeStart, rangeEnd) {
  if (
    !Number.isSafeInteger(rangeStart) ||
    !Number.isSafeInteger(rangeEnd) ||
    rangeStart < 1 ||
    rangeEnd < 1
  ) {
    throw new TypeError('Range endpoints must be positive integers');
  }

  const start = Math.min(rangeStart, rangeEnd);
  const end = Math.max(rangeStart, rangeEnd);
  let result = 1;

  for (let value = start; value <= end; value += 1) {
    result = leastCommonMultiple(result, value);
  }

  return result;
}

export default smallestMultiple;
```

如果区间有 `n` 个整数，循环就执行 `n` 次。欧几里得算法相对于参与计算的数值是对数复杂度，对普通区间而言远好于暴力搜索。

## 边界情况与测试

检查 `smallestMultiple(1, 4) === 12`、`smallestMultiple(1, 10) === 2520`、`smallestMultiple(4, 1) === 12` 和 `smallestMultiple(7, 7) === 7`。确认 `0`、`-2` 和 `2.5` 会抛出异常。较大的精确结果最终会超过 `Number.MAX_SAFE_INTEGER`；如果生产代码需要处理它们，应统一使用 `BigInt`，而不是返回不精确的数字。
