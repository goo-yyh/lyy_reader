# Prettier

Prettier 是格式化器。它会解析源码，再用统一布局输出语义等价的程序：

```js
function summarize( firstValue,secondValue ){return {total:firstValue+secondValue}}
```

格式化后的结果：

```js
function summarize(firstValue, secondValue) {
  return { total: firstValue + secondValue };
}
```

格式化器改变的是布局，而不是预期行为。它能减少代码评审中的样式争论，也让无关差异更容易阅读。但它不能证明代码正确、可访问、安全或类型可靠。

## 在项目中安装和配置

安装项目本地的精确版本，让协作者和 CI 使用同一个格式化器：

```sh
npm install --save-dev --save-exact prettier
```

在仓库中添加一份精简配置：

```json
{
  "singleQuote": true,
  "trailingComma": "all"
}
```

把它保存为 `.prettierrc`，并在 `.prettierignore` 中加入生成目录或第三方路径：

```text
dist
coverage
public/generated
```

同时提供写入和检查命令：

```json
{
  "scripts": {
    "format": "prettier . --write",
    "format:check": "prettier . --check"
  }
}
```

运行 `npm run format` 更新文件；在 CI 中运行 `npm run format:check`，当已提交文件未格式化时让检查失败。

## 编辑器集成

让编辑器使用项目安装的 Prettier，并按需开启保存时格式化。仓库设置应为支持的文件类型指定默认格式化器，避免协作者的全局扩展选择悄悄改变输出。

如果编辑器和命令行结果不一致，应比较：

- 实际选中的 Prettier 版本。
- 找到的是哪份配置文件。
- 文件是否被忽略。
- 选择了哪一种解析器或语言模式。

格式化失败经常说明存在语法问题、不支持的文件类型或无效配置，但应阅读真实错误；仅凭“没有格式化”无法确定原因。

## 谨慎使用逃生口

只有在自动布局确实损害含义时才使用 `prettier-ignore`：

```js
// prettier-ignore
const matrix = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
```

该注释作用于下一个语法节点。如果特殊布局的目的并不明显，应加以说明，也不要对整份文件关闭格式化。

Prettier 与 ESLint 解决不同问题。让 Prettier 负责布局，让 ESLint 负责代码质量规则；对于冲突的样式规则，应使用生态中的兼容配置关闭，而不是让两个工具反复改写彼此的输出。
