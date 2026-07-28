# 边框

边框位于元素的内边距和外边距之间。与 padding、margin 不同，它带有明确的视觉样式。

每条边框都有三个组成部分：

- `border-width`，例如 `1px`、`0.125rem` 或 `thin`
- `border-style`，例如 `solid`、`dashed` 或 `dotted`
- `border-color`，例如 `hotpink`、`transparent` 或 `currentColor`

简写可以同时设置三者：

```css
.box {
  border: 3px solid hotpink;
}
```

三个值可以按任意顺序书写，不过“宽度—样式—颜色”是最常见的惯例。

## 默认值与简写行为

`border-style` 的初始值是 `none`，所以只设置宽度和颜色不会产生可见边框：

```css
.missing-style {
  /* No visible border because border-style remains none. */
  border-width: 2px;
  border-color: hotpink;
}
```

如果只提供样式，省略的部分会使用默认值：

```css
.default-width-and-color {
  /* medium solid currentColor */
  border: solid;
}
```

默认宽度是 `medium`，默认颜色是 `currentColor`。

与其他简写一样，`border` 会重置它所包含的属性：

```css
.card {
  border-color: hotpink;
  border: 2px solid;
}
```

第二条声明会把颜色重置为默认的 `currentColor`，前面的粉色不再生效。`border` 简写还会把 `border-image` 重置掉，因此在扩展现有设计时要有意识地使用它。

可以单独设置某个物理方向或逻辑方向：

```css
.physical {
  border-top: 4px solid tomato;
}

.logical {
  border-block-start: 4px solid tomato;
  border-inline-end-width: 8px;
}
```

逻辑方向会跟随书写模式，物理方向则始终固定。

## `currentColor`

`currentColor` 指向元素的 `color` 计算值。借助它，装饰可以跟随文字颜色，而不必重复设计令牌：

```html
<style>
  .message {
    color: rebeccapurple;
    border: 2px solid currentColor;
    box-shadow: 0 3px 0 currentColor;
  }

  .message.warning {
    color: darkorange;
  }
</style>

<p class="message">Saved successfully.</p>
<p class="message warning">Check this field.</p>
```

第二条消息只修改了 `color`，文字、边框和阴影就会一起改变。因为 `border-color` 默认就是 `currentColor`，写成 `border: 2px solid` 也会得到相同的边框颜色。

## 边框参与布局

边框属于盒模型的一部分。使用 `content-box` 时，边框加在声明的内容尺寸之外；使用 `border-box` 时，边框包含在声明尺寸之内。

`outline` 则不同：

```css
.button:focus-visible {
  outline: 3px solid Highlight;
  outline-offset: 3px;
}
```

轮廓不占据布局空间，并且可以画在边框外侧，因此很适合作为焦点提示。不要在没有提供同等清晰替代方案的情况下移除浏览器焦点轮廓。

## 圆角

`border-radius` 会圆化边框盒，即使元素并没有可见边框：

```html
<style>
  .box {
    width: 120px;
    height: 80px;
    background: hotpink;
    border-radius: 16px;
  }
</style>

<div class="box"></div>
```

一个值应用到四个角。四个值从左上角开始，按顺时针顺序应用：

```css
.box {
  border-radius: 8px 16px 32px 64px;
}
```

它等价于：

```css
.box {
  border-top-left-radius: 8px;
  border-top-right-radius: 16px;
  border-bottom-right-radius: 32px;
  border-bottom-left-radius: 64px;
}
```

两个值会交替应用到对角：第一个控制左上角和右下角，第二个控制右上角和左下角。

圆角也有逻辑属性。例如，`border-start-start-radius` 指向块起点边与行内起点边相交的那个角。

每个角的水平半径和垂直半径可以不同，斜杠用于分隔两组值：

```css
.ellipse-like {
  border-radius: 50% / 30%;
}
```

`border-radius: 50%` 会把正方形变成圆，把矩形变成椭圆。圆角会裁剪元素自身的背景和边框，却不会自动裁剪溢出的后代内容。只有确实需要裁剪这些内容时，才应添加合适的 `overflow` 值。

## 练习

说明下面规则在从左向右的横排文字中会生成怎样的边框：

```css
.badge {
  color: royalblue;
  border: solid;
  border-inline-start-width: 8px;
  border-radius: 12px 4px;
}
```

换成从右向左的文字后，什么会改变？

### 解答

四边都是实线和皇家蓝色。三边使用默认的 `medium` 宽度，行内起点侧宽度为 8px。

左上角和右下角半径是 12px；右上角和左下角半径是 4px。

在从右向左的文字中，8px 的逻辑边框会从左侧移到右侧。`border-radius` 给出的物理圆角模式不会镜像；如果圆角也应跟随阅读方向，请改用逻辑圆角属性。
