# 轮廓阴影

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/03.01-contoured-shadows

正如我们早些时候看到的,许多 CSS 滤波器的设计与图像效果良好. 他们好像直接从Photoshop挖出来!

`filter: drop-shadow` 这一趋势仍在继续。

在Photoshop中,当您在图层中添加一个投影时,它会将该阴影应用到 *opaque pixels* 在层。 它不会在地层本身形成一个矩形!

这意味着如果我们使用 `filter: drop-shadow` 在支持透明化的图像(如png, gif, svg)上,阴影将适用于图像中不透明的部分:

![3D avatar of a man](../../images/10_little_big_details_10_01_3d_avatar_of_a_man.png)

阴影

过滤器

框阴影

无

这个效果并不限于图像, DOM 节点!

来看看这个例子, 儿童元素溢出在边缘:

## 顿!

阴影

过滤器

框阴影

无

当我们申请时 `filter: drop-shadow` 对于一个元素,它将这个元素和它的所有后代(甚至非毗连的,像较小的圆形!)轮廓起来,并将阴影应用在这个形状上.

这是代码:

```html
<style>
  .card {
    filter: drop-shadow(
      2px 4px 8px hsl(0deg 0% 0% / 0.4)
    );
  }
</style>

<article class="card">
  <h2>Hi!</h2>
  <div class="decoration one"></div>
  <div class="decoration two"></div>
</article>
```

这很了不起,不是吗?

我们甚至可以申请 `filter: drop-shadow` 改为: *group* ,以确保我们没有任何"阴影重叠":

```html
<style>
  /*
    Apply the shadow to the grid parent,
    not the individual grid elements!
  */
  .grid {
    filter: drop-shadow(
      2px 4px 32px hsl(0deg 0% 0% / 0.4)
    );
  }
</style>

<main class="grid">
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
</main>
```

这可以防止出现无法想象的重叠现象,即: `box-shadow` 用于紧密分组的兄弟姐妹:

### 框阴影

![4 white boxes using box-shadow](../../images/10_little_big_details_10_02_4_white_boxes_using_box_shadow.png)

### 过滤器: 投影

![4 white boxes using drop-shadow](../../images/10_little_big_details_10_03_4_white_boxes_using_drop_shadow.png)

切换

扩展

有了这种超能力,你可能会想: `box-shadow`我们不应该只是使用 `filter: drop-shadow` 一直这样?

别这么快... `box-shadow` 有一些独特的技巧,它的袖子。 我们会在接下来的几个课上探索它们.

> 萨法里怪人
>
> 有时 `filter: drop-shadow` 在萨法里产生一些非常古怪的效果。
>
> 例如,我在这个课程平台的“注”功能上一直使用投影法。 学生Aravind指出,
>
> 在过去的一年里,我偶尔会注意到 与Safari和落影的怪异。 95%的时间是好的, 但你绝对应该测试你的投影 在Safari上,以确保它们不是阴暗的!
>
> 这个怪胎是特别和 `filter: drop-shadow`. `box-shadow` 工作始终如一。
