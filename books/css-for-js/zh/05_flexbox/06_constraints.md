# 制约因素

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/06-constraints

我们看过地产 `flex-grow`, `flex-shrink`,以及 `flex-basis` 可用于控制 *proportions* 兄弟姐妹之间在一个弹性容器。

如果我们想设定硬限度,而不是比率呢?

幸运的是,一套熟悉的地产 能够帮助我们在这里: `min-width`/`max-width` 和 `min-height`/`max-height`.

在柔韧的一行, `flex-basis` 工作一样 `width`,这个 *also* 尊重《公约》规定的制约因素 `min-width` 和 `max-width`.

例如:说我们有三个孩子有自己的比率,但我们想要把每个孩子的最小宽度限制在75px. 尝试调整这个游乐场的大小以看到效果 :

我们实际上正在改变“最小内容大小”,使之成为一个硬码值,而不是依赖元素子孙的大小。

我们也可以用 `max-width` 压制元素的生长! 在一个专栏里 `min-height` 和 `max-height` 一样的工作方式。

## 练习

### 侧边栏布局

另一个内容+侧边栏布局的时间,但这次有不同的限制!

规则如下:

- 项目应横向居中
- 导航应占总空间的三分之一,但不超过150px
- 主要内容应最大于500px

```html
<style>
  .wrapper {
    display: flex;
  }

  nav {
    /* TODO */
    flex: 1;
    max-width: 150px;
  }

  main {
    /* TODO */
    flex: 2;
    max-width: 500px;
  }
</style>

<div class="wrapper">
  <nav></nav>
  <main></main>
</div>
```

**Solution:**

> 视频跳过 。

### Facebook 风格布局

在他们的桌面应用上,Facebook有一个3栏的布局. 我添加了一些边框, 这样我们可以看到栏目如何摆动(以及模糊,

3列布局,在一定阈值以下,左手导航消失. 事情的大小很有趣!

看看你能否在下面的操场上再现这种效果. 隐藏侧边栏的媒体查询已被应用 。

对于我们的版本,导航和侧边栏应该是 **same size**,并应当介于150px至250px之间。

> 不止是见了眼
>
> 乍一看,这似乎不是一个特别具有挑战性的问题,但问题在于细节。
>
> 具体地说,在左手边栏消失后,观看录像末端发生的情况. 仔细注意余下两列的大小如何随着视门收缩而调整. **You can scrub through the video** 以准确的观察。
>
> 说实话,这是 *surprisingly* 复杂工作,涉及一些与 `flex-shrink` 和最小内容大小。 它的本意是 一个巨大的挑战, 我认为它是超级有价值的, 即使你无法解决它(*especially* 如果你不能解决它,实际上。
>
> 在解析视频中,我们将深入挖掘如何操作.

```html
<style>
  .wrapper {
    display: flex;
  }
  nav, aside.contacts {
    /* TODO */
    min-width: 150px;
    max-width: 250px;
    flex-shrink: 9999999;
    flex-basis: 250px;
  }
  main {
    /* TODO */
    flex: 1;
    flex-basis: 500px;
  }
  
  @media (max-width: 700px) {
    nav {
      display: none;
    }
  }
</style>

<div class="wrapper">
  <nav></nav>
  <main></main>
  <aside class="contacts"></aside>
</div>
```

**Solution:**

> 视频跳过 。

解决方案的代码 :

```css
.wrapper {
  display: flex;
}
nav, aside.contacts {
  min-width: 150px;
  max-width: 250px;
  flex-shrink: 9999999;
  flex-basis: 250px;
}
main {
  flex: 1;
  flex-basis: 500px;
}

@media (max-width: 700px) {
  nav {
    display: none;
  }
}
```

更常见的是 `flex` 可能是因为这是规格建议 是这样的:

```css
.wrapper {
  display: flex;
}
nav, aside.contacts {
  min-width: 150px;
  max-width: 250px;
  flex: 0 999999 250px;
}
main {
  flex: 1 1 500px;
}

@media (max-width: 700px) {
  nav {
    display: none;
  }
}
```

> “最大宽度”是否真的有必要?
>
> 有几位学生问:我们真的需要具体说明吗? `max-width: 250px` 在两边栏? 没有它,解决方案似乎有效!
>
> 这确实很合理,在这种情况下没有必要: 我们正在设定它的假设大小(通过 `flex-basis`)到250px,我们没有告诉它生长(没有) `flex-grow`),所以它没有任何理由变得大于250px!
>
> 换句话说,我们限制它(与 `max-width`)),但它不是试图推动过这个极限反正!
>
> 也就是说,在一个真正的应用中, 我可能会添加 `max-width` 无论如何 可能有一些边缘情况,它可以有所区别(例如,取决于这些列内的内容),而一点冗余永远不会伤害!
