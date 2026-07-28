# 短手抓获

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/07-shorthand-gotcha

有一个 *really common* 当涉及到使用 `flex` 缩写。 我被它咬过无数次了

让我们在此视频中探索:

> 视频跳过 。

总结如下: `flex` 简手,我们设置 `flex-basis` 改为: `0`,以及 *this value will override any `width` you set*换言之, `width` 此片段没有效果( 当使用于 `flex-direction: row` 容器:

```css
.item {
  flex: 1;
  width: 200px;
}
```

为了防止这个意外,我们应该使用 `flex-basis`如果你需要设置 `flex-grow` 或 `flex-shrink`,请使用简写:

```css
.item {
  flex: 1 1 200px;
}
```
