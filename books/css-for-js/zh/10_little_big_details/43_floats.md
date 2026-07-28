# 用 Float 实现文字环绕

现代页面布局通常应交给 Grid 或 Flexbox。`float` 现在最适合的专门场景，是让行内内容环绕插图、引文或装饰形状。

## 浮动会做什么

浮动盒会被推向包含块的一侧，后续行内内容会绕开它的外边距盒；后续块盒仍参与正常流。由于浮动不会按普通方式撑高父元素，一个没有其他内容的父元素可能看起来像是高度塌陷。

```html
<article class="story">
  <figure class="portrait">
    <div class="portrait-art" aria-hidden="true"></div>
    <figcaption>Project lead</figcaption>
  </figure>

  <p>
    This paragraph wraps around the figure. Once the text reaches the
    bottom of the figure, it resumes using the full available width.
  </p>
</article>

<style>
  .story {
    display: flow-root;
    max-inline-size: 42rem;
  }

  .portrait {
    float: left;
    float: inline-start;
    inline-size: 9rem;
    margin: 0 1rem 0.75rem 0;
    margin-inline: 0 1rem;
  }

  .portrait-art {
    aspect-ratio: 1;
    border-radius: 50%;
    background: linear-gradient(135deg, coral, rebeccapurple);
  }
</style>
```

物理值 `left` 是回退声明；后面的逻辑值 `inline-start` 在受支持时会跟随书写方向。逻辑外边距能让间距始终位于靠近正文的一侧，同时适应从左到右和从右到左的布局。

## 塑造文字环绕轮廓

默认情况下，文字会环绕浮动元素的矩形外边距盒。`shape-outside` 可以把轮廓替换为圆形、椭圆、多边形或图片的 Alpha 形状。它只影响文字环绕；如果视觉形状也需要一致，应另行使用 `clip-path` 或 `border-radius`。

```html
<section class="profile">
  <div class="avatar-shape" aria-hidden="true"></div>
  <p>
    The text follows a circular contour instead of the element's square
    border box. Shape margin adds breathing room around the contour.
  </p>
</section>

<style>
  .profile {
    display: flow-root;
    max-inline-size: 38rem;
  }

  .avatar-shape {
    float: left;
    float: inline-start;
    inline-size: 10rem;
    block-size: 10rem;
    margin-inline-end: 1rem;
    border-radius: 50%;
    shape-outside: circle(50%);
    shape-margin: 0.5rem;
    background: radial-gradient(circle at 35% 30%, gold, tomato 70%);
  }
</style>
```

`shape-outside` 只适用于浮动元素，而且元素必须具有可确定的尺寸。如果形状来自图片，应提前声明图片尺寸，避免加载完成后布局跳动。

## 包含与清除浮动

`display: flow-root` 会建立新的块级格式化上下文。它能让容器包住内部浮动，又不会裁掉阴影或焦点轮廓，因此是新代码中更合适的包含方式。

如果后续元素必须从已有浮动的下方开始，可以使用 `clear`：

```css
.next-section {
  clear: both;
}
```

旧代码中还可能出现 clearfix。它通过在浮动内容之后插入一个块来解决相同的包含问题：

```css
.clearfix::after {
  display: block;
  clear: both;
  content: "";
}
```

维护旧组件时可以保留 clearfix；新组件则优先使用 `flow-root`，因为它能直接表达设计意图。

## 阅读顺序与响应式行为

浮动改变的是视觉位置，而不是 DOM 顺序。应把插图放在它所说明的段落附近，让键盘和辅助技术的阅读顺序仍然有意义。

长单词、窄栏和过大的插图可能把正文挤成难以阅读的细条。空间不足时应取消浮动：

```css
@media (max-width: 32rem) {
  .portrait,
  .avatar-shape {
    float: none;
    margin: 0 auto 1rem;
  }
}
```

## 练习：响应式侧引文

创建一段侧引文：宽屏时浮动到行内末端，由文章容器完整包住；窄屏时回到正常文档流。

### 解答

```html
<article class="report">
  <aside class="pull-quote">
    Small layout details can make long text easier to scan.
  </aside>
  <p>
    A float is appropriate here because the surrounding prose should wrap
    around the quotation. The quotation remains next to the paragraph it
    summarizes in the document order.
  </p>
</article>

<style>
  .report {
    display: flow-root;
    max-inline-size: 44rem;
  }

  .pull-quote {
    float: right;
    float: inline-end;
    inline-size: min(16rem, 45%);
    margin: 0 0 1rem 1.25rem;
    margin-inline: 1.25rem 0;
    padding-inline-start: 1rem;
    border-inline-start: 0.25rem solid rebeccapurple;
    color: rebeccapurple;
    font: 700 1.15rem/1.4 system-ui;
  }

  @media (max-width: 32rem) {
    .pull-quote {
      float: none;
      inline-size: auto;
      margin: 0 0 1rem;
    }
  }
</style>
```

文章的 `flow-root` 会包含引文，逻辑属性会跟随书写方向，媒体查询则防止引文在小屏幕上把正文挤得过窄。
