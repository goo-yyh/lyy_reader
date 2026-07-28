# Babel

Babel 是可编程的 JavaScript 编译器。它把源码解析为语法树，应用已配置的转换，再生成 JavaScript。React 工具链曾广泛用它转换 JSX、较新的 JavaScript 语法和 TypeScript 语法。

例如，JSX 转换可以把：

```jsx
function Greeting({ name }) {
  return <p>Hello, {name}!</p>;
}
```

转换为概念上类似的输出：

```js
import { jsxs as _jsxs } from 'react/jsx-runtime';

function Greeting({ name }) {
  return _jsxs('p', { children: ['Hello, ', name, '!'] });
}
```

具体生成代码属于实现细节，会随编译器版本、JSX runtime、优化模式和目标配置而变化。React 元素应被视为不透明值，不应与这份输出耦合。

## 转换必须有目标

不存在一套通用的“浏览器友好 JavaScript”。项目需要声明支持哪些运行时，工具再只转换这些目标需要转换的内容。减少不必要的转换可以降低构建开销，也能保留现代引擎更容易优化的语法。

常见 Babel preset 会组合多项转换：

- `@babel/preset-env` 根据已声明目标选择 JavaScript 转换。
- `@babel/preset-react` 转换 JSX，并支持自动 JSX runtime。
- `@babel/preset-typescript` 移除 TypeScript 语法。

移除 TypeScript 语法不等于类型检查。如果项目需要类型安全，必须单独运行 TypeScript 检查器。

语法转换也不会自动提供目标环境缺失的运行时 API，例如新的数组方法。这类能力需要根据目标环境选择合适的 polyfill 或替代实现。Polyfill 策略应保持明确，避免代码悄悄修改全局对象或发送不必要的体积。

## Babel 在现代工具链中的位置

Babel 还可以承载自定义插件、测试转换和框架专属编译。许多项目会在某些阶段改用 SWC、esbuild、TypeScript 编译器或其他转换器；同一个框架也可能组合多种工具。

真正重要的不是每次转换由哪个品牌完成，而是：

1. 该阶段接收什么语法？
2. 输出需要在哪些运行时执行？
3. 类型得到了检查，还是仅仅被删除？
4. 所需运行时 API 从哪里获得？
5. 在正确性要求一致的地方，开发与生产转换是否等价？

应优先使用框架或构建工具正式支持的配置。只有存在明确转换或兼容需求时，才值得增加自定义编译层及其维护成本。
