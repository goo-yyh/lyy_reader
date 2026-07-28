# 导入别名

层级很深的文件经常产生脆弱的相对导入：

```jsx
// src/app/profiles/[profileId]/page.jsx
import { getProfileInfo } from '../../../helpers/profiles';
```

即使依赖没有变化，只要把页面移动到另一个目录，路径就必须修改。导入别名可以提供基于项目根目录的稳定路径：

```jsx
import { getProfileInfo } from '@/helpers/profiles';
```

## 配置别名

Next.js 会读取 `tsconfig.json` 或 `jsconfig.json` 中标准的 `baseUrl` 和 `paths` 选项。源代码位于 `src/` 下的项目可以这样配置：

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

键和目标都包含 `*`：

- `@/helpers/profiles` 匹配 `@/*` 模式。
- 捕获到的 `helpers/profiles` 会替换 `./src/*` 中的 `*`。
- 最终解析为 `./src/helpers/profiles`。

如果应用没有使用 `src/` 目录，就让别名指向项目根目录：

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

修改配置后，重新启动开发服务器；如有需要，也重启编辑器中的 TypeScript 服务。

## 有意识地使用别名

别名适合跨功能或路由边界的导入：

```jsx
import { getProfileInfo } from '@/data/profiles';
import Avatar from '@/components/avatar';
```

短相对路径仍然适合同属一个局部模块的文件：

```jsx
import styles from './profile-card.module.css';
import { formatName } from './format-name';
```

这种区分能够表达所有权：相邻文件使用相对路径，共享模块使用稳定别名。

## 别名是解析规则

别名不是 JavaScript 包，也不会自动建立架构边界。它只是一条由编译器、打包器、编辑器和其他工具解释的映射。

所有需要解析导入的工具都必须理解同一套映射。测试运行器、组件浏览器、独立脚本和代码检查规则可能需要各自的配置。如果 Next.js 能构建，而另一个工具报出“module not found”，应当把它的解析配置与 `tsconfig.json` 对照检查。

TypeScript 的 `paths` 选项本身也不会重写导入字符串。运行时或构建工具必须执行相同的解析。因此，在 Next.js 构建内有效的别名，可能会在普通 Node.js 脚本中失败。

对于 monorepo 边界，优先使用带有 `package.json` exports 的真实 workspace 包。别名最适合单个应用内部；包导出则能提供可供其他应用和工具使用的契约。

## 避免含糊的映射

别名集合应当小而明确，且不要互相重叠：

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@tests/*": ["./tests/*"]
    }
  }
}
```

不要用别名隐藏实际导入了哪个包，也不要遮蔽已安装包的名称。修改别名后，同时验证应用构建，以及所有会导入应用模块的工具。

当前生成器选项见 [Next.js 安装指南](https://nextjs.org/docs/app/getting-started/installation)，`paths` 的准确语义见 [TypeScript 模块参考](https://www.typescriptlang.org/docs/handbook/modules/reference.html#paths)。
