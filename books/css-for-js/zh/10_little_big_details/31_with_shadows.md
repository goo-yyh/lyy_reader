# 有阴影

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08.03-with-shadows

这里有些奇怪: 为什么这个元素上看不到阴影?

原因是 *filters are applied before clip-path*这里有一个操作命令, 这意味着阴影正在被剪除。

我们可以通过将滴影移到母元素来解决这个问题:

我们需要使用 `filter: drop-shadow` 因为 `box-shadow` 它会把阴影加进长方形箱型容器

这是一个很常见的GACCHA, 但幸运的是, 工作不是太多麻烦!
