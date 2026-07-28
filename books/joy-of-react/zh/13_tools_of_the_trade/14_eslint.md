# ESLint

ESLint 执行可配置的静态分析。它无需运行应用，就能发现未使用变量、不可达分支、可疑比较、不安全模式和框架专属错误。

```js
const subtotal = 20;
const unusedTaxRate = 0.2;

console.log(subtotal);
```

`unusedTaxRate` 是否会被报告，以及报告为警告还是错误，取决于当前启用的规则。

## 配置

现代 ESLint 项目使用由 `eslint.config.js` 导出的扁平配置。最小 JavaScript 配置可以继承推荐的核心规则：

```js
// eslint.config.js
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  js.configs.recommended,
  {
    ignores: ['dist/**', 'coverage/**'],
    rules: {
      'no-console': 'warn',
    },
  },
]);
```

React 项目通常还会加入针对 React、Hooks、可访问性、TypeScript 或所选框架的维护中预设。应阅读每个预设的适用范围：需要类型信息或浏览器全局变量的规则，可能要求额外的解析器和环境配置。

规则通常有关闭、警告和错误三种严重级别。策略应写入共享配置，让编辑器、命令行和 CI 保持一致。

## 运行与修复 Lint

通过 package scripts 暴露命令：

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix"
  }
}
```

`--fix` 只会应用规则标记为可自动执行的修复。之后仍应审查差异并运行测试；语法有效的自动修改也可能影响原意。

遇到诊断时：

1. 阅读规则名和消息。
2. 理解规则试图防止的风险。
3. 规则适用时修正代码。
4. 如果项目有意采用不同策略，就修改共享配置。
5. 只有在例外确实成立时才抑制单个位置，并说明原因。

```js
// A migration must preserve this legacy global until the final cutover.
// eslint-disable-next-line no-undef
legacyAnalytics.track('checkout');
```

不要使用整份文件范围的 `eslint-disable`，它会掩盖未来出现的无关缺陷。也不要把每条警告都当成格式问题。Prettier 负责布局；ESLint 应关注正确性、可维护性、框架规则，以及格式化无法判断的其他属性。

编辑器集成应运行项目本地的 ESLint 版本，并显示规则名。终端命令仍是事实来源，因为它与 CI 一致，也能分析完整的目标文件集合。
