# Grid 领域

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/07-grid-areas

杀手特征 CSS Grid我认为,是能够命名电网区域, 并为它们分配元素。

在这部影片中,我们了解到 `grid-template-areas` 和 `grid-area`:

> 视频跳过 。

> 更正
>
> 在以上视频中,我们看到以下声明:
>
> ```css
> .wrapper {
>   grid-template-rows: 80px 2fr;
> }
> ```
>
> 这里没有明显的错,但是那里 *is* 有点奇怪,我为什么设定 `2fr` 这里?
>
> 答案是:这是个错误。 这个游乐场的早期版本使用了分数单位用于 *both* 数行. 当我更新第一行使用像素时,我忘了更改第二行.
>
> 正如我们所见 [Grid Construction lesson](https://courses.joshwcomeau.com/css-for-js/07-css-grid/05-grid-construction),则 `fr` 单位允许我们指定行/列如何共享额外空间,类似于 `flex-grow` 属性在 Flexbox。当我们只有 *one* 使用 `fr` 单位,它会消耗所有的额外空间,无论它是否设定为 `2fr`, `1fr`,或 `10000fr`.
>
> 所以,最传统的是使用 `1fr`,像这样:
>
> ```css
> .wrapper {
>   grid-template-rows: 80px 1fr;
> }                       /* ↑↑↑ */
> ```

这是视频的代码:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-areas:
      'sidebar header'
      'sidebar main-content';
    grid-template-columns: 250px 1fr;
    grid-template-rows: 80px 1fr;
  }
  
  aside {
    grid-area: sidebar;
  }
  header {
    grid-area: header;
  }
  main {
    grid-area: main-content;
  }
</style>

<div class="wrapper">
  <aside>Aside</aside>
  <header>Header</header>
  <main>Main</main>
</div>
```
