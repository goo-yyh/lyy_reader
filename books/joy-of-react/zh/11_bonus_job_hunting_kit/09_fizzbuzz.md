# 挑战：FizzBuzz

FizzBuzz 足够小，可以集中考察控制流决策，不需要任何框架知识。

## 题目

为整数 `n` 实现 `fizzbuzz(n)`。

## 验收标准

- `n` 同时能被 3 和 5 整除时，返回 `"FizzBuzz"`。
- 只能被 3 整除时，返回 `"Fizz"`。
- 只能被 5 整除时，返回 `"Buzz"`。
- 其他情况返回 `undefined`。
- 不要打印结果，也不要遍历一个范围；函数一次只处理一个值。

示例：`fizzbuzz(2)` 是 `undefined`，`fizzbuzz(3)` 是 `"Fizz"`，`fizzbuzz(30)` 是 `"FizzBuzz"`。

## 提示

1. 当一个整数能整除另一个整数时，余数运算符 `%` 的结果为零。
2. 先检查组合情况，否则 `15` 会过早匹配“能被 3 整除”的分支。
3. 优先选择直接映射需求的代码，不必追求聪明的压缩写法。

## 参考实现

```js
function fizzbuzz(n) {
  const isDivisibleByThree = n % 3 === 0;
  const isDivisibleByFive = n % 5 === 0;

  if (isDivisibleByThree && isDivisibleByFive) {
    return 'FizzBuzz';
  }

  if (isDivisibleByThree) {
    return 'Fizz';
  }

  if (isDivisibleByFive) {
    return 'Buzz';
  }

  return undefined;
}

export default fizzbuzz;
```

函数只执行固定数量的工作，因此时间和空间复杂度都是 `O(1)`。

## 边界情况与测试

应从每个分支各选一个值测试：`2`、`3`、`5` 和 `15`。再加入 `-3`、`-10` 之类的负数；它们能被整除时，余数仍然是零。在题目约定的整数范围内，`0` 同时能被两个数整除，因此返回 `"FizzBuzz"`。如果产品需求要拒绝零、非整数或非数字，就应显式加入验证，而不是依赖类型强制转换。
