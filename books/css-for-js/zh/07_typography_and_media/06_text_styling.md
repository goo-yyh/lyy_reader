# 文本样式

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/06-text-styling

在课程的第一单元中,我们涵盖了 [fundamentals of typography](https://courses.joshwcomeau.com/css-for-js/00-recap/07-typography),例如创建粗体/斜体文本、字体大小和文本对齐。

在这个教训中,我们要扩展这种知识. 我们再学习几个技巧,看看文字布局如何与其他模块中的一些东西交叉.

## 行长

你试过在大屏幕上读维基百科吗? 直到最近,它看起来是这样的:

![Screenshot of a wikipedia article about Orange Shirt Day, a Canadian event raising awareness about the Indian residential school system. The text is very wide, since it was taken on a large screen.](../../images/07_typography_and_media_06_01_screenshot_of_a_wikipedia_article_about_orange_shirt_day_a_canadian_event_raising_awareness_about_the_indian_residential_school_system_the_text_is_very_wide_since_it_was_taken_on_a_large_screen.png)

维基百科并没有限制最大宽度。 昔以广广如来.

这似乎是件好事,因为它利用了所有可用的空间,但文本却更难阅读。 得扫描这些宽线 往往会令我们眼睛疲惫 而当我们到达一行的尽头时,很难知道下一行是哪个.

当我在网络上遇到这样的文字时,我最终需要使用文字选择来跟踪行的包装:

理想线长度的研究有些混杂,但大多数来源都同意可接受的范围是: [between 50 and 75 characters per line](https://baymard.com/blog/line-length-readability).

幸运的是, CSS 拥有用于此目的的内置单元—— `ch` 单位 :

```html
<style>
  p {
    max-width: 50ch;
    margin-bottom: 1em;
  }
</style>

<p>
  Many poor golf courses are made in a futile attempt to eliminate the element of luck. You can no more eliminate luck in golf than in cricket, and in neither case is it possible to punish every bad shot. If you succeeded you would only make both games uninteresting.
</p>
<p>
  It is an important thing in golf to make holes look much more difficult than they really are. People get more pleasure in doing a hole which looks almost impossible, and yet is not so difficult as it appears.
</p>
<p>
  Excerpt taken from <cite>GOLF ARCHITECTURE</cite> by Dr. A Mackenzie, published 1920.
</p>
```

`1ch` 等于 `0` 字符,在当前字体大小。

是否设置宽度为 `50ch` 意思是平均每行50个字符? 不尽然。 根据字体, `0` 字符可能比平均值小得多或更厚。

在这个平台上,我使用一个叫做 [Wotfard](https://www.atipofoundry.com/fonts/wotfard). Wotfard 的“ 0” 粗体: 我发现50ch 的线长大约为 70 个字符。

最终,我们不需要 *too* 准确的在这里。 只要我们靠近50-75个角色的甜点,我们的用户就会有愉快的阅读体验.

## 文本对齐

内 [Module 4](https://courses.joshwcomeau.com/css-for-js/04-flexbox/02-cardinality),我们看到如何 Flexbox 可以用来精确控制元素的分布,包括段落.

你可能会怀疑: `text-align` 仍然可以发挥作用,在 Flexbox / Grid 世界吗?

似乎这两种方法可以互换使用,在Flex栏内:

```html
<style>
  .with-text-align {
    text-align: center;
  }

  .with-flexbox {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  p {
    padding: 16px;
  }
</style>

<div class="with-text-align">
  <p>Hello there!</p>
  <p>These paragraphs are centered</p>
</div>

<hr />

<div class="with-flexbox">
  <p>Hello there!</p>
  <p>These paragraphs are centered</p>
</div>
```

事实上,他们做的非常不同。 检查此示例 :

```html
<style>
  .with-text-align {
    text-align: center;
  }

  .with-flexbox {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  p {
    max-width: 50ch;
    padding: 16px;
  }
</style>

<div class="with-text-align">
  <p>
    It is advisable to drain golfing land much more thoroughly and efficiently than ordinary farm land, but, on the other hand, by exercising a little thought it can be done much more cheaply. For the purpose of golf it is not only unnecessary to drain as deeply as is customary for agricultural purposes, but it is much cheaper and more satisfactory to adopt a system of shallow drains.
  </p>
</div>

<hr />

<div class="with-flexbox">
  <p>
    It is advisable to drain golfing land much more thoroughly and efficiently than ordinary farm land, but, on the other hand, by exercising a little thought it can be done much more cheaply. For the purpose of golf it is not only unnecessary to drain as deeply as is customary for agricultural purposes, but it is much cheaper and more satisfactory to adopt a system of shallow drains.
  </p>
</div>
```

这是怎么回事? 那个 `text-align: center` 将所有单个字符移到每行的中间, 即你期望在丰富的文本编辑器中工作的方式。

`align-items`不过,更多的是布局对齐。 已经就位 *the paragraph as a block*。它不影响该街区内的个人角色。

通过在每个段落中添加一个粉红色的边框,我们可以更清楚地看到发生了什么:

![The code playground result from above, with a pink border around each paragraph](../../images/07_typography_and_media_06_02_the_code_playground_result_from_above_with_a_pink_border_around_each_paragraph.png)
