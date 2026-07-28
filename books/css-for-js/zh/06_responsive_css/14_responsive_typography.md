# 响应的字型

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/14-responsive-typography

这是一个令人惊讶的复杂问题:在移动设备上查看文本(相对于桌面显示器)时,文本会变大还是变小?

你可能会认为这个文本应该收缩,这样它就可以适应更窄的显示. 或者,你可能觉得 文本应该增长 *larger*,这样用户就不必精准地阅读.

这个问题的答案将取决于我们所说的文字类型.

## 正文文本

“案文”是我们各段和清单中的案文。 是我们大部分的页面都填满了基线文本.

就正文而言,上述问题的答案令人惊讶地很简单: **it should stay the same size across all devices.**

为什么? 因为设备制造商已经做了确保字体尺寸一致的辛勤工作!

这是一张我拿着手机的照片, 在桌面显示前,

![A hand holding a phone open to the Washington Post, in front of a desktop monitor showing the same page](../../images/06_responsive_css_14_01_a_hand_holding_a_phone_open_to_the_washington_post_in_front_of_a_desktop_monitor_showing_the_same_page.jpg)

我尽力模拟“真实的”条件:电话离相机的距离和通常的距离,

我们比较一下 *perceived size* 在正文中,它占用我视线的同样空间:

![Cropped snippets from the last photo, showing how the text from both sites is almost identical in size](../../images/06_responsive_css_14_02_cropped_snippets_from_the_last_photo_showing_how_the_text_from_both_sites_is_almost_identical_in_size.png)

关键是, *this text is the same font-size on both screens.* 华盛顿 邮局没有做任何诡计来达到这个效果. 字体大小在跨设备的感知上较为一致。

我们一般希望我们的身体文本 [at least 16px](https://www.smashingmagazine.com/2011/10/16-pixels-body-copy-anything-less-costly-mistake/)。 。 。 。 。

**What about on very large displays?** 虽然反直观,但大多数网络应用程序无论显示大小使用相同的字体大小. Facebook,Twitter,和Google一般都坚持在16px左右,无论屏幕有多大! 虽然如此,对于内容繁忙的网站,如博客,使用更大的字体大小,最多21px,为体文字,还是有些常见的.

> 字体大小单位
>
> 我们讨论过,我们不想用 `px` 在打字时单位。 这是因为浏览器让用户选择一个默认的字体大小,但是如果我们使用像素这样的"绝对"单位,那就行不通了.
>
> 所以,当我们说身体文本至少应该是16px时, 我们真正要说的是,它至少应该是1rem。 那个 `rem` 单位相对于根字体大小,在所有浏览器中默认为16px。
>
> 如果我们想要以无障碍的方式设定不同的基线字体大小呢? 以下代码有效 :
>
> ```css
> html {
>   font-size: 125%;
> }
> ```
>
> 虽然我们 *can* 这样做,我不会亲自推荐。 这是一个被广泛接受的公约,1rem等于16px. 我们只是把事情弄得更复杂 如果我们改变会议。

## 较小的文本

除了在段落和列表中找到的"body"文本外,我们还有较小的字段来注释或标注事物.

例如,照片标题往往很小:

```html
<style>
  figure {
    max-width: 150px;
    border: 2px solid;
    padding: 8px;
  }
  figcaption {
    font-size: 0.75rem;
    text-align: center;
    padding-top: 8px;
  }

  img {
    display: block;
    width: 100%;
  }
</style>

<figure>
  <img
    alt="A grumpy-looking cat"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-four-300px.jpg"
  />
  <figcaption>
    Figure 1: Cat
  </figcaption>
</figure>
```

有问题吗? 我觉得这取决于情况 如果文字相对不重要(如页脚上的版权通知), 但是如果内容很重要的话,我们应该在手机上碰一下,这样就更容易阅读:

```css
@media (max-width: 550px) {
  figcaption {
    font-size: 1rem;
  }
}
```

### 窗体字段

格式输入字段 `<input>` 和 `<select>` 一般有相当小的默认字体大小. 这使得他们很难在移动设备上阅读.

为了补偿,iOS Safari会自动放大到带有小文本的焦点化形式字段,使其更容易阅读. 虽然这确实使它们更容易辨认,但它却使其他事情变得更加困难和乏味。

幸运的是,有一个简单的解决方案: **Safari only zooms in if the fields are smaller than 16px**.

看看这段录像,

默认情况下, iOS 将缩放为输入文本 *the equivalent* (原始内容存档于2019-09-01). of 16px. 我们可以通过默认将文本设置为 16px 来跳过此缩放 :

```css
input, select, textarea {
  font-size: 1rem;
}
```

如果您有iOS设备,您可以尝试以下演示. 尝试调用每个输入 :

- 课程. joshwcomeau.com/demos/safari-in投入

两种输入的唯一区别是,第二种输入的字体大小为: `1rem`.

## 标题

关于标题,我们需要一种略有不同的做法。

移动设备非常狭小,每行无法匹配那么多字符. 大标题感到尴尬:

```html
<style>
  main {
    /* Simulating an iPhone */
    width: 320px;
    height: 560px;
    border: 3px solid;
    padding: 8px 16px;
    overflow: auto;
  }
  h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5em;
  }
</style>

<main>
  <h1>
    This is a headline that contains information about this page.
  </h1>
  <p>
    Notice how "cramped" the heading feels. On narrow phone screens, this text is too big and ornery to be a pleasant reading experience.
  </p>
</main>
```

2.5rem(40px)对于一个大型桌面标题来说并不是不合理的字体大小,但它在移动上是完全不通的. 它占据大部分屏幕!

处理的方法之一是使用媒体查询;我们可以减少移动设备上的字体大小:

```css
h1 {
  font-size: 2.5rem;
}

@media (max-width: 550px) {
  h1 {
    font-size: 1.75rem;
  }
}
```

但还有另一种选择:我们可以选择流体值,使字体与视图宽度平稳地缩放.

下一节将讨论这一概念。
