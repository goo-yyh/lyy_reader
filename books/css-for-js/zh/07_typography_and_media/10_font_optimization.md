# 字体优化

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/10-font-optimization

字体优化是一个 *huge* 一个远远超出了本课程的范围。

我将链接到这篇文章底部的一些资源, 但是为了我们的目的,我建议让Google为我们做所有艰苦的工作.

关于谷歌字体的一个鲜为人知的事实是,它们来了 *heavily* 优化了 举个例子

Inter是一个受到批评的sans-serif字体. 自由开源. 当你从它的下载时 [official website](https://rsms.me/inter/)每个 `.woff2` 字体文件从99kb到151kb不等. 当我在一个样本产品中增加了3个字体权重时,它下载了价值427kb的字体.

当我通过Google字体装入相同的3个字体重量时,它把它们全部挤进1个文件*,只有37kb. 储蓄超过90%!

在这部视频中,我们将展示这怎么可能,以及我们如何可以自主办Google的优化版字体.

> 视频跳过 。

除了这段视频中显示的方法外,Discord成员tris还共享了一个有用的工具, [google-webfonts-helper](https://gwfh.mranftl.com/fonts)。它允许您从 Google Fonts 快速下载优化字体。 这似乎更方便一些,尽管有一个警告:它不支持可变字体.

> 字体优化
>
> 如果我们能降低每个字体文件的文档大小,就可以在不损害性能的情况下增加表达力.
>
> 例如,如果您的应用程序只包含英语这样的单一语言,您可以删除只出现在其他语言中的格言,比如 `é` 或 `ç`。这可以大大缩小字体文件的大小。
>
> 字体优化超出了本课程的范围, 但这里有一些资源可以让你开始:
>
> - 使用 Glyphhanger 优化字体文件
>
>   由萨拉·苏艾丹编剧.
> - 减少网络字体大小
>
>   ,来自Google网站的指南.dev.
