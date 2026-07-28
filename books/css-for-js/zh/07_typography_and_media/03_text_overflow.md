# 文本重叠流

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/03-text-overflow

你有没有想过浏览器的文本放置算法如何运作? 如何决定何时断线?

结果是,算法(相对)直截了当,直截了当. 如果你曾经需要手动编辑一个Markdown文件,使每行保持在80个字符以下,你可能遵循了一个非常相似的过程.

事情是这样的:

(文本来源 : [The Underground Railroad by William Still](https://www.gutenberg.org/files/15263/15263-h/15263-h.htm))

浏览器将字符分组为"字". 这个词,在这种情况下,是一个不能被拆散的字符集. "https://www.google.com” 是一个词。 “kool kat 99”也是如此。

单词由"破碎的字符"分隔. 那个 CSS 规格称为 [soft wrap opportunities](https://www.w3.org/TR/css-text-3/#line-breaking)。每个白空间字符都是一种软的包装机会。 破折号字符也是`-`).

当内容溢出到包含的块外时,浏览器会寻找最接近的软包装机会,然后将所有东西分割到下一行. 此过程重复所有文字.

> 非破损空间
>
> 假设我们想在段落中增加一个空格,但在某种程度上 *doesn't* 创建一个软的包装机会。 换句话说,一个不能用于断线的空间.
>
> 有一个特殊的 HTML 可用于此情形的实体: `&nbsp;`.
>

>
> 如果你从来没有见过 HTML 将“特殊”字符嵌入 HTML例如, `&gt;` 将产生大比喻。`>`).
>
> `&nbsp;` 是“不突破空间”的代码。 一个将两边的单词连接成单个不可破的巨字的白空间字符.
>
> 以下是一个例子:
>
> 尝试调整结果框的大小,并注意“10美元”永远不会被分割。
>
> 请注意: `&nbsp;` 这是为这种非常具体的局势设计的工具。 不应用于其他目的(如创建缩进). 我们会好好学习的 CSS- 驱动的方式做到这一点 在未来的教训!

> 平衡文本
>
> 许多设计师对默认文本放置算法不满意. 它可以导致"widows",一个单词单独留在一段的底部:
>
> ![An example of a widow, showing a single word on its own line at the bottom of a paragraph](../../images/07_typography_and_media_03_01_an_example_of_a_widow_showing_a_single_word_on_its_own_line_at_the_bottom_of_a_paragraph.png)
>
> 一个更精密的算法将尝试"平衡"文本,以避免像这样的偏斜文本元素.
>
> 几年前,阿多比做了一个 CSS 建议支持备选文本放置算法。 最近开始在浏览器中登陆 [text-wrap property](https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap):
>
> ![Two paragraphs side-by-side that show the difference between the two algorithms](../../images/07_typography_and_media_03_02_two_paragraphs_side_by_side_that_show_the_difference_between_the_two_algorithms.png)
>
> 当我在2024年初写这个时,浏览器的支持是那么的,周围是 [70% support](https://caniuse.com/mdn-css_properties_text-wrap)。这可能足以实现这样的“好到有”增强,但如果大家希望有一个一致的经验,则可以使用多种填充/图书馆:
>
> - 阿多比的原创作品 JavaScript 多元填充
> - React 环绕平衡器
>
>   页:1 React 平衡文本的组件。 由Vercel开发商Shu Ding创建

这里有一个问题:如果一个单词太长,不适合装在容器里,怎么办? 如果没有"软包装机会"出现, 防止一个字溢出呢?

你以前可能一直处于这种令人沮丧的境地:

```html
<div class="wrapper">
  <p>
    This is a narrow column of text, with a very long word: antidisestablishmentarianism.
  </p>
  <p>
    The same problem happens with URLs: https://www.somewebsite.com/articles/a1b2c3
  </p>
</div>
```

当我们考虑算法时,这有其原因:浏览器只能根据"软包装机会"进行分割. 包含 `antidisestablishmentarianism` 没有这种机会。

现在,溢出是一个熟悉的对抗者,我们有一些工具可以用来对付它。 我们可以加一个滚动条 `overflow: auto`,或者我们可以选择 核选择,并切除一切 `overflow: hidden`.

然而,在处理文本时,我们有一些额外的工具。

## 环绕到多行

带着 `overflow-wrap` 属性,我们可以行长字/字符串 :

```html
<style>
  p {
    overflow-wrap: break-word;
  }
</style>

<div class="wrapper">
  <p>
    This is a narrow column of text, with a very long word: antidisestablishmentarianism.
  </p>
  <p>
    The same problem happens with URLs: https://www.somewebsite.com/articles/a1b2c3
  </p>
</div>
```

`overflow-wrap: break-word` 调整文字定位算法。 如果浏览器意识到它不符合当前单词, *and* 它没有任何多余的软包装机会,这个声明允许浏览器在任何字符后突破.

此属性在所有浏览器中都被支持 。 在Internet Explorer 中,该属性被称为 `word-wrap` 改为 `overflow-wrap`,所以你需要提供两个属性 如果瞄准IE。

### 连字符

`overflow-wrap: break-word` 将长字分割成多个行,而没有任何视觉迹象表明一个字已被分割。

在平面媒体中,分词比较常见的是,为此建立了一个公约:连字符.

连字符是破折号字符(`-`),曾加入同名词的两个部分,像这样:

```
This sentence is truncated prema-
turely with a hyphen, to indi-
cate that the word continues
on the next line.
```

添加连字符不是文字定位算法的一部分,但我们可以与 `hyphens` 属性 :

```html
<style>
  p {
    overflow-wrap: break-word;
    hyphens: auto;
    
    /* Prefix for Safari */
    -webkit-hyphens: auto;
  }
</style>

<div class="wrapper">
  <p>
    This is a narrow column of text, with a very long word: antidisestablishmentarianism.
  </p>
</div>
```

`hyphens: auto` 攻击性比 `overflow-wrap: break-word`. `overflow-wrap` 只有在线条前面没有软包装机会(空格或破折号)时才能踢进去,而 `hyphens: auto` 宁可连字符,也不要把长字推到下一行。

*In theory,* 我们不需要 `overflow-wrap: break-word` 当我们有了 `hyphens: auto`但实际上,我发现 我得到了最好的结果 当我结合它们。 `overflow-wrap: break-word` 做一个更好的工作来确保文本 *never* 溢出或引起布局问题。 由于浏览器和操作系统之间有相当大的差异,所以这很棘手.

在文本选择方面,连字符将无法选择. 这很好, 因为这意味着断线的 URL 可以被复制/粘贴 。

在浏览器支持方面,包括IE在内的所有浏览器都支持这个属性.

> 抓到他们了
>
> `hyphens: auto` 只有在 `lang` 属性设置于 `<html>` 标记(而且它主要只使用英语,尽管一些浏览器为其他语言增加了连字符支持; [see a complete list](https://developer.mozilla.org/en-US/docs/Web/CSS/hyphens#browser_compatibility) 打开 MDN).
>
> 还有, `hyphens: auto` 浏览器与设备之间差异很大. Chrome将在macOS上的长URL中加入连字符,但不会在Windows上加入连字符. Firefox不支持这个 [hyphenated words on proper nouns](https://bugzilla.mozilla.org/show_bug.cgi?id=1550532).

## 椭圆

另一种选择是,我们可以走出去, 留下句子无穷...

```html
<style>
  p {
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>

<div class="wrapper">
  <p>
    This is a narrow column of text, with a very long word: antidisestablishmentarianism.
  </p>
  <p>
    The same problem happens with URLs: https://www.somewebsite.com/articles/a1b2c3
  </p>
</div>
```

奇怪的是,我们需要 `overflow: hidden` 顺序 `text-overflow` 工作的时候。 有点奇怪,但这就是它是什么。

### 单线椭圆

在其他情况下,我们也许希望完全防止线条的围合,如果线条不能装在一条线上,则加入椭圆形.

**Sometimes, this appears not to work.** 例如,在这个游乐场中,我们希望为学生名字太大而不适合的加一个椭圆形. 相反,它们正在排行:

```html
<style>
  /*
    This selector matches the table
    cells containing student names:
  */
  tbody th {
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 250px;
  }
</style>

<table>
  <thead>
    <tr>
      <th></th>
      <th>Trigonometric Functions</th>
      <th>The Unit Circle</th>
      <th>Non-Right Triangles</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="col">Eli Aquina</th>
      <td>89</td>
      <td>61</td>
      <td>74</td>
    </tr>
    <tr>
      <th scope="col">Zhivko Germano</th>
      <td>78</td>
      <td>96</td>
      <td>77</td>
    </tr>
    <tr>
      <th scope="col">George Julius Edward Bradley-Coulson</th>
      <td>84</td>
      <td>89</td>
      <td>92</td>
    </tr>
    <tr>
      <th scope="col">Nessa Wilfrith</th>
      <td>97</td>
      <td>83</td>
      <td>91</td>
    </tr>
    <tr>
      <th scope="col">Shafaqat Kohinoor Sadi Vsevolod</th>
      <td>93</td>
      <td>88</td>
      <td>79</td>
    </tr>
  </tbody>
</table>
```

注意某些学生的名字,如George和Shafaqat,是排行而不是截断的。

这里有一件微妙但很重要的事: 溢出管理踢进 *after* 断线算法。 首先,浏览器想出将断线放在哪里. 然后,它想出如何解决溢出。

为了截断内容,我们需要完全禁用行包。 我们可以用它 `white-space: nowrap`:

```diff
tbody th {
+ white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 250px;
}
```

试着把它复制到上面的游乐场!

> 谨慎使用
>
> 在添加这些属性之前,我们应该停下来思考一下可用性的影响. 如果用户看不到其余的文字,还能使用我们的产品吗?
>
> 在上述例子中,我们可以隐匿部分学生的名字,因为大概是因为老师对学生的名字很熟悉,不需要完整的价值. *
>
> 椭圆在显示预览/摘要时也是有用的.
>
> 如果用户已经不熟悉这些值,或者无法扩展文本以查看全部内容,我们应该选择一个不隐藏文本的替代解决方案.

### 多行椭圆

如果我们想显示几行,然后加入椭圆形呢?

很久以来,这是一个非常困难的问题,需要一些非常复杂的问题 JavaScript幸运的是,有解决这一问题的现代方法: `-webkit-line-clamp` 属性。

尽管有卖家前缀,但这个地产在 [all major browsers](https://caniuse.com/css-line-clamp)尽管它确实需要 几个伴奏声明:

```html
<style>
  main {
    border: solid;
    margin: 0 auto;
    padding: 16px;
  }
  p {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
    margin-bottom: 1em;
  }
</style>

<main>
  <p>
    No matter how long this paragraph is, only 3 lines will be shown, the rest concealed, and an ellipsis character will be added to demonstrate that there is more text that is not shown here.
  </p>
  <p>
    Short paragraphs don't get an ellipsis.
  </p>
</main>
```

我们需要 `overflow: hidden` 以隐藏将关闭的线条。

如果你认为这是一个可怕的仪式,与 `-webkit-box-orient` 和 `display: -webkit-box`,你不孤单:浏览器正在研究这个属性的新版本,叫做 `line-clamp`不幸的是,在编写本报告时,还很早。

> 小心点 Flexbox/Grid!
>
> 我偶尔会遇到这样的情况 `-webkit-line-clamp` 似乎没有用。 以下是问题的基本重现:
>
> ```html
> <style>
>   main {
>     display: flex;
>     height: 10rem;
>     padding: 16px;
>     border: solid;
>   }
>
>   p {
>     display: -webkit-box;
>     -webkit-box-orient: vertical;
>     -webkit-line-clamp: 3;
>     overflow: hidden;
>   }
> </style>
>
> <main>
>   <p>
>     Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
>   </p>
> </main>
> ```
>
> 我试图将文字限制在三行。 在第三行末尾,我确实看到椭圆形(`...`),但奇怪的是,其余的文本仍然可见。
>
> **Here’s the issue:** `-webkit-line-clamp` 没有, *actually* 删除额外的字符。 相反,它降低了元素的高度,使得只有三行可见. 然后,我把溢漏藏起来, `overflow: hidden`.
>
> **But with Flexbox, elements are stretched to fill their container.** 在这种情况下,集装箱有一个 `height` 页:1 `10rem`,默认情况下,该段将拉长以填充其容器。 这导致多余的线路变得明显,
>
> 我们可以通过改变该段的校正,在 Flexbox:
>
> ```html
> <style>
>   main {
>     display: flex;
>     height: 10rem;
>     padding: 16px;
>     border: solid;
>   }
>
>   p {
>     /*
>       👇 This is the important change:
>     */
>     align-self: flex-start;
>
>     display: -webkit-box;
>     -webkit-box-orient: vertical;
>     -webkit-line-clamp: 3;
>     overflow: hidden;
>   }
> </style>
>
> <main>
>   <p>
>     Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
>   </p>
> </main>
> ```
