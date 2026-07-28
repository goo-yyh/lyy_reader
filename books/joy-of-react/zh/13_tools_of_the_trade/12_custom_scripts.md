# 自定义项目脚本

Package scripts 最适合作为轻量、稳定的项目接口。当任务需要分支、文件处理或结构化错误报告时，应把逻辑移到纳入版本控制的 Node.js 程序中，而不是塞进一条很长的 Shell 表达式。

```json
{
  "scripts": {
    "content:check": "node scripts/check-content.mjs",
    "build": "npm run content:check && vite build"
  }
}
```

```js
// scripts/check-content.mjs
import { access } from 'node:fs/promises';

const requiredFiles = ['content/index.json', 'public/favicon.svg'];

try {
  await Promise.all(requiredFiles.map((file) => access(file)));
  console.log('Content inputs are present.');
} catch (error) {
  console.error('A required content input is missing.');
  console.error(error.message);
  process.exitCode = 1;
}
```

这段脚本使用项目相对路径，提供清楚的失败信息，并设置非零退出状态，因此检查失败后不会继续运行 `vite build`。

## 顺序、并行与生命周期钩子

存在成功依赖的任务应使用 `&&`：

```json
{
  "scripts": {
    "verify": "npm run format:check && npm run lint && npm run test"
  }
}
```

互相独立的任务可以通过跨平台任务运行器或多个 CI 作业并行执行。但并行不一定更好：如果任务会修改相同文件、争用同一端口或依赖共享状态，就不应并行。

npm 可以识别配对的 `pre` 和 `post` 生命周期脚本：

```json
{
  "scripts": {
    "prebuild": "node scripts/generate-content.mjs",
    "build": "vite build",
    "postbuild": "node scripts/check-output.mjs"
  }
}
```

运行 `npm run build` 时，只要前一阶段成功，就会依次调用 `prebuild`、`build` 和 `postbuild`。这种方式很方便，但隐式钩子也容易被忽略。如果执行顺序对读者很重要，应优先使用明确的编排脚本：

```json
{
  "scripts": {
    "build": "npm run content:generate && vite build && npm run output:check"
  }
}
```

脚本默认应具有确定性且不具破坏性。写入前验证输入，把生成产物写到有文档说明的位置，并让错误信息包含失败的文件或命令。同一脚本应在编辑器终端、全新检出和 CI 中表现一致。
