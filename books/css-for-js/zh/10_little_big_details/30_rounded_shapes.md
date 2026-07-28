# 用 `clip-path` 创建圆润形状

`polygon()` 会创建由直线构成的裁剪区域。对于圆润形状，`clip-path` 还接受 `circle()` 和 `ellipse()`。

## 圆形语法

```css
.avatar {
  clip-path: circle(40% at 60% 45%);
}
```

第一个值是半径，`at` 后的位置是圆心。省略半径时，浏览器会根据尺寸关键字推导半径，常见选择包括 `closest-side` 和 `farthest-side`：

```css
.spotlight {
  clip-path: circle(closest-side at 30% 40%);
}
```

## 椭圆语法

椭圆具有彼此独立的水平、垂直半径：

```html
<div class="landscape" aria-hidden="true"></div>

<style>
  .landscape {
    inline-size: min(28rem, 100%);
    aspect-ratio: 16 / 9;
    clip-path: ellipse(46% 38% at 58% 50%);
    background: linear-gradient(145deg, gold, coral, rebeccapurple);
  }
</style>
```

椭圆参数顺序如下：

```text
ellipse(horizontal-radius vertical-radius at horizontal-position vertical-position)
```

与 `border-radius` 不同，裁剪会移除路径外部的绘制和命中测试区域，但不会改变布局；周围元素仍会为原来的矩形盒预留空间。

## 动画兼容形状

具有兼容值的两个圆形，或两个椭圆，可以平滑插值：

```css
.reveal {
  clip-path: circle(25% at 50% 50%);
  transition: clip-path 300ms ease-out;
}

.reveal:is(:hover, :focus-visible) {
  clip-path: circle(75% at 50% 50%);
}

@media (prefers-reduced-motion: reduce) {
  .reveal {
    transition: none;
  }
}
```

不要把关键内容藏在只能通过悬停触发的效果中。展开状态还必须能由键盘到达，而且 CSS 缺失时内容仍应可用。

## 复杂路径

`path()` 可以用 SVG 路径命令描述曲线和线段：

```css
.custom-shape {
  clip-path: path("M 0 20 Q 0 0 20 0 H 180 Q 200 0 200 20 V 100 H 0 Z");
}
```

这种写法中的路径坐标是固定值，不会自动随元素缩放，因此为一种尺寸设计的形状可能不适合另一种尺寸。响应式组件应优先使用基本形状；只有当目标轮廓确实需要时，才采用必须显式管理坐标的路径。
