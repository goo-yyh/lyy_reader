# Border

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/06-border

在 padding/border/margin 这个三件套里，border 有点特殊；不像另外两个，它带有视觉/装饰性的部分。

border 有三个专属样式：

- Border width（例如
  
  3px
  
  ,
  
  1em
  
  ）
- Border style（例如
  
  solid
  
  ,
  
  dotted
  
  ）
- Border color（例如
  
  hotpink
  
  ,
  
  black
  
  ）

它们可以组合成一个简写：

```css
.box {
  border: 3px solid hotpink;
}
```

唯一必需的字段是 `border-style`。没有它，就不会显示边框！

```css
.not-good {
  /* 🙅‍♀️ Won't work – needs a style! */
  border: 2px pink;
}

.good {
  /* 🙆‍♀️ Will produce a black, 3px-thick border */
  border: solid;
}
```

和 padding 一样，你可以用更具体的属性覆盖更宽泛的属性。这对于创建元素的多个“变体”很有用。

```html
<style>
  .box {
    width: 50px;
    height: 50px;
    border: 10px solid black;
  }

  .box.one {
    border-color: deeppink;
  }
  .box.two {
    border-color: gold;
  }
  .box.three {
    border-color: turquoise;
  }
</style>

<div class="box one"></div>
<div class="box two"></div>
<div class="box three"></div>
```

我们在 `.box` 类上指定了黑色边框，但每个盒子变体都会用自定义颜色覆盖它。

（顺便说一下，如果你在想为什么选择器是 `.box.one` 而不是 `.one`，这是因为我喜欢它在语义上读起来的方式！`.box` 前缀并不是必须的，但它让意图更清楚。）

**这里有个有趣事实：** 如果我们 *没有* 指定 border color，它会默认使用元素的文字颜色！看这个例子：

```html
<style>
  .box {
    /* No border color specified: */
    border: 4px solid;
  }
  .box.one {
    /* Specify the *text* color: */
    color: hotpink;
  }
  
  .box.two {
    color: slateblue;
  }
</style>

<div class="box one">One</div>
<div class="box two">Two</div>
<div class="box three">Three</div>
```

如果你想显式指定这种行为，可以使用特殊关键字 `currentColor`。

`currentColor` 永远引用元素最终计算出的文字颜色（不管它是显式设置的，还是继承来的），而且它可以用在任何需要颜色的地方：

```css
.box {
  color: hotpink;
  border: 1px solid currentColor;
  box-shadow: 2px 2px 2px currentColor;
}
```

## Border radius

CSSWG? 发布过一份他们在 CSS 语言中犯过的 [错误列表](https://wiki.csswg.org/ideas/mistakes)。其中有一条是：

> border-radius should have been corner-radius.

这个理由并不难理解；`border-radius` 属性会让元素圆角化，即使它根本没有 border！

和 `padding` 一样，`border-radius` 可以为每个方向接受离散值。不过和 `padding` 不同，它关注的是具体的 *角*，而不是具体的边。来看几个例子：

```html
<style>
  .box {
    width: 100px;
    height: 100px;
    border: 4px solid hotpink;
    border-radius: 25px;
  }
</style>

<div class="box"></div>
```

```html
<style>
  .box {
    width: 100px;
    height: 100px;
    border: 4px solid hotpink;
    border-radius: 10px 10px 40px 40px;
  }
</style>

<div class="box"></div>
```

```html
<style>
  .box {
    width: 100px;
    height: 100px;
    border: 4px solid hotpink;
    border-top-left-radius: 8px;
    border-top-right-radius: 16px;
    border-bottom-right-radius: 32px;
    border-bottom-left-radius: 64px;
  }
</style>

<div class="box"></div>
```

你也可以使用百分比；50% 会把形状变成圆形或椭圆，因为每个角的半径都是总宽度/高度的 50%：

```html
<style>
  .box {
    width: 100px;
    height: 100px;
    border: 4px solid hotpink;
    border-radius: 50%;
  }
</style>

<div class="box"></div>
```

`border-radius` 可以做出一些很花哨、很狂野的效果，我们会在 [课程后面](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02-radius) 学到更多。
