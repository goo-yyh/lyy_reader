# 单边阴影

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/03.02-single-sided-shadows

有时,我们希望我们的影子被投向单一的方向. 我们希望阴影在元素下方,而不是向四面八方溢出!

`box-shadow` 具有解决该问题的独特资格,因为单凭它就需要有可选的第四个理由: **spread radius.**

```css
.box {
  box-shadow: 0px 2px 4px 10px red;
  /*                       ^-- Spread! */
}
```

传播半径允许我们 *increase or decrease the size of the shadow*.

默认的扩展为 `0`,表示阴影与元素的大小相同. 传播 `2px` 表示阴影以2px向每个方向生长,成为4px宽度和4px高度.

框阴影 :

8px 8px 2px 0px hsl(0deg 0%/0.2) 互联网档案馆的存檔,存档日期2013-09-02.

;

展开

这如何帮助我们创造单面阴影?

暗影向四面八方蔓延的原因是 *blur* 半径 我们可以利用扩展半径来抵消这种生长,这样阴影就保持小. 然后,我们可以使用抵消来选择它应该显示在下面的哪一边:

框阴影 :

0px 0px 0px 0px hsl(0deg 0% / 0.2) 维基百科中的相关条目: 维基语录链接:名人名言 - 分类

模糊/ 分散

折换

需要一些实验才能找到正确的组合,这取决于你追求的效果.

我们可以用一个来清理密码 CSS 变量,链接模糊和扩展的光度:

```html
<style>
  .box {
    --blur: 8px;
    --spread: calc(var(--blur) * -1);
    --offset: 12px;
    
    box-shadow:
      0px var(--offset)
      var(--blur) var(--spread)
      hsl(0deg 0% 0% / 0.2);
  }
</style>
<div class="box">
  Hello
</div>
```

这些例子显示了底边的阴影,因为这是最常见的. 您可以通过调整横向/纵向偏移来改变阴影出现的哪一边:

```html
<style>
  .box {
    --blur: 8px;
    --spread: calc(var(--blur) * -1);
    
    box-shadow:
      12px 0px
      var(--blur) var(--spread)
      hsl(0deg 0% 0% / 0.2);
  }
</style>
<div class="box"></div>
```

那个 `drop-shadow` 过滤功能确实 *not* 带一个 `spread` 参数,所以此特性是 `box-shadow`.
