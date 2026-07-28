# 组成部分图书馆

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/02-component-libraries

一个组件库是低级通用组件的集合,每个应用程序需要的LEGO砖. 比如扣子 摘枣子 还有自动完成

当大多数开发者谈论组件库时,它们一般是指 *third-party* 组件库。 最受欢迎的第三方组件库是 [Material UI](https://mui.com/).

![Screenshot of the Material UI homepage](../../images/05_component_design_04_01_screenshot_of_the_material_ui_homepage.png)

**Honestly, I don't recommend using these sorts of tools in most cases.** 它们可以在少数有限的使用情况下有用(如原型,建设内部工具),但我个人认为它们不适合生产应用.

**Why not?** 我写了一篇博客文章, 如果你想看看我对这个话题的不切实际的想法,我建议你读一下!

- 你不需要一个UI框架

这里最关键的一点是: **very few tech companies actually rely on these tools.** 如果你的目标是找份工作 React 开发者,你需要知道如何在不依赖这些工具的情况下构建应用程序.

我在6家科技公司工作过,其中0家使用过材料UI等工具.* Typically, we built *我们自己的 * 第一党的组件库。 在数字海洋,我们建造了 [Walrus](https://www.digitalocean.com/blog/introducing-walrus-digitaloceans-reimagined-design)在汗学院,我们建造了 [Wonder Blocks](https://khan.github.io/wonder-blocks/).

![Screenshot of the Wonder Blocks homepage](../../images/05_component_design_04_02_screenshot_of_the_wonder_blocks_homepage.png)

## 设计系统

为了理解为什么很少有以产品为重点的公司使用第三方组件库,我们需要谈谈 *design systems*.

设计系统就是让品牌具有其独特性的方法. 这是一套规范产品外观,感受,行为的规则集. 它包括颜色和打字风格的标志,以及特定UI元素的深入设计.

设计系统由设计者使用设计软件建造,如Figma或Sketch. 他们向我们,开发商提供这些文件,以根据他们的设计执行组件.

在类比上, **the design system is like a recipe book.** 构件库是所需制成的一组配料——切番茄,纯胡萝卜. 然后网络应用程序是完成的餐.

**Here's the problem:** 第三方组成部分图书馆 *own* 设计系统被烤进。

例如,材料UI使用Google的“材料设计”系统。 这是一个 *very* 特定的美学,由Google的官方应用跨越网络和Android使用.

现在,第三方组件库 *do* 允许我们自定义/调整样式,但这将是 *incredibly* 尝试用这种方式交换整个设计系统 既困难又烦人 我和几个试图这样做的开发商谈过了,大家都后悔了.

**Here's the bottom line:** 很少有技术公司依赖“前型”组件图书馆,如材料UI,因为它们想完全控制品牌/美学。 所以,为了让你做好真正的工作 React 开发商,我们也不会使用这些工具。

> 无障碍性和可用性
>
> 遗憾的是,网络没有全面的“标准图书馆”。 比如说工具提示之类的东西 在历史上是 *incredibly* 难以执行*,特别是在考虑无障碍时。 如果我们不小心,我们最终会生成一个应用程序,不能被使用屏幕读取器或键盘导航的人使用.
>
> **As we'll learn later in this module, there are specialty libraries we can use for this.** 以无障碍为重点的图书馆,例如 [Radix Primitives](https://www.radix-ui.com/) 将公平视为头等大事,填入组件的“标准库” *without* 把设计系统强加给我们

## 应用结构

在建立像"神奇块"这样的第一当事方组件库时,组件库通常会成为自己的项目:它有自己的git寄存器,自己的登陆页,自己的文档.

这对我们需要分享多个项目的组成部分是有用的,但说实话,它补充说 *a ton* 摩擦。

在这个课程中,我们将专注于我在实际产品中使用的战略,比如这个课程平台. 我将我所有的组件, 从所有光谱, 在一个单一的目录。

为了好玩,我从这个课程平台上拍摄了第一批几个组件目录的截图,并用其光谱上的点标注了其中的几个:

![screenshot showing a few dozen components from this platform](../../images/05_component_design_04_03_screenshot_showing_a_few_dozen_components_from_this_platform.png)

单紫星系*的组件是最低级的组件. 它包括您在任何组件库中找到的通用组件, 比如 `Breadcrumbs`但也有一些 滑稽的东西,我在我的项目,喜欢 [Boop](https://www.joshwcomeau.com/react/boop/).

向上移动光谱, 以 ** 标记的组件, 是有点高的级别, 比如 `AccountDropdown`这让这家伙在右上角:

![The account dropdown from this course platform](../../images/05_component_design_04_04_the_account_dropdown_from_this_course_platform.png)

最后,我有高级的组件 标有***,事情像 `AccountPage`,使所有主要内容都出现在 [Account page](https://courses.joshwcomeau.com/account).

可能有点混乱 把事情都搞混了 **but this is my favourite way to work.** "组件库组件"和"其他所有"之间没有虚假的二进制. 这是一个光谱,每个组件在光谱上都有斑点. 所有我需要的组件都在这里 在我的手指处, 我自由编曲 和增强它们,无论我想。

**One final note:** 其中一些目录包含多个组件. 比如说, `AccountPage` 拥有以下文件:

![screenshot of the “AccountPage” directory, showing 5 files inside](../../images/05_component_design_04_05_screenshot_of_the_accountpage_directory_showing_5_files_inside.png)

这使我能够把相关内容放在一起。 и笵 `MyAccountInfo` 组件永远不会在 `AccountPage` 组件,所以它没有道理 把我 `/src/components` 与之相关的目录。

> 关于这种模式的更多信息
>
> 我更详细地介绍我如何构建我的文件和目录 React 应用。 你可以看看这里:
>
> - “可爱的 React 文件/目录结构”
