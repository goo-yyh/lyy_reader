# 导入异名

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.02-import-aliases

基于文件的路由的一个缺点是,我们倾向于以无序的目录结构结束。 看到这样的东西并不罕见:

```jsx
// /src/app/profiles/[:profileId]/page.js
import React from 'react';

import { getProfileInfo } from '../../../helpers';

async function ProfilePage({ params }) {
  // Stuff here
}

export default ProfilePage;
```

正如你可能已经发现的, 不得不计算数量 `../` 变得相当烦人。 这也使得调整事物和移动文件变得困难. *

幸运的是,有一个解决方案: *import aliases*.

当您使用 Creat- next- app 时, 此选项会建为 Next 。 看起来是这样的:

```js
import { getProfileInfo } from '@/helpers';
```

`@` 是一个 *alias* 对于我们的根目录, `src`。这使导入路径 *absolute* 而不是相对性; 我们可以将该文件移动到代码库的任意位置, 导入仍然会正确解析 。

我们还可以自定义要用作导入别名的符号. 这就是问题所在,在最初的项目创建过程中:

```js
? Would you like to customize the default import alias? › No / Yes
```

如果您选择了“ 是” , 您将被提示选择新字符 。 在实践中,大多数devs坚持默认. 我见过的唯一一个半流行选项是美元标志(`$`). 我也听说有人用瓷砖`~`).

> 配置别名
>
> 当您使用创建- next- app 拖曳新项目时, 您将可以选择自定义化名 。 但这个能做什么? 我们以后怎么编辑我们的化名?
>
> 此设置存在于名为“ 设置” 的文件 `jsconfig.json`:
>
> ```json
> {
>   "compilerOptions": {
>     "paths": {
>       "@/*": ["./src/*"]
>     }
>   }
> }
> ```
>
> 这个文件, `jsconfig.json`,被像 VS 代码这样的IDEs 用来实现自动补全等功能. 而不是内部的重复设置 `next.config.js`,下一支队伍明智地决定使用现有的行业标准.
>
> 如果您想要为您的下一个工程选择不同的别名, 您可以在此编辑它 。 比如说,如果我想用 `$` 对于别名,我要作如下调整:
>
> ```json
> {
>   "compilerOptions": {
>     "paths": {
>       "$/*": ["./src/*"]
>     }
>   }
> }
> ```

## 下层?

进口化名提供了相当大的生活质量改善,特别是在与Next合作时. 这么说来 福利不是免费的 还有一个值得考虑的重大权衡.

导入别名不是 *actually* 一个东西在 JavaScript。这是自定义语法,在捆绑器级别上执行; Webpack 等工具将在构建过程中为我们做一个查找和替换,填入 *real* 路径。

如果我们有其他工具需要处理这些文件,这会造成问题。 例如,如果有一个单元测试库,并尝试导入其中的一些文件,这个工具会丢出一个例外,因为它不知道如何解决文件路径.

几年前,这是一个非常常见的问题。 幸运的是,现在大多数工具都支持导入别名. 通常情况下,快速检查相关项目的文档,并找出如何配置它来使用与下一个应用程序相同的化名.

所以,我认为进口的别名是安全的 *most* 开发者,但如果您碰巧使用位置或模糊 JS 工具,也许应该先检查兼容性。
