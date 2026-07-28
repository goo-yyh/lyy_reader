# 选择器

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/04-selectors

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

不过，在现代 JS 生态里，我们经常依赖工具来帮我们生成这些选择器（这一点会在 [Module 3](https://courses.joshwcomeau.com/css-for-js/03-components) 里更深入地讲）。因此，在这门课程中，我们不会把太多篇幅放在基础选择器上。

但即便使用现代工具，仍然有很多非常好用的选择器会派上用场。在接下来的几节课里，我们会介绍其中一些常见的选择器。
