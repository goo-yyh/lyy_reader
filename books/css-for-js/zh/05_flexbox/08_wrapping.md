# 环绕

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/08-wrapping

在单元一,我们看到 `inline` Flow布局中的元素具有超强能力: [they can line-wrap](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/09-flow-layout#inline-elements-can-line-wrap)。就像寿司卷被切成碎块一样,内线元素可以被分解,以分布在多行.

内 Flexbox,通过 `flex-wrap` 属性。

让我们更多地了解它是如何运作的:

> 视频跳过 。

以下是影片的最终结果:

## 内容与项目

> 视频跳过 。

这是这段视频的演示单元:

主轴

横轴

弹性方向:行

弹性方向:列

弹性方向:行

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

对齐项目:灵活启动

对齐内容: 伸展

对齐内容:灵活启动

对齐内容: 弹性结束

对齐内容: 中

对齐内容:基准

对齐内容:灵活启动

> 两个维度
>
> 在这个教训之前,我们看到的所有例子都存在于一个维度中. `flex-wrap` 允许我们把脚趾插入二维布局.
>
> 但最终我们不会去 *too* 深入此经. 原因是 CSS Grid 为二维布局提供了更令人信服的故事.
>
> CSS Grid 在所有主要浏览器中都得到了很好的支持,但在Internet Explorer中则没有. 如果你还需要支持IE,我建议对该浏览器进行合理的倒置(例如,不要把东西放入网格,把元素堆放在大柱子中). 支持浏览器 *not* 意味着经验必须100%相同。

## 锻炼

### 解开的煎饼

这里的布局,我敢打赌,你在营销页面上见过:

现在我们可以通过媒体查询来解决, 但我宁愿用 Flexbox我们应该能够用弹性包装来重建这种效果!

试试看:

```html
<style>
  main {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }
  article {
    flex: 0 1 150px;
  }
</style>

<main>
  <article></article>
  <article></article>
  <article></article>
</main>
```

**Solution:**

> 视频跳过 。

这种布局被称为 [“Deconstructed pancake”](https://web.dev/articles/one-line-layouts#02_the_deconstructed_pancake_flex_grow_shrink_basewidth).
