# 管理 `z-index`

可维护的图层系统需要完成两件事：

1. 在每个边界内定义少量有意设计的图层；
2. 防止组件内部数字与页面上无关区域竞争。

大数字本身并不无效。真正的问题是，在不知道由哪个层叠上下文比较它们时随意使用数字。

## 语义允许时利用树顺序

装饰性兄弟元素通常可以通过 DOM 顺序，让前景内容后绘制：

![一张卡片位于四个装饰色块前方](../../images/03_rendering_logic_ii_08_01_a_card_sitting_in_front_of_4_decorative_blobs.png)

```html
<style>
  .card-wrapper {
    position: relative;
  }

  .decoration {
    position: absolute;
  }

  .card {
    position: relative;
    padding: 24px;
    background: white;
  }
</style>

<div class="card-wrapper">
  <span class="decoration" aria-hidden="true"></span>
  <article class="card">Card content</article>
</div>
```

两个兄弟元素都是定位元素，`z-index` 也都是 `auto`，因此靠后的 `.card` 会绘制在装饰上方。

不要仅为了绘制顺序而重排有意义或可交互的内容。DOM 顺序会影响阅读顺序、顺序焦点和源码顺序回退。装饰性的 `aria-hidden` 元素适合这样处理；表单或导航区域通常不适合。

## 隔离组件内部图层

假设中间的价格卡需要覆盖另外两张：

![三张价格卡，其中中间卡片被抬高](../../images/03_rendering_logic_ii_08_03_3_pricing_cards_side_by_side_with_the_center_card_elevated_above.png)

```html
<style>
  .site-header {
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .pricing {
    isolation: isolate;
    display: flex;
    align-items: center;
  }

  .plan {
    position: relative;
    z-index: 1;
  }

  .plan.featured {
    z-index: 2;
    transform: scale(1.05);
  }
</style>

<header class="site-header">Plans</header>
<section class="pricing">
  <article class="plan">Starter</article>
  <article class="plan featured">Pro</article>
  <article class="plan">Enterprise</article>
</section>
```

`isolation: isolate` 会建立层叠上下文，但不会移动元素，也不会给它指定外部层级。在 `.pricing` 内，层级 `1` 和 `2` 负责排列卡片；在外部，`.pricing` 是一个原子项目，因此单张卡片不可能插到无关的 header 图层之间。

![卡片与 header 在同一上下文竞争导致的阴影错误](../../images/03_rendering_logic_ii_08_04_3_pricing_cards_side_by_side_but_with_a_shadow_bug_highlighted_with_an_annotation.png)

这个边界必须是有意设计的。如果组件后代确实需要与页面兄弟区域竞争，就不要隔离该组件。

## 定义有名称的页面图层

在应用外壳中使用一组精简且有文档的层级：

```css
:root {
  --layer-base: 0;
  --layer-raised: 10;
  --layer-sticky: 20;
  --layer-overlay: 30;
  --layer-toast: 40;
}

.site-header {
  position: sticky;
  z-index: var(--layer-sticky);
}

.legacy-overlay {
  position: fixed;
  z-index: var(--layer-overlay);
}
```

名称比任意数字更能表达用途。如果系统需要局部中间层级，可以在数字之间留出间隔；不过自定义属性并不会让 `z-index` 变成全局值，它仍然只在元素所属的层叠上下文内解释。

一种实用架构如下：

```text
root context
├── ordinary page regions
├── sticky application chrome
├── legacy overlay root
└── notifications

component context
├── background decoration
├── ordinary content
└── local tooltip or badge
```

组件上下文可以使用 `-1`、`0`、`1` 和 `2`，不会与应用外壳冲突，因为组件已经被隔离。

## 顶层界面使用浏览器顶层

通过 `showModal()` 打开的模态 `<dialog>` 和处于打开状态的 popover 会进入浏览器管理的**顶层**。它与很大的 `z-index` 是不同机制。

```html
<button popovertarget="account-menu">Account</button>

<div id="account-menu" popover>
  <a href="/profile">Profile</a>
  <button type="button">Sign out</button>
</div>
```

打开的 popover 会参与顶层，不会被普通祖先层叠上下文或 `overflow` 裁剪困住。顶层条目的顺序由浏览器管理；普通 `z-index` 只能排列彼此可比较的顶层条目内部内容。

当交互模型适合时，应使用顶层原语。React Portal 只是改变 DOM 放置位置，并不会自行获得顶层行为。

## 一套实用规则

- 对简单、非交互装饰，优先使用正常布局与树顺序。
- 当组件后代使用层级时，通过 `isolation: isolate` 建立局部上下文。
- 只为确实需要竞争的少数页面级区域保留一组精简、有名称的层级。
- 对合适的全局界面，优先使用 `<dialog>`、popover 等原生顶层特性。
- 不要仅为“创建图层”而使用恒等 transform 或 opacity 技巧；它们还有额外的渲染与包含块副作用。
- 出现新的三位或四位数字时，先把它当作检查上下文树的信号。

完整的层叠上下文触发条件可参考 [MDN 层叠上下文说明](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context)，[顶层](https://developer.mozilla.org/en-US/docs/Glossary/Top_layer)另有独立文档。
