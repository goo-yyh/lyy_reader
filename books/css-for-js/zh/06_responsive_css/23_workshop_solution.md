# 讲习班的解决办法

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/20.01-workshop-solution

> 溶液视频中的过期代码
>
> 自从拍摄这些解答视频以来,我把这个工作坊从创建-反应-应用转移到了 Vite,并更新 React 改为19个。 这需要对文件结构进行一些小的修改. 例如,文件扩展名已经从 `.js` 改为: `.jsx`从 Vite 不允许 JSX 简单 JS 文档。
>
> 那个 [solution code](https://github.com/css-for-js/sole-and-ankle-revisited-v2/compare/main...solution) 而不是影片中的内容。

## 作业1:中断点设置

> 视频跳过 。

- 查看密码 Github

## 行动2:移动头

> 视频跳过 。

**Correction:** 那个 `border-top` 2003年12月1日至12日,日内瓦 `Header` 应该是在 `tabletAndSmaller` 媒体查询。 这已经被固定在 : Github:

- 查看密码 Github

## 演习3:调整到主视图

> 视频跳过 。

- 查看密码 Github

## 行动4:移动菜单模式

> 这里的显著差异
>
> 如上所述,这些录像是用一个旧的建筑工具拍摄的。 这些变化并没有真正影响我们在练习中所写的代码,
>
> 以下的溶液视频使用Reach UI,这个工具从此被废弃并未得到维护. 当我更新讲习班时,我也从Reach UI转到了 [Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction).
>
> 这个库解决了同样的问题,但它是一个完全不同的工具,下面的解决方案视频还没有更新. 我认为这仍然值得注意, 因为一般的造型方法是一样的,
>
> 我已更新 [solution code on Github](https://github.com/css-for-js/sole-and-ankle-revisited-v2/commit/6b6ffaec82a4508245ecd676e763903947aec4fb) 来使用 Radix Primitives,所以请参见此来看我的最新解决方案.

> 视频跳过 。

- 查看密码 Github

> 替代解决方案
>
> Radix Primitives既可以使用“不受控制”模式(在内部管理开放/封闭状态),也可以使用“受控制”模式(我们自己管理状态)。 作为我的解决方案,我选择了一种控制的方法,管理我们自己的状态变量,并用它控制Radix的对话框。 `open` 和 `onOpenChange` 道具ps.
>
> 或者,我们可以把所有元素都包在 `Header.js` 在拉迪克斯内部 `Dialog.Root`,并使用其 `Dialog.Trigger` 汉堡按钮的组件。
>
> **Which approach is better?** 这真的取决于环境。 不加控制的做法可能比较简单,但也牺牲了一点灵活性。 归根结底,我认为这两种方法都是完全有效的。

## 作业5:流体桌面导航

> 视频跳过 。

- 查看密码 Github

## 第6次演习: CSS 变量

> 视频跳过 。

- 查看密码 Github
