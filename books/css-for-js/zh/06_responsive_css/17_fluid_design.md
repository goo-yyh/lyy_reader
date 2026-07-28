# 流体设计

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/17-fluid-design

在最后一段课中,我们看到,在根据视门缩小文本时,我们有两个选择:

1. 我们可以使用媒体查询(“应答”)在特定断点上定义具体大小。
2. 我们可以根据使用
  
  维
  
  单位(“流”)。

以下是两项并列战略:

这个 *responsive vs. fluid* 动态不仅仅是一个打字的问题,它越来越常用 Flexbox/Grid 以构建“流畅的布局”,而不是界定混凝土断点。

也就是说,液体不是内在的 *better* 而不是回应。 它们是不同的取舍方法。 一般来说,它们解决了不同的问题,尽管有一些重叠。 他们是两种不同的工具,我用在不同的场合.

举个例子

> 视频跳过 。

这是录像上的游乐场:

```html
<style>
  /* RESPONSIVE APPROACH */
  .wrapper {
    display: flex;
  }
  .description {
    flex: 1;
  }
  .bibliography {
    flex: 1;
  }
  
  @media (max-width: 32rem) {
    .wrapper {
      flex-direction: column;
    }
    .bibliography {
      border-radius: 0 0 4px 4px;
    }
  }
  
  /* FLUID APPROACH */
  /*
  .wrapper {
    display: flex;
    flex-wrap: wrap;
  }
  .description {
    flex: 1;
    min-width: 15rem;
  }
  .bibliography {
    flex: 1;
    min-width: 20rem;
  }
  */
</style>

<div class="wrapper">
  <div class="description">
    <h2>Becky Chambers</h2>
    <p>
      Becky Chambers is an American science fiction writer, and the author of the Hugo-award winning Wayfarers series. She is known for her imaginative world-building and character-driven stories.
    </p>
  </div>
  <nav class="bibliography">
    <ul>
      <li>
        <a href="/">
          A Psalm For The Wild-Built
        </a>
      </li>
      <li>
        <a href="/">
          The Galaxy, And The Ground Within
        </a>
      </li>
      <li>
        <a href="/">
          To Be Taught, If Fortunate
        </a>
      </li>
    </ul>
  </nav>
</div>
<div class="wrapper">
  <div class="description">
    <h2>John Scalzi</h2>
    <p>
      John Michael Scalzi II is an American science fiction author and former president of the Science Fiction and Fantasy Writers of America. He is best known for his Old Man's War series, three novels of which have been nominated for the Hugo Award.
    </p>
  </div>
  <nav class="bibliography">
    <ul>
      <li>
        <a href="/">
          Old Man's War
        </a>
      </li>
      <li>
        <a href="/">
          Questions For A Soldier
        </a>
      </li>
      <li>
        <a href="/">
          The Ghost Brigades
        </a>
      </li>
    </ul>
  </nav>
</div>
```

## 高级弹性技术

流体方法,使用 Flexbox,可以发挥一些相当令人印象深刻的技巧。

这是我找到的最极端的版本 这个片段是亚当·阿吉尔写的. 尝试调整大小 *Result* 窗格: 有 **4 different layouts supported:**

```html
<!-- CREDIT: Adam Argyle -->
<style>
  form {
    display: flex;
    flex-wrap: wrap;
  }
  form > input {
    flex: 1 1 10ch;
    margin: .5rem;
  }
  form > input[type="email"] {
    flex: 3 1 30ch;
  }
</style>

<form>
  <input type="text" placeholder="Name">
  <input type="email" placeholder="Email Address">
  <input type="submit" value="Subscribe">
</form>
```

这个演示通过利用文本输入和提交按钮有不同的默认最小宽度来进行工作. 它利用弹性包裹算法来创建这4种不同的布局.

这是一个不可否认令人印象深刻的演示。 亚当非常有才华 很明显他有很深的直觉 Flexbox 力学. 但说实话, **I'm not a fan of this approach in real-world contexts.** 我认为这是有点太聪明了 为了其自身的利益。

你解决过Codewars或Euler计划等网站的问题吗? 这些网站让你通过回答难题来练习你的编程技巧. 一个问题可能是“写一个函数,返回100万以下的Fibonacci序列中的所有质数”。

当你提交一个解决方案时,你可以看到其他人提交的解决方案. 最受欢迎的解决方法是特斯和聪明, *impossible to understand*.

那种聪明的印象 你的朋友"密码高尔夫"* code that does well on these sites is in many ways *我们为日常工作写真实世界的代码

当我写代码时,我希望我的代码尽可能容易理解. 下周,当我的团队的初级Dev必须更新这个代码时,我希望他们能尽可能地进入. 这不是"打倒"我们的解决方案,而是优化清晰度. 代码越清楚,我们就能更快地修复虫子和运送新的特性.

我在几年前的一篇博客文章中写了更多关于这个想法的内容, [“Clever Code Considered Harmful”](https://medium.com/@joshuawcomeau/clever-code-considered-harmful-a1fb1054e8a1).

亚当的束缚驱动 Flexbox 形式是令人难以置信的优雅 CSS但是这需要 *a while* 找出来。 我怀疑亚当本人会同意:这是一个花哨的演示,但这可能不是创造反应表的最清晰的方法.

有时,反应性的解决办法比较简单。 其他时候,流体溶液比较简单. 有时候,流体溶液是 *slightly* 更复杂,但它提供了更好的用户体验, 所以我们选它。 有许多因素需要考虑。 “理解”并非唯一重要,

> 形成最佳做法
>
> 上面的表格演示中,“占位符”字段用于标记表格字段:
>
> ![Screenshot of the form above, with an annotation showing that “name” is a placeholder](../../images/06_responsive_css_17_01_screenshot_of_the_form_above_with_an_annotation_showing_that_name_is_a_placeholder.png)
>
> 这不是一个很好的做法。
>
> 占位符和标签是两个不同的事物,有两个不同的目的. 标签解释字段是什么,占位符提供了一个示例输入,以给用户一个关于预期内容的提示,并显示如何格式化数据. 例如:
>

>
> 使用占位符作为标签的麻烦在于占位符在输入某物时消失. 我们都有过令人沮丧的经历,我们的浏览器自动填充一个表格,然后无法分辨哪个字段是哪一个字段,不得不清空字段,以确保浏览器将正确的数据放入正确的字段.
>
> 对于使用屏幕阅读器的人来说,这一过程更加痛苦.
>
> 某些设计需要覆盖在文本输入之上的“浮动”标签,并在选定字段时向上移动。 Google的"材料设计"就做了这个:
>
> 就我个人而言,我不喜欢这种模式,因为它剥夺了我们使用 *real* 并混淆了“上面的标签,里面的占位符”的常规。
>
> 尽管如此,只要使用正确的标记,这样建立投入是好的. 你可以通过检查Google是如何做到的 [example text input](https://material.io/components/text-fields) 在材料设计文件中。
