# 管理过度流动

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/16-managing-overflow

让我们假设我们有一个网格孩子 会持有一个图像列表。 在较小的屏幕上,我们要添加一个水平滚动栏:

但是,当我们执行时,我们 `overflow: auto` 似乎不起作用:

我们给了我们 `image-list` 最大宽度 `100%`设置 `overflow: auto`那么为什么它不缩短尺寸?

我们常常想到 `fr` 单位作为分解剩余空间的一种方式,但这个单位还有一个关键方面: 它的反应 *based on its contents*.

如果我们把 一个真正的大孩子 在这个栏, `fr` 单位会增加来控制它。

以下是一个能更清楚地说明这种行为的例子:

如果你在网格支架中检查这个,你会注意到第二列已发展到1000px宽. 它必须这样做,因为柱子想要抑制孩子,孩子相当大.

解决这个问题有两种方法。

## 解决方案1:移动溢流

我们可以通过移动我们 `overflow: auto` 直接转到网格子 :

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: 175px 1fr;
    gap: 16px;
  }
  
  .box-container {
    overflow: auto;
  }
  
  .box {
    width: 1000px;
    height: 200px;
    background-color: peachpuff;
  }
</style>

<div class="grid">
  <div class="intro">
    <h2>My Photos</h2>
    <p>Here are some animals I saw on holiday:</p>
  </div>
  <div class="box-container">
    <div class="box"></div>
  </div>
</div>
```

回到原来的问题,我们可以解决问题 **by moving the `overflow: auto` up to the direct grid child:**

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: 175px 1fr;
    gap: 16px;
  }
  
  .image-container {
    overflow: auto;
  }
  
  .image-list {
    display: flex;
    gap: 16px;
    /*
      No more 'overflow: auto' or
      'max-width: 100%' here.
    */
  }
</style>

<div class="grid">
  <div class="intro">
    <h2>My Photos</h2>
    <p>Here are some animals I saw on holiday:</p>
  </div>
  <div class="image-container">
    <ul class="image-list">
       <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/cat-four-300px.jpg" />
      </li>
      <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/otter.jpg" />
      </li>
       <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/dog-three-300px.jpg" />
      </li>
       <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/meerkat.jpg" />
      </li>
    </ul>
  </div>
</div>
```

为什么这样有效? 我的直觉是 `fr` 有例外的内置: 如果网格孩子有 `overflow: auto`,它允许列缩小到该元素的自然宽度以下。 但是,这不 递归工作: **it has to be on the direct grid child, not a descendant.**

## 解决方案2:设置最小宽度

我们规定我们的第二纵队应该有宽度 `1fr`聪明地使用 `minmax`,我们可以指定,我们没事的 列缩小到孩子的宽度以下:

```html
<style>
  .grid {
    display: grid;
    gap: 16px;
    
    /* This is the changed line: */
    grid-template-columns:
      175px 1fr;
  }

  .image-container {
    overflow: hidden;
    background: red;
  }
  
  /* This stuff is unchanged: */
  .image-list {
    display: flex;
    gap: 16px;
    max-width: 100%;
    overflow: auto;
  }
</style>

<div class="grid">
  <div class="intro">
    <h2>My Photos</h2>
    <p>Here are some animals I saw on holiday:</p>
  </div>
  <div class="image-container">
    <ul class="image-list">
       <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/cat-four-300px.jpg" />
      </li>
      <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/otter.jpg" />
      </li>
       <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/dog-three-300px.jpg" />
      </li>
       <li>
        <img src="https://courses.joshwcomeau.com/cfj-mats/meerkat.jpg" />
      </li>
    </ul>
  </div>
</div>
```

通过改变 `1fr` 改为: `minmax(0, 1fr)`我们告诉专栏 它可以像它想要的那么小 它不应该担心试图在孩子们周围伸展。

CSS Tricks有一篇关于这个方法的精彩文章: [“Preventing a Grid Blowout”](https://css-tricks.com/preventing-a-grid-blowout/).
