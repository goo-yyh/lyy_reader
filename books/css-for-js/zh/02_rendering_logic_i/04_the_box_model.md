# 盒模型

布局引擎会把大多数可见元素表示为矩形盒子。从内到外，每个盒子包含四个区域：

1. **内容（content）**——文字、图片或子盒子。
2. **内边距（padding）**——内容周围的透明空间。
3. **边框（border）**——围在内边距外侧、可以显示也可以透明的边缘。
4. **外边距（margin）**——边框之外、用于分隔当前盒子与其他盒子的空间。

![Illustration of a person in a winter coat, with a scarf and hat.](../../images/02_rendering_logic_i_04_01_illustration_of_a_man_in_a_winter_coat_with_scarf_and_hat.png)

可以用冬装来帮助记忆：人本身是内容，填充物是内边距，外套面料是边框，人与人之间的私人空间则是外边距。

不过这个类比也有边界。内边距和边框属于渲染出来的盒子，外边距位于盒子之外。元素背景默认会绘制到内边距中，并延伸到边框下方，却不会绘制到外边距中。

## `width` 设置的是哪一个盒子？

答案取决于 `box-sizing`。

它的初始值是 `content-box`。在这种模型中，`width` 和 `height` 设置的是**内容盒**尺寸，内边距和边框会加在这些尺寸之外。

```html
<style>
  section {
    width: 500px;
  }

  .box {
    width: 100%;
    padding: 20px;
    border: 4px solid;
  }
</style>

<section>
  <div class="box"></div>
</section>
```

`.box` 的内容宽度是 500px，它的边框盒宽度为：

```text
500px content
+ 40px horizontal padding
+  8px horizontal border
= 548px border-box width
```

因此，它会溢出宽度为 500px 的 section。如果还有外边距，外边距会继续位于这个 548px 边框盒之外。

![Browser developer tools showing the box-model calculation.](../../images/02_rendering_logic_i_04_02_screenshot_of_the_thing_element_showing_the_box_model_calculations.png)

使用 `border-box` 后，声明尺寸会包含内容、内边距和边框：

```html
<style>
  section {
    width: 500px;
  }

  .box {
    box-sizing: border-box;
    width: 100%;
    padding: 20px;
    border: 4px solid;
  }
</style>

<section>
  <div class="box"></div>
</section>
```

现在边框盒恰好是 500px。浏览器从中减去 40px 内边距和 8px 边框，留下 452px 的内容盒。

`box-sizing` 同样会影响 `min-width`、`max-width`、`min-height` 和 `max-height`。无论选择哪种模型，声明尺寸都不包含外边距。

## 设置项目级默认值

许多项目会让所有元素都采用 `border-box`，这样增加内边距或边框时，组件的外部尺寸仍然稳定：

```css
html {
  box-sizing: border-box;
}

*,
*::before,
*::after {
  box-sizing: inherit;
}
```

`box-sizing` 默认不会继承。第一条规则让根元素采用 `border-box`；第二条规则则让所有元素以及它们生成的 `::before`、`::after` 盒子显式继承这个选择。

这种基于继承的重置也很容易在某个子树边界上改写：

```css
.legacy-widget {
  box-sizing: content-box;
}
```

使用 `box-sizing: inherit` 的后代会跟随这个组件的选择。

两种模型并不存在放之四海而皆准的“正确答案”。`border-box` 通常更适合布局尺寸；如果必须让内容区域保持精确尺寸，`content-box` 也很有用。关键在于知道一条尺寸声明控制的是哪条边。

正式行为可以参考 [`box-sizing` 属性文档](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing)。

## 练习

计算下面盒子的内容盒、边框盒和外边距盒宽度：

```css
.box {
  box-sizing: border-box;
  width: 300px;
  padding-inline: 24px;
  border-inline: 6px solid;
  margin-inline: 10px;
}
```

然后把 `box-sizing` 改成 `content-box`，再计算一次。

### 解答

使用 `border-box` 时：

- 边框盒：300px
- 内容盒：`300 - 48 - 12 = 240px`
- 外边距盒：`300 + 20 = 320px`

使用 `content-box` 时：

- 内容盒：300px
- 边框盒：`300 + 48 + 12 = 360px`
- 外边距盒：`360 + 20 = 380px`

外边距始终位于两种尺寸模型之外。
