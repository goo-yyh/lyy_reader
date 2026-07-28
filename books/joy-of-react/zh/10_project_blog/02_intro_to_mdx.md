# 介绍到 MDX

Source: https://courses.joshwcomeau.com/joy-of-react/project-blog/01-mdx

这个博客使用我们还没有学过的关键技术: *MDX*在创建交互内容时,它是一个绝对不可或缺的工具.

师便悟.

视频摘要

当我们想要建立一个内容繁忙的网站,比如博客或技术文件时,我们必须作出决定:我们将把内容本身视为 *code* 或 *data*.

让我们看看我的博客,

![Screenshot of a blog design showing a blog post titled “Dynamic Bezier Curves”. It has a big green hero with swoopy curves](../../images/10_project_blog_02_01_screenshot_of_a_blog_design_showing_a_blog_post_titled_dynamic_bezier_curves_it.png)

总体来说,这个设计在我看来并不特别古老,但有一件事我喜欢:在你卷起来的时候,绿色的闪烁变平了:

当我在2018年建立博客时, 它包括这样的嵌入式演示:

在这个项目中,内容被视为 **code.** 是这样的:

```jsx
// src/components/DynamicBezierCurve.js
function DynamicBezierCurves() {
  return (
    <>
      <p>
        First off - woohoo! This is my first published post on the
        new blog. I'm super excited. Thanks for checking it out! 🥂
      </p>

      <p>
        While building this blog, I wanted it to feel whimsical, with
        plenty of charming interactions and animations. I built this
        while working on my React Europe talk,{' '}
        <TextLink href="https://www.youtube.com/watch?v=Z2d9rw9RwyE">
          The Case for Whimsy
        </TextLink>
        , and so it was very much on my mind.
      </p>

      <p>
        In this maiden blog post, we'll go through the basics of
        working with Bézier curves and SVG in React.js. We'll learn
        how to build dynamic curves that respond to user input:
      </p>

      <SingleAxisDemo
        id="flattenable-curve"
        showNote={true}
        defaultValue={20}
      >
        {(value) => (
          <InitialCurve
            percentStraightened={value}
            color={COLORS.pink[500]}
          />
        )}
      </SingleAxisDemo>

      <Divider />
      <SectionHeading anchorId="understanding-svg-paths">
        A Quick SVG Refresher
      </SectionHeading>
      <p>
        For achieving this effect, we'll use SVG. We could also use
        HTML Canvas, but I generally prefer to work with SVG. It's
        more React-like in its API, there's less complexity in
        setting it up, and it's more a11y-friendly.
      </p>
      {/* ✂️ content trimmed for brevity */}
    </>
  );
}
```

每个博客文章都有自己的大规模组件;这个组件的真实版本是>700行长!

写博客文章, JSX我有一个 *ton* 灵活性。 我可以做任何事情,我会在任何其他 React 语境! 完全的权力 React 和 JavaScript 对我来说是可用的。 这就是我如何嵌入 说话? 组件类 `SingleAxisDemo`.

但以这种方式创建内容有两大缺点:

首先,写作的经验是可怕的。 这么多额外的语法! 需要包含所有的关闭标记和处理 JSX 特殊之处 `{' '}` 变得真的很烦人。

无法“汇总”或收集博客文章的数据。

大多数博客文章都有索引页面,

![Screenshot showing 3 posts listed on a blog homepage](../../images/10_project_blog_02_02_screenshot_showing_3_posts_listed_on_a_blog_homepage.png)

我用第一个版本的博客, 我不得不将这篇文章的列表 硬化,编辑 `index.js` 列入最新员额的另一个清单项目。 理想的情况是,这份清单应该根据内容动态地为我编写。

**Alternatively, we can treat the content as *数据*.**

其中一个方法就是使用CMS? 像WordPress或Contentful一样。 另一种方法是使用 *Markdown*.

Markdown是一种标记语言. 我们一直用它 `README.md` 文档。 看起来是这样的:

![screenshot of an example Markdown document](../../images/10_project_blog_02_03_screenshot_of_an_example_markdown_document.png)

Markdown 意在编译到 HTML。语法对应 HTML 标记。

其设计是为了通过最低语法提供更好的写作经验. 段落自动创建。 符号用于启用打字较少的标记(例如, `**note**` 远短于 `<strong>note</strong>`).

Markdown 还包括一种存储方式 *metadata* 关于帖子,使用 **frontmatter**。这是文件顶端的数据让我们可以存储博客文章的标题和发布日期等内容。

最大的缺点是 我们被限制在 少数内置 HTML 标记。 我们可以制作图像、列表和表格,但无法创建自定义的嵌入部件,例如 `SingleAxisDemo`:

但是,如果我们 *could* 包含 React Markdown 文件中的组件吗 ?

这正是我们得到的MDX。 它是Markdown的超级集:每个有效的Markdown文档也是有效的MDX文档. 唯一的区别是,与MDX, 我们可以制造任何 JSX 我们想要。 这是 **M**方舟**D**自身 + JS**X**.

此是两世之最. 我们有马克唐的愉快的写作经历 *and* 拥有充分权力的国家 React老实说,这是相当神奇的, 我不能想象试图建立一个博客没有它。

**How does it work though?** 这取决于MDX的执行. 下课时我们会学到更多

> 视频跳过 。

> MDX的缺点?
>
> 上面的视频中,我画了一张MDX的漂亮优美的照片. 什么是缺点? 我们什么时候可以 *not* 用它吗?
>
> 最大的缺点是它是一种非三角技术. 我们需要用一个第三方包来使它发挥作用,这些第三方包将来可能会贬值,或者开始抛出怪异的错误.
>
> 另一件事是,如果你期望非开发者写内容,那就不太合适了. Markdown也是如此:我们作为开发者已经习惯了, 但对于那些习惯与微软Word等富文本编辑者合作的人来说,这是一个恐吓语法。 在这样的情况下,最好使用CMS? 像WordPress或Contentful一样。 也许可以把它连接起来 这样CMS就可以使用定制组件, 虽然这不是我有很多经验。
