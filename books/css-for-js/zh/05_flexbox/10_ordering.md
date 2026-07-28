# 订购

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/10-ordering

默认 Flexbox 根据项目安排项目 DOM 顺序,在流程布局中,事物的工作方式相同. 不过 Flexbox,我们被赋予 超度调整命令。

有几种方法可以实现 但我们将主要专注于 `flex-direction`.

## 翻转弹性方向

我们见过 Flexbox 有一个 `flex-direction` 属性:我们用它来控制我们容器的主轴是垂直还是水平。

还有另外两种价值,我们可以使用:

- 倒转行
- 反转列

正如你所期望的,这个地产会翻转顺序,以便它们从最后堆叠到第一:

1

2

3

4

主轴

横轴

弹性方向:行

弹性方向:列

弹性方向: 反行

弹性方向:反列

弹性方向: 反行

显示轴标签

这样可以换 `flex-start` 和 `flex-end`;在英语工作时,一个Flex行一般从左开始,到右结束. `flex-direction: row-reverse` 把它翻到头上

这个 *does* 会有惊人的副作用:事情看起来是右配角而不是左配角。 这是因为我们不只是改变 *elements*,我们正在改变 *direction of the axis*。一个倒转的行从右边开始,到左边结束。

如果我们想改变孩子的秩序 不改变他们的配对,我们可以这样做 `justify-content`:

```css
.row {
  flex-direction: row-reverse;
  justify-content: flex-end;
}
```

> 只有视觉秩序!
>
> 当我们翻转灵活的孩子的顺序时,重要的是要知道,我们只是在表面改变事物.
>
> 对于使用键盘导航和(或)使用屏幕读取器的用户,他们仍然会按照该程序中设定的顺序通过项目. DOM 写在您的 HTML. `row-reverse` 和 `column-reverse` 不要为他们改变任何事情。
>
> 这其实可以是一个好处,我们很快就会看到。 但值得记住,确保我们不会不小心让事情变得更糟。

## 其他机制

还有两种机制我们可以用来控制秩序:

- 那个
  
  顺序
  
  关于个人子女的
- 弹性包: 反转包

`order` 类似作品 `z-index` - 一个孩子 `order: 2` 在孩子出生后会出现 `order: 1`但是在孩子出生之前 `order: 5`.

`flex-wrap: wrap-reverse` 导致元素向上而不是向下环绕。

在一个没有 CSS Grid这些方法值得探索 说实话,虽然, CSS Grid 当我们有复杂的订购要求时,是更好的工作工具。 因此,我们不会看 `order` 或 `flex-wrap: wrap-reverse` 在这个过程中。

## 练习

### 目录

博客文章和网络杂志文章通常会提供内容索引,

![A screenshot of a common 'blog post' layout, with the contents on the left and a table of contents on the right.](../../images/05_flexbox_10_01_a_screenshot_of_a_common_blog_post_layout_with_the_contents_on_the_left_and_a_table_of_contents_on_the_right.png)

在这种布局下,默认情况下,用户必须 *tab through the entire article* 在到达目录之前:

这对我来说似乎是倒退的。 目录将帮助您快速跳转到特定区域。 例如,在书中,目录在第一页,而不是最后页! 如果只有浏览完整篇文章才能访问,那就无济于事了.

更新下面的代码,以使目录在标签顺序中排在首位 。

**NOTE:** 你可以修改两个 HTML 和 CSS 在这一次,不要觉得你需要 坚持唯一的风格!

> 如何测试?
>
> 测试标签顺序的最简单方式是双击 **“Result”** 在预览面板上方,然后按两次标签。 焦点将移入iframe,您可以通过交互式元素取得进展,以便:
>
> **Not working for you?** 如果你在使用macOS Safari, 你要么需要持有“选项” 当你点击标签,或者 [configure your OS to use standard tab behaviour](https://www.scottohara.me/blog/2014/10/03/link-tabbing-firefox-osx.html)旧版本的macOS Firefox 也需要这个调子,尽管我相信它已经在最近版本中固定下来了.

```html
<style>
  .wrapper {
    display: flex;
    flex-direction: row-reverse;
    
  }
  main {
    flex: 1;
  }
  aside {
    min-width: 200px;
      }
  </style>

<div class="wrapper">
  <aside>
    <nav>
    <h2>Table of Contents</h2>
      <ul>
        <li>
          <a href="#heading-one">Heading One</a>
        </li>
        <li>
          <a href="#heading-two">Heading Two</a>
        </li>
        <li>
          <a href="#heading-three">Heading Three</a>
        </li>
      </ul>
    </nav>
  </aside>
  <main>
    <h2 id="heading-one">Heading One</h2>
    <p>Imagine if this was a <a href="">real blog post</a>, and this was <a href="">real content</a>!</p>
    <h2 id="heading-two">Heading Two</h2>
    <p>In order to keep this playground manageable, the content is going to be much shorter than it would be in a real-world scenario.</p>
    <h2 id="heading-three">Heading Three</h2>
    <p>I hope that makes sense!</p>
    <form>
      <h2>Join the newsletter!</h2>
      <label>
        Email:
        <input />
      </label>
      <button>Subscribe</button>
    </form>
  </main>
  
</div>
```

**Solution:**

> 视频跳过 。
