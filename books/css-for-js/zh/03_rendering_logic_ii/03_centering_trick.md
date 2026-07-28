# 居中技巧

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/03-centering-trick

我们已经看到，可以通过指定距离边缘的距离来定位元素，比如这样：

```css
.box {
  /* Distance from the top edge: */
  top: 0px;
  /* Distance from the left edge: */
  left: 50px;
}
```

绝对定位元素还有另一个拿手技巧；我们可以使用这些属性让元素居中！

> 视频已跳过。

下面是视频中的 playground：

```html
<style>
  .box {
    position: absolute;
    top: 0px;
    left: 0px;
    right: 0px;
    bottom: 0px;
    width: 100px;
    height: 100px;
    margin: auto;
    background: deeppink;
  }
</style>

<div class="box"></div>
```

要让这个技巧生效，有 4 个重要组成部分：

- 绝对定位（
  
  position: absolute
  
  ）
- 距离每条边的距离相等（理想情况下是
  
  0px
  
  ）
- 固定尺寸（定义
  
  width
  
  和
  
  height
  
  属性）
- 饥饿的 margin（
  
  margin: auto
  
  ）

> 现在还相关吗？
>
> 随着现代布局算法（Flexbox 和 Grid）的兴起，你可能会想这个技巧是否仍然值得使用。
>
> 事实上，我仍然经常使用这个技巧！它尤其适合重要的 UI 片段，比如 modal、drawer 或 dialog box。

## “inset” 属性

如我们所见，居中技巧需要把 4 个边缘属性设置为相同的值：

```css
.box {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}
```

这感觉非常繁琐，而现代 CSS 给了我们一种更简洁的方式来完成它：

```css
.box {
  inset: 0;
}
```

`inset` 属性会把 4 个边缘属性（`top`、`left`、`right` 和 `bottom`）都设置为提供的值。

它对这个居中技巧很有用，在我们希望元素在父元素内部“inset”时也很有用：

```html
<style>
  .box {
    position: absolute;
    inset: 25px;
    background: deeppink;
  }
</style>

<div class="box"></div>
```

这等价于：

```css
.box {
  position: absolute;
  top: 25px;
  left: 25px;
  right: 25px;
  bottom: 25px;
  background: deeppink;
}
```

所有现代浏览器都支持这个属性——caniuse 显示它已经覆盖了 [92.6% 的用户](https://caniuse.com/mdn-css_properties_inset)。如果你需要支持 Internet Explorer，就应该继续使用 `top`/`left`/`right`/`bottom` 组合。

在接下来的课程中，我会继续使用 `top`/`left`/`right`/`bottom` 而不是 `inset`，但这只是因为我最初创建这些课程时还没有习惯使用 `inset`。往后，我会经常使用 `inset`，也建议你这么做！

