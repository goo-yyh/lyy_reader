# 容器查询

媒体查询响应输出环境；容器查询响应真正为组件分配空间的祖先。当同一张卡片可能出现在侧边栏、网格、模态框或全宽页面中时，这一区别至关重要。

下面几张个人资料卡都采用紧凑布局：

![Anthony Harris 的紧凑个人资料卡](../../images/06_responsive_css_18_01_005.png)

![Dr. Kai Bechstein 的紧凑个人资料卡](../../images/06_responsive_css_18_02_012.png)

![Faajal Singh 的紧凑个人资料卡](../../images/06_responsive_css_18_03_013.png)

分配到更多宽度后，组件可以改用横向构图：

![宽版个人资料卡构图](../../images/06_responsive_css_18_04_007.png)

仅凭视口无法预测卡片宽度。弹性网格甚至可能在同一行中产生宽窄不同的卡片：

![弹性网格中的一张个人资料卡](../../images/06_responsive_css_18_05_003.png)

![弹性网格中的另一张个人资料卡](../../images/06_responsive_css_18_06_007.png)

![弹性网格中的第三张个人资料卡](../../images/06_responsive_css_18_07_008.png)

![五张卡片分别根据自己获配的宽度选择布局](../../images/06_responsive_css_18_08_grid_of_5_cards_the_first_row_has_3_cards_and_each_card_uses_the_narrow_layout_the_second_row_only_has_2_cards_and_so_each_card_in_that_row_uses_the_wide_layout.png)

## 建立尺寸容器

尺寸查询需要一个符合条件的祖先。通常选择 `inline-size`：

```html
<li class="profile-card-shell">
  <article class="profile-card">
    <img src="/avatars/anthony.jpg" alt="">
    <div>
      <h2>Anthony Harris</h2>
      <p>Staff UI/UX Designer</p>
      <button>Follow</button>
    </div>
  </article>
</li>
```

```css
.profile-card-shell {
  container: profile / inline-size;
}

.profile-card {
  display: grid;
  gap: 1rem;
  padding: 1rem;
}

@container profile (inline-size >= 24rem) {
  .profile-card {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    padding: 1.5rem;
  }
}
```

被测量的是外壳，被设置样式的是后代卡片。尺寸容器查询作用于后代，不能直接设置查询容器本身。不写名称时，查询会选择最近、且支持所需查询类型的祖先。

`container-type: inline-size` 在逻辑行内轴上应用 containment；普通横排书写模式中，这一轴就是宽度。块轴仍可随内容增长。只有当两个维度都由外部独立确定时，才使用 `container-type: size`；对自动高度盒子应用完整尺寸 containment，可能让内容贡献消失并导致盒子坍缩。

## 为什么必须 containment

如果没有 containment，后代可以改变被查询的尺寸，导致条件翻转、样式撤销、尺寸恢复，然后无限重复。尺寸 containment 让被查询维度独立于后代布局，从而切断反馈循环。

完整尺寸 containment 能更直观地显示这一点：

![用美西螈图片演示尺寸 containment 如何改变父元素尺寸](../../images/06_responsive_css_18_09_an_axolotl_in_an_aquarium.png)

```css
.demo {
  contain: size;
}
```

如果 `.demo` 没有显式尺寸，也没有从外部获配尺寸，其内容将不再为两个维度贡献大小，盒子就可能坍缩。`container-type: inline-size` 对常规文档流的影响更小，因为它只约束行内维度。

## 查询单位与相对单位

容器查询单位表示所选容器尺寸的百分比：

```css
@container profile (inline-size >= 24rem) {
  .profile-card h2 {
    font-size: clamp(1.25rem, 1rem + 2cqi, 1.75rem);
  }
}
```

- `cqw` / `cqh`：容器宽度 / 高度；
- `cqi` / `cqb`：逻辑行内 / 块尺寸；
- `cqmin` / `cqmax`：容器较小 / 较大的维度。

如果某个轴上没有符合条件的尺寸容器，这些单位会回退到对应的小视口单位。最好在明确的容器上下文中使用，以免这个回退产生意外。

与媒体查询中的相对单位不同，尺寸容器查询中的 `em` 根据查询容器的计算字号解析：

```css
@container profile (inline-size >= 30em) {
  .profile-card {
    /* 30em is relative to the profile container. */
  }
}
```

## 当前查询类型

尺寸查询是可复用布局的核心工具。支持它们的浏览器还可以通过样式查询测试自定义属性状态；更新的滚动状态查询则能测试 sticky 元素是否已经吸附等条件。这些新形式的支持范围不同，应当作为渐进增强，并检查当前兼容性数据。

当前语法与 containment 行为详见 [MDN 容器查询指南](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries) 和 [CSS Containment Level 3](https://www.w3.org/TR/css-contain-3/)。
