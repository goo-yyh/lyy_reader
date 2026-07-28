# 选择器

CSS 提供了一套非常丰富的选择器，而且这些选择器可以用很多有趣的方式组合使用。

最直接的选择器，是选中某个特定标签或类名：

```css
/* Turn all links red! */
a {
  color: red;
}

/*
  Remove the underline from all elements that
  have been given a class of `navigation-link`
*/
.navigation-link {
  text-decoration: none;
}
```

组件库和 CSS 工具可能会自动生成类名，但浏览器仍然按照相同的 CSS 规则匹配最终选择器。理解选择器依然是调试、编写全局样式以及描述元素关系的基础。

接下来的内容集中介绍伪类、伪元素和组合器；无论采用哪种样式架构，它们都很常用。
