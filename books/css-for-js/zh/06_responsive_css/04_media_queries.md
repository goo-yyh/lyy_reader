# 媒体查询

媒体查询会在输出环境满足条件时追加 CSS。它不会替换基础规则、创建另一套层叠，也不会提高选择器的优先级。

```css
.signup-button {
  color: deeppink;
  font-size: 1rem;
}

@media (width <= 25rem) {
  .signup-button {
    font-size: 2rem;
  }
}
```

当宽度不超过 `25rem` 时，按钮会同时获得两条规则中的声明。如果声明冲突，仍由正常层叠过程决定胜负：来源、重要性、层叠层、选择器优先级、作用域接近度和源码顺序都会照常参与。

```html
<style>
  @media (width <= 25rem) {
    .signup-button {
      font-size: 2rem;
    }
  }

  .signup-button {
    font-size: 1rem;
  }
</style>

<button class="signup-button">Sign up</button>
```

这里两个选择器的优先级相同，因此后面的声明在所有宽度下都会胜出。

## 范围语法与逻辑

现代范围语法可以直接表达包含或排除边界的区间，不必人为制造一个像素的空档：

```css
@media (width >= 40rem) {
  /* 40rem and wider */
}

@media (30rem <= width < 60rem) {
  /* At least 30rem, but less than 60rem */
}
```

传统的前缀写法仍然有效：

```css
@media (min-width: 40rem) {
  /* Equivalent to width >= 40rem */
}
```

所有条件都要满足时使用 `and`；任一条件满足即可时使用逗号或 `or`；需要取反时使用 `not`。视口尺寸可能是小数，因此互补规则应共享同一边界，例如 `<` 与 `>=`，而不是使用 `600px` 与 `601px`。

## 移动优先的渐进布局

移动优先样式表把窄屏、线性的布局写在基础规则里，空间足够时再逐步增加复杂度：

```css
.page {
  display: grid;
  gap: 1rem;
}

@media (width >= 45rem) {
  .page {
    grid-template-columns: 16rem minmax(0, 1fr);
  }
}
```

这通常是很稳妥的默认方式，因为不带条件的样式简单而有韧性。如果是在简化一个既有宽屏设计，桌面优先的组件也完全合理。保持一致有助于理解，但清晰度更重要：若某种布局确实只存在于中间宽度，使用有上下界的查询并没有问题。

```css
@media (35rem <= width < 64rem) {
  .toolbar {
    grid-template-columns: 1fr auto;
  }
}
```

不要按照“平板”等设备名称挑选断点。持续缩放页面，直到内容开始拥挤、难读或浪费空间，再把断点放在这个转折处。

## 相对单位断点

对于宽度断点，`em` 是很实用的默认选择：

```css
@media (width >= 50em) {
  /* Wide layout */
}
```

在媒体查询条件中，`em` 和 `rem` 都根据浏览器的初始字号解析。它们不会受 `html { font-size: ... }` 声明影响，却可以响应用户设置的默认字号。因此，当放大的文字需要更多横向空间时，布局能更早切换到宽松形态。

![像素断点在文字放大后仍保留拥挤的多栏布局](../../images/06_responsive_css_04_01_the_desktop_layout_is_used_with_huge_text_and_not_much_space_for_it.png)

![相对单位断点把放大文字切换到宽松的窄屏布局](../../images/06_responsive_css_04_02_the_mobile_layout_is_used_with_huge_text_and_plenty_of_space_for_it.png)

如果条件确实描述一个固定像素特征，使用像素也没有问题。单位应表达断点产生的原因，而不是遵循一条绝对规则。

## 按组件组织

无论项目采用普通 CSS、CSS Modules、预处理器还是 CSS-in-JS，都应让组件的响应式规则靠近其基础规则：

```jsx
const SignupButton = styled.button`
  color: deeppink;
  font-size: 1rem;

  @media (width >= 40em) {
    font-size: 1.25rem;
  }
`;
```

关键在于局部性：读者应当能在同一处看到组件的默认状态和条件变化。

完整语法与可用媒体特性见 [MDN 媒体查询指南](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using)。
