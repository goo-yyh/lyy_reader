# Webpack 与模块打包

Webpack 是静态模块打包器。它从一个或多个入口模块开始，沿着导入关系建立依赖图，转换受支持的模块和资源，再输出浏览器可以加载的文件。

编译与打包回答的是不同问题：

- 编译器转换模块的语法或表示形式。
- 打包器决定模块和资源如何连接与封装。

一个构建工具可以同时完成两者，也可能在开发和生产环境使用不同引擎。

## 模块图

给定 `src/main.jsx` 这样的入口，打包器会发现直接和传递导入。随后它可以：

- 输出带内容哈希的文件名，以便长期缓存。
- 把代码拆成按需加载的路由或功能分块。
- 在模块语义允许时移除可以证明未使用的导出。
- 处理 CSS、图片和其他已声明的资源类型。
- 生成把产物映射回源码的 source map。

下面这种导入依赖工具链支持：

```jsx
import catUrl from './cat.jpg';

export function CatAvatar() {
  return <img src={catUrl} alt="A cat resting on a chair" />;
}
```

`import` 语法属于 JavaScript，但浏览器原生加载 JPEG 时并不会得到同样的 URL 导出值。配置好的打包器会解释该资源、输出或内联它，再把导入替换成可用 URL。具体行为由对应工具的资源规则决定。

## Webpack 配置概念

一份精简配置可以说明主要职责：

```js
// webpack.config.js
import path from 'node:path';

export default {
  mode: 'production',
  entry: './src/main.js',
  output: {
    path: path.resolve('dist'),
    filename: '[name].[contenthash].js',
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
};
```

- **Entry** 选择依赖图的根。
- **Output** 控制输出路径和名称。
- **Loader** 转换匹配的模块类型。
- **Plugin** 参与 HTML 生成、资源提取等更广泛的构建阶段。
- **Mode** 启用适合开发或生产环境的默认配置。

真实应用还会定义目标环境、开发服务器、代码拆分、CSS 提取和框架集成。覆盖框架内部打包器之前，应优先使用框架正式支持的配置入口。

开发速度、生产优化、服务端渲染和部署产物是不同问题。Vite、基于 Webpack 的工具、Turbopack 和其他系统会采取不同权衡，但模块图模型始终有用：从入口开始，沿依赖前进，转换已知类型，按需拆分，再为明确的运行时输出资源。
