# JavaScript 模块

ECMAScript 模块让每个文件拥有自己的作用域，并通过 `import` 和 `export` 明确定义依赖关系。

在浏览器中，可以这样加载入口模块：

```html
<script type="module" src="/app.js"></script>
```

模块自动使用严格模式，并且默认延迟执行。顶层声明留在模块内部，不会成为 `window` 的属性。

## 命名导出

一个模块可以暴露多个命名值：

```js
// math.js
export const PI = Math.PI;

export function double(number) {
  return number * 2;
}
```

只导入所需名称：

```js
// app.js
import { PI, double } from './math.js';

console.log(double(PI));
```

命名导入必须匹配导出名称，但可以用 `as` 创建局部别名：

```js
import {
  double as doubleNumber,
} from './math.js';
```

也可以在声明之后集中列出导出：

```js
const minimum = 0;
const maximum = 100;

export { minimum, maximum };
```

导入绑定在导入模块中是只读的，但它们是**实时绑定**：如果导出模块修改了已导出的 `let`，导入者会观察到新值。

## 默认导出

一个模块最多只能有一个默认导出：

```js
// formatDate.js
export default function formatDate(date) {
  return new Intl.DateTimeFormat('en').format(date);
}
```

默认导入不使用花括号，而且导入模块可以选择局部名称：

```js
import format from './formatDate.js';

console.log(format(new Date()));
```

一个模块可以组合一个默认导出和任意数量的命名导出。命名导出让重构和自动化工具更明确；默认导出可以表达一个显然的主要值。应采用一致的项目约定，而不是随意混用。

## 模块说明符与解析

在原生浏览器模块中，相对说明符通常要包含文件扩展名：

```js
import { double } from './math.js';
```

Bundler 和某些框架解析器可能允许 `'./math'`，但这是工具行为，不是通用 ESM 规则。

`'react'` 这样的裸说明符由了解 package 的运行时、bundler 或浏览器 import map 解析：

```js
import { useState } from 'react';
```

如果没有这样的映射，浏览器无法从裸名称推断 package 位置。

只为了模块副作用而进行的导入不包含绑定：

```js
import './register-service-worker.js';
```

应尽可能使用显式 API；隐藏副作用会让执行顺序更难推理。

## 静态与动态导入

静态 `import` 声明位于模块顶层。固定结构使工具能够分析并拆分依赖图。

`import()` 是一个异步加载模块的表达式：

```js
async function loadEditor() {
  const module = await import('./editor.js');
  return module.createEditor();
}
```

可选代码或特定路由代码适合使用动态导入。它返回 promise，也可能失败，因此生产代码应提供适当的加载和错误状态。

每个已解析模块实例只会求值一次。重复导入会复用同一个实例。虽然模块系统可以表示循环依赖，但不应依赖脆弱的循环执行顺序。

## 练习

创建三个模块：

1. `math.js` 命名导出 `add` 和 `multiply` 函数。
2. `format.js` 默认导出一个格式化标签和数字的函数。
3. `app.js` 导入三个函数，并针对 `2 + 3 * 4` 输出 `"Total: 14"`。

## 解答

```js
// math.js
export function add(left, right) {
  return left + right;
}

export function multiply(left, right) {
  return left * right;
}
```

```js
// format.js
export default function format(label, value) {
  return `${label}: ${value}`;
}
```

```js
// app.js
import format from './format.js';
import { add, multiply } from './math.js';

const total = add(2, multiply(3, 4));
console.log(format('Total', total)); // Total: 14
```

显式导入既展示了依赖图，也体现了命名导出和默认导出的区别。
