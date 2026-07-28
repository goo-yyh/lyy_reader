# “弹性”简称

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/05-flex-shorthand

> 视频跳过 。

以下是影片中的Flex演示:

哈罗,世界!

Lorem Ipsum只是印刷和排字行业的假文本。 Lorem Ipsum从1500年代开始就成为业界的标准假文字,当时一个未知的打印机取了一种型号,并拼凑成一个型号标本书.

主轴

横轴

弹性方向:行

弹性方向:列

弹性方向:行

显示轴标签

参数内容: 弹性启动

参数内容: 弹性结束

参数内容: 中

参数内容: 间距

参数内容: 绕行

参数内容:空间均匀

参数内容: 弹性启动

对齐项目:长度

对齐项目:灵活启动

对齐项目:弹性终端

对齐项目: 中

对齐项目:基准

对齐项目:长度

为了让事情直截了当,这些演示单元对每一个可能的Flex属性都没有控制(例如: `flex`),但你可以在视频中效仿我的榜样,使用devtools添加自定义属性!

## 外卖

- 弹性
  
  需要3个个体值:
  
  - 弹性成形
    
    ,作为无单位值(例如:
    
    1
    
    )
  - 弹性收缩
    
    ,作为无单位值(例如:
    
    5
    
    )
  - 弹性基数
    
    ,作为长度单位(例如:
    
    200px 
    
    )
- 默认
  
  弹性成形
  
  将分发任何
  
  额外
  
  空间没有被元素占据。
- 弹性:1
  
  将指定
  
  弹性斜展: 1
  
  但它会
  
  (单位:千美元)
  
  设定
  
  弹性基数: 0
  
  的默认值。
  
  弹性收缩
  
  ,这是
  
  1
  
  .
- 从
  
  弹性基数
  
  是一个同义词
  
  宽度
  
  在弹性行中,我们实际上正在缩小每个孩子的长度,使其具有0px的“假宽度”,然后在每个孩子之间分配所有空间。

这最后的外卖由W3C的这幅图纸,

![](../../images/05_flexbox_05_01_flex_distributions.jpg)

## 练习

### 猫报

想象一下我们在为猫造报纸

![](../../images/05_flexbox_05_02_cat_newspaper.png)

它应由宽度和高度相等的3列组成。 随着视门收缩,图像应该缩小:

**Note:** 当风景点是 *really* 小的,就像它在非全屏游乐场,你可能会发现柱子溢出/变得不对称. *You can ignore this problem for now* 并专注于更大的景点;我们将讨论下面真正狭小的景点问题.

```html
<style>
  img {
    width: 100%;
  }

  main {
    display:flex;
  }

  article {
    flex: 1 1 auto;
  }
</style>

<main>
  <article>
    <img
      src="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg"
    />
    <section>
      <h2>Study: Catnip is GOOD</h2>
      <p>
        The number-crunching mousers have good news for us
        all: catnip is as good for us as it feels!
      </p>
    </section>
  </article>
  <article>
    <img
      src="https://courses.joshwcomeau.com/cfj-mats/cat-two-300px.jpg"
    />
    <section>
      <h2>My journey from the city to the exurbs</h2>
      <p>
        When the human said we'd be moving to rural
        Wisconsin, I was indifferent; who cares where we
        live, as long as they keep the wet food coming,
        right? But I soon discovered: Wisconsin has an
        incredible bounty of mice and cheese.
      </p>
    </section>
  </article>
  <article>
    <img
      src="https://courses.joshwcomeau.com/cfj-mats/cat-three-300px.jpg"
    />
    <section>
      <h2>Their trinkets deserve to fall.</h2>
      <p>
        Fellow felines, I trust that you know my
        frustration well. Humans are constantly running
        around doing unimportant things. Going out without
        bringing us anything back. It boggles the mind!
        But I found One Neat Trick to get them to pay us
        more attention…
      </p>
    </section>
  </article>
</main>
```

**Solution:**

> 视频跳过 。

**Addendum:**

在较小的屏幕上,这个解决方案不太有效... 在这份增编中,我们将谈论 *why* 它不起作用, 并学习一个重要 Flexbox 原则:

> 视频跳过 。
