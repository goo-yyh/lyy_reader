# 轮廓阴影

`box-shadow` 会沿着元素盒子绘制阴影；`filter: drop-shadow()` 则根据元素渲染结果的 Alpha 通道推导阴影。透明像素不会投下阴影，因此轮廓可以跟随不规则 PNG、SVG、文字字形或一组后代元素。

![阴影跟随可见轮廓的透明三维头像](../../images/10_little_big_details_10_01_3d_avatar_of_a_man.png)

```css
.avatar {
  filter: drop-shadow(
    0.25rem 0.5rem 0.7rem hsl(220deg 40% 10% / 0.4)
  );
}
```

该函数接受水平偏移、垂直偏移、可选的模糊半径和颜色。与 `box-shadow` 不同，它没有 `inset` 模式或扩张半径。

## 为组合形状添加阴影

过滤后的图像会包含元素已经绘制的后代。把一个滤镜应用到父元素，就能得到统一轮廓：

```html
<article class="card-cluster">
  <section class="card">First</section>
  <section class="card">Second</section>
  <span class="decoration" aria-hidden="true"></span>
</article>
```

```css
.card-cluster {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  filter: drop-shadow(
    0.25rem 0.5rem 1.5rem hsl(220deg 40% 10% / 0.28)
  );
}
```

这样会围绕卡片与装饰的可见并集生成一个阴影。如果分别给每张卡片使用 `box-shadow`，兄弟元素之间就会出现相互重叠的独立阴影。

![四个盒子的矩形阴影在盒子之间互相重叠](../../images/10_little_big_details_10_02_4_white_boxes_using_box_shadow.png)

![一个投影沿组合图形的外轮廓延伸](../../images/10_little_big_details_10_03_4_white_boxes_using_drop_shadow.png)

应有意识地选择滤镜目标：

- 需要透明图片轮廓投影时，过滤图片本身。
- 多个已绘制后代需要组成一个阴影时，过滤父元素。
- 需要盒子本身投影时，使用 `box-shadow`。

## 何时应使用 `box-shadow`

`box-shadow` 会跟随圆角，支持内阴影与扩张距离，也更适合直接表达普通矩形表面的高度：

```css
.dialog {
  box-shadow:
    0 1rem 3rem hsl(220deg 40% 10% / 0.22),
    0 0 0 1px hsl(220deg 40% 10% / 0.08);
}
```

可以串联多个 `drop-shadow()`，但后面的每个滤镜都会处理前一阶段的输出：

```css
.sticker {
  filter:
    drop-shadow(0 1px 1px hsl(0deg 0% 0% / 0.35))
    drop-shadow(0 8px 12px hsl(220deg 40% 10% / 0.22));
}
```

## 布局、裁剪与性能

非 `none` 滤镜会创建层叠上下文，从而改变后代 `z-index` 与外部内容的关系。带裁剪的祖先还可能截断扩展后的阴影。应预留足够绘制空间，并在每个真实的 overflow 容器中测试。

滤镜可能需要额外的合成步骤。大面积或动画区域中的大模糊半径可能代价很高，滚动时尤其明显。应在有代表性的设备上测量，并优先采用足以表达层次关系的最简单阴影。

不同渲染引擎和颜色管线的视觉结果可能略有差异。重要透明资源应在受支持浏览器中测试，但同时保留语义回退：即使没有阴影，界面也必须保持可理解。
