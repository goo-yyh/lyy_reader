# 组件的光谱

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/01-spectrum-of-components

因此,这里是一个执行 `<Banner />` 组件,用于向用户显示消息:

花点时间来考虑这个部分,以及它的结构. 你觉得怎么样?

我们讨论一下

视频摘要

这个代码没有任何错误和错误... 它甚至没有偏离 我们所看到的“最佳做法” 在这个课程的前几个模块。 没有什么明确 *wrong* 和它, 但有一个有点错过的机会。

引见癸未科散馆人员. ...... **spectrum of components.**

![Horizontal gradient showinga spectrum of components. Described below](../../images/05_component_design_02_01_horizontal_gradient_showinga_spectrum_of_components_described_below.svg)

在这个光谱的左端 我们有我们通用的,低级的,可重复使用的LEGO砖块组件,比如 `<Button>` 和 `<Modal>`。当我们向上移动光谱时,我们得到像 `<SearchIconButton>` 和 `<LoginForm>`在最远的一端,我们的最高层是 `<App>`.

我们沿着这个光谱走得越远, 组件就越"固定"到我们的应用。 对于 `<LoginForm>`例如,我们需要了解一下我们的用户模式:用户是否使用电子邮件地址或用户名来登录? 对于 `<UserProfileCard>`,我们需要知道用户是否有avatar,如果有,其大小是多少.

每个组件在这个谱面上都应有一个明确的位置. 我们的部件是低层的LEGO砖块,高层次的应用程序特定视图,还是介于两者之间,应该很清楚.

现在,再次从上面看代码,我们有一个 `Banner` 组件... 但是我们应该把它放在哪里?

一方面 `<Banner>` 看起来像一个低级的东西, 我们可能在组件库找到的东西。 所以,也许它应该去左边?

但是,在这个组件中,我们也有一些商业逻辑的东西: 我们检查一下是否有用户,如果是用户的 `registrationStatus` 属性等于字符串 `"unverified"`我们通常不会在低层的LEGO砖头里找到这种东西!

因此,这一构成部分按范围分类为:

![Same image, showing the <Banner> component stretching from the left edge of the spectrum to the center](../../images/05_component_design_02_02_same_image_showing_the_banner_component_stretching_from_the_left_edge_of_the_spe.svg)

我们来谈谈为什么我认为这是件坏事 很快,但首先,让我告诉你 我如何构建这个 `<Banner>` 组件 :

```jsx
function Banner({ type, children }) {
  const backgroundColor =
    type === 'success'
      ? 'var(--color-success)'
      : 'var(--color-error)';

  return (
    <div
      className={styles.banner}
      style={{ backgroundColor }}
    >
      {children}
    </div>
  );
}

export function LoggedInBanner({
  type,
  user,
  children,
}) {
  if (
    !user ||
    user.registrationStatus === 'unverified'
  ) {
    return null;
  }

  return <Banner type={type}>{children}</Banner>;
}

export default Banner;
```

我们现在把责任分成两个部分:

- 横幅
  
  一个低级的LEGO砖块 处理UI的担忧,显示一个旗帜
- 登录的内存
  
  ,一个中层组件,用于检查用户是否得到核实,并制作
  
  横幅
  
  如果是这样的话。

我们是 *composing* 联合国 `Banner` 组件,沿相关组件传递。

事情是这样的:

![Same image, showing a <Banner> component on the left, and a <LoggedInBanner> component in the middle](../../images/05_component_design_02_03_same_image_showing_a_banner_component_on_the_left_and_a_loggedinbanner_component.svg)

在利益方面,有两个大利益.

第一个是灵活性。 现在我们有两个独立的部分, 我们可以在不同的情景中使用它们。 如果我们需要一个通用的横幅来显示所有的时间, 我们可以使用 `<Banner>`。如果我们想要一个只显示登录用户的横幅,我们可以使用 `<LoggedInBanner>`.

第二个好处,而且老实说,更重要的好处是,它使我们能够在我们的应用规模和规模增加时保持简单。

我曾经在汗学院工作过 这是Facebook以外的最早组织之一 真正收养 React才7 -8岁 30 -40个开发者在研究它 事情变得... *complex*.

我们的部件 *seemed* 低层,如横幅或按钮,会有600+行代码. 绝对充满了商业逻辑 和特殊的条件和边缘情况。 每次产品团队有新的要求时, 我们都会把它们都塞进同一个组件中. 它变得压倒一切。

有了这个新模式,我们将随着产品需求的出现而不断改变新的变化。

让我们假设我们有一个黑色星期五的销售。 而不是增加一堆逻辑 `<Banner>` 组件,我们可以创建一个 `<BlackFridaySaleBanner>`:

```jsx
function BlackFridaySaleBanner({ saleStartDate, saleEndDate }) {
  // Check to see if the banner should be shown
  const now = new Date();
  if (now < saleStartDate || now > saleEndDate) {
    return null;
  }

  // Hardcode the type and children
  return (
    <Banner type="success">
      We're having a Black Friday sale! Get 50% off selected products.
    </Banner>
  );
}
```

所有这些更高层次的"中坚" 仍然使用相同的基础 `<Banner>` 组件。 这样,如果我们有设计更新(如:微调的贴纸,新颜色),所有这些附带物也会自动更新.

我从2016年就学会了这个精神模型, 它真的改变了我的构造 React 应用。 我觉得即使产品增长,我也能保持简单,这是软件开发中非常罕见的感觉!

> 视频跳过 。

> 小更正
>
> 在以上视频中,我讨论一个假设 `BlackFridaySaleBanner`。这个假设部分 `type` 和 `children` 作为道具。
>
> 考虑更多,虽然, 这个部分可能 *wouldn't* 需要这些道具,因为黑色星期五的销售旗号应该永远具有相同的类型,可能内容也是一样的.

这是录像的最后密码:

```html
import React from 'react';

import styles from './Banner.module.css';

function Banner({ type, children }) {
  const backgroundColor =
    type === 'success'
      ? 'var(--color-success)'
      : 'var(--color-error)';
  
  return (
    <div
      className={styles.banner}
      style={{ backgroundColor }}
    >
      {children}
    </div>
  );
}

export function LoggedInBanner({
  type,
  user,
  children,
}) {
  if (
    !user ||
    user.registrationStatus === 'unverified'
  ) {
    return null;
  }
  
  return <Banner type={type}>{children}</Banner>;
}

export default Banner;
```

> 原子设计
>
> 一些学生问这一概念如何与 [Atomic Design](https://bradfrost.com/blog/post/atomic-web-design/).
>
> 如果你不熟悉 原子设计的核心思想是 我们的UI被分成5个层面:
>
> ![The progression of atomic design: atoms to molecules to organiams to templates to pages](../../images/05_component_design_02_04_the_progression_of_atomic_design_atoms_to_molecules_to_organiams_to_templates_to.png)
>
> 布拉德·弗罗斯特的作品 [Atomic Design homepage](https://bradfrost.com/blog/post/atomic-web-design/).)
>
> 从概念上来说,它是相当相似的;“原子”是超可重复使用的原始生物,例如: `<Button>` 或 `<Slider>`原子结合成分子,分子的再用性略低(例如: `<Modal>` 使用一个 `<Button>` (内部) 另一方面,“页数”是为某一特定路线提供的所有材料的总和。
>
> 主要的区别是:我的“组件组合”概念没有离散的组合。 流体谱.
>
> 现实世界的问题在于, 在简单的情况下,很容易将它们分类: `<Button>` 是一个原子, `<CheckoutPage>` 是一个页面。 但实际上,事情的模棱两可。 两个不同的开发者可能会看同一个组件,对它应该如何分类持不同意见.
>
> 我更喜欢流畅的频谱, 是因为我们不需要僵硬的分类, 这更能原谅我们, 同时给我们一个有用的精神模型 我们可以用来看我们的组件是否结构完善。
>
> 在档案/目录结构方面,这一点特别相关。 我更喜欢把零件都放在平房里 `components` 目录。 有了原子设计,一些团队试图按类型组织其组件(.`/components/atoms`, `/components/molecules`页:1 我认为,这是一个坏主意;这意味着开发者会燃烧卡路里和浪费时间,试图找出每个组件适合哪个框。 反直觉,这可以制造组件 *harder* 查找,因为同一团队中不同的开发者对每个组件的归属有自己的想法.
>
> 但这是我的经验! 你的里程可能会不同

> 额外资源
>
> 几年前,Facebook开发商程路在 React 欧洲 [“On the Spectrum of Abstraction”](https://www.youtube.com/watch?v=mVVNJKv9esE),这是很难理解的谈话;程有计算机科学背景,并显示出来. 我不得不看好几次 才能真正掌握他说的话 但它是一个令人振奋的演讲,充满了非常有趣的见解。
