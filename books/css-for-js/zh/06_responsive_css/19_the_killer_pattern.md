# 杀手模式

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/18.01-container-query-patterns

集装箱查询最令人兴奋的是, 他们给了我们新的选择,

我发现自己一次又一次使用, 让我们看看一个例子:

![Web copy of an email. The first column, taking up roughly one third of the available space, shows the “metadata” like the sender, the subject line, and the date. The second column, filling the remaining space, shows the body of an email](../../images/06_responsive_css_19_01_web_copy_of_an_email_the_first_column_taking_up_roughly_one_third_of_the_available_space_shows_the_metadata_like_the_sender_the_subject_line_and_the_date_the_second_column_filling_the_remaining_space_shows_the_body_of_an_email.png)

这种布局用于显示通讯问题。 若你不知道, 我的通讯被用来向大家介绍新的博客文章和课程, 你当然可以 [view this newsletter issue](https://www.joshwcomeau.com/email/2024-07-13-deadmau5) 看到它活着。

在桌面上,它是一个两栏的布局. 左边的电子邮件元数据,右边的内容. 在较小的屏幕上,它会崩溃成一个单列:

![Same email as before, except on a narrower screen. The layout shifts to a single column, with the metadata stacked above the main content.](../../images/06_responsive_css_19_02_same_email_as_before_except_on_a_narrower_screen_the_layout_shifts_to_a_single_column_with_the_metadata_stacked_above_the_main_content.png)

这是一个相当常见的设计模式,它很容易用媒体查询来解决,但它导致一个奇怪的副作用:每个列的宽度实际上 *increases* 当视点缩小到移动阈值以下时。

使用滑动器缩小(虚拟)窗口时注意左侧列的宽度 :

窗口宽度

21.9rem语

这里的主题行

发件人:

乔希·科考

答复:

乔希@email.com

日期 :

页:1

嗨,屏幕阅读器用户! 这是一个拟在电子邮件中代表文本的拼写 。

您可以忽略此容器中的全部文本 。

当我们到达移动阈值时,我们的双柱布局就变成了单柱布局,这意味着: *metadata* 列实际上变大了, 扩展以填满整个容器。 也不必再与主要内容分享任何横向空间。

**Now, here’s where it gets tricky.** 我有两个不同的布局 *metadata* 栏,视可用空间而定:

布局类型

:

分页

凝结

一些关于激情的想法...

从

乔什·科考(Josh W.

答复

支持@joshwcomeau.com

发送

2026年7月9日.

当空间足够时,我想把钥匙/值对放在一排。 否则,数值应移动到新行.

**But we want to do this based on the *集装箱数量* size, not the viewport’s size!*两者之间并没有明确的线性关系。

这是理想的行为。 注意到如何 *metadata* 随着窗口大小的变化,布局会前后变化 :

窗口宽度

分页

凝结

这里的主题行

发件人:

乔希·科考

答复:

乔希@email.com

日期 :

页:1

嗨,屏幕阅读器用户! 这是一个拟在电子邮件中代表文本的拼写 。

您可以忽略此容器中的全部文本 。

我们利用媒体查询来控制“顶级”布局, *within* 这些栏目应作出动态反应。

或者,从技术上讲,我们 *can*但情况很混乱, 我们 *could* 做这样的事情:

```css
.metadata-column {
  /* Condensed styles here */
}

@media (min-width: 35rem) and (max-width: 42rem),
       (min-width: 60rem) {
  .metadata-column {
    /* Sparse styles here */
  }
}
```

这种方法结合了多种媒体条件,使用逗号,其作用类似于OR运算符. 如果我们的景点在35rem到42rem之间,或至少60rem之间,我们就采用“Sparse”的风格。

**But where did these numbers come from?** 35rem、42rem和60rem并不是传统的全网站断点, 当我过去采用这种方法时,

*This is extremely fragile.* 只要风格不变,

几个月后, `gap` 在两栏之间, 他们可能不会注意到, 因为这个问题只发生在狭小的视野宽度,

**Check out how much nicer the solution is with container queries:**

```html
<style>
  .metadata-column {
    container-type: inline-size;
  }

  .metadata {
    /* Condensed styles here */
  }

  @container (min-width: 19rem) {
    .metadata {
      /* Sparse styles here */
    }
  }
</style>

<div class="metadata-column">
  <div class="metadata">
    <!-- Stuff here -->
  </div>
</div>
```

如果你用一个 CSS 支持嵌入的预处理器(或对嵌入式) [browser support for native CSS nesting](https://caniuse.com/css-nesting)我们可以让这个更漂亮:

```css
.metadata-column {
  container-type: inline-size;
}

.metadata {
  /* Condensed styles here */

  @container (min-width: 19rem) {
    /* Sparse styles here */
  }
}
```

正如我们在上一堂课中所说的, `@container` 规则的工作就像 `@media`,但使用定义的容器元素的大小。 我们规定,新的集装箱应包含哪些要素? `container-type` 属性。

而不是三个任意的数字,我们有一个 *intentional* 数字; 举例来说, 19rem 是我们为翻转所选择的实际大小, 因为“ sparse” 的布局会觉得过于拥挤, 低于这个阈值。

> 反应与流体设计
>
> 你可能觉得这还是个代码的味道, 理想的解决方案不应该翻转 *automatically* 以文本是否适合1行为准的布局之间?
>
> 我们在谈论“无裂缝”反应时看到一些例子。 [fluid design](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/17-fluid-design)流体设计很棒,但只在狭义的情况下才真正有效 在这样的情况下,我们有 *multiple* 我认为不可能用流畅的方法解决这个问题。
>
> 老实说,我并不想在这种情况下有明显的断点。 我一点也不觉得脆弱;如果我们改变无关的东西,

> 逐步加强
>
> 你可能会想知道:当有人使用一个旧浏览器访问时会怎样,
>
> **The great thing about this strategy is that it fails gracefully.** 对于在旧浏览器上的人, CSS 在我们内部 `@container` 规则永远不会被应用。 不论集装箱大小,“凝固”样式永远不会被翻写。
>
> 这说明我们的UI不会利用更大的集装箱里的额外房地产, *ideal*也并非真正的问题。 通过使用 `min-width` 我们避免了把太多的东西 挤进一个小容器 导致溢出和UI破裂的真正问题

## 命名的容器

集装箱的定义采用下列方法: `container-type` CSS 属性。 这就是我们如何创建 我们的容器查询将测量的盒子。

这个API的一个不太为人所知的特征是,我们可以 *choose which container to use*,如果多个祖先把自己确立为容器.

默认使用最近的祖先. 尝试在下面调整“ result” 框大小 :

> 此演示在较小的屏幕上不合适
>
> “result”面板只能在更大的屏幕上调整。 如果您在桌面设备上, 请增加窗口大小, 直到“ result” 面板坐在代码编辑器旁边 。

```html
<style>
  main, section {
    container-type: inline-size;
  }

  @container (min-width: 12rem) {
    .child {
      color: red;
      font-weight: bold;
    }
  }
</style>

<main>
  <section>
    <div class="child">
      Child
    </div>
  </section>
</main>
```

这里的布局是我们 `.child` 元素具有两个容器祖先,其母体 `<section>` 祖辈辈 `<main>`默认情况下,将使用最近的祖先,事实上,我们可以看到元素的父 `<section>` 目前正在使用。

我们可以手动选择一个 *different* 集装箱,虽然! 看看这个:

```html
<style>
  main {
    container-name: outer;
    container-type: inline-size;
  }
  section {
    container-name: inner;
    container-type: inline-size;
  }

  @container outer (min-width: 12rem) {
    .locked-to-main {
      color: red;
      font-weight: bold;
    }
  }
  @container inner (min-width: 12rem) {
    .locked-to-section {
      color: red;
      font-weight: bold;
    }
  }
</style>

<main>
  <section>
    <div class="locked-to-main">
      Locked to <i>main</i>
    </div>
    <div class="locked-to-section">
      Locked to <i>section</i>
    </div>
  </section>
</main>
```

当我们定义我们的容器查询 `@container`,我们可以选择指定 `container-name`,它允许我们推翻默认行为,并指定不同的容器!

我们可以通过使用 `container` 短手属性 :

```css
main {
  container: outer / inline-size;

  /* Equivalent to: */
  container-name: outer;
  container-type: inline-size;
}
```

斜线字符( E)`/`)是一个现代公约,属于 CSS 作为一种分离价值观群体的方式,就像我们得知 [color formats](https://courses.joshwcomeau.com/css-for-js/00-recap/05-color#whats-the-deal-with-the-slash)和师无关

## 新时代的曙光

因此,我用集装箱查询 来做自己的工作已经几个月了, 在我看来,

在这场比赛中, 我们探索了凶手使用我至今发现的病例: *within* 媒体查询断点,当列在较小的视点上变宽时。 在博客上, [Gradient Generator](https://www.joshwcomeau.com/gradient-generator?from=platform) 对我的 [About page](https://www.joshwcomeau.com/about-josh?from=platform).

而用命名的容器,这个模式理论上可以更进一步;我们可以创建多层次的UI,对不同的容器,布局在布局内进行动态反应.

不过, 大多数开发者甚至没有 *used* 尚未查询容器。 多数设计师甚至没有 *aware* 我们拥有这种新能力。

作为开发者 我们执行设计师为我们准备的模型 这一直是一个反向的,是设计者想要什么和开发者能够执行什么之间的谈判. 近20年来, 我们已经明确了“反应设计”仅限于景点。

如果你目前是开发者, **you should let your designer teammates know about container queries.** 他们依靠我们让他们了解技术的变化。

我希望在未来几年里,集装箱查询成为“产品开发”工具箱的标准部分,我们建造的UI因此变得更加精密。 我也希望你们也能尝试,
