# 视口单位

视口单位是相对于初始包含块计算的长度：

- `1vw` 和 `1vh` 分别是大视口宽度与高度的 1%。
- `1vi` 和 `1vb` 分别沿文档的行内轴与块轴计算。
- `1vmin` 是较短视口维度的 1%。
- `1vmax` 是较长视口维度的 1%。

这些值属于 `<length>`，因此任何接受兼容长度的属性都能使用它们，并不局限于宽高：

```css
.poster {
  padding: clamp(1rem, 4vmin, 3rem);
  letter-spacing: min(0.08em, 0.3vw);
}
```

“相对视口”不等于天然响应式。`font-size: 5vw` 可能变得过小或过大，也可能妨碍文字缩放。应添加相对单位边界，或改用更适合的关系。

## 移动端视口高度

移动浏览器控件会展开和收起，因此页面打开期间的可见高度会变化：

![浏览器控件展开时，可见视口较小](../../images/06_responsive_css_11_01_a_screenshot_of_an_iphone_browser_with_the_full_browser_ui_an_annotation_labels_the_height_of_the_viewport_as_635px.png)

![同一浏览器控件收起后，可见视口变大](../../images/06_responsive_css_11_02_a_screenshot_of_an_iphone_browser_with_minimal_browser_ui_an_annotation_labels_the_height_of_the_viewport_as_750px.png)

CSS 提供了三组视口尺寸：

| 类别 | 示例 | 含义 |
| --- | --- | --- |
| 小视口 | `svh` | 可收起的浏览器界面完全展开时的视口 |
| 大视口 | `lvh` | 这部分界面收起后的视口 |
| 动态视口 | `dvh` | 当前视口，会随浏览器界面变化而更新 |

为保持 Web 兼容性，传统 `vh` 映射到大视口（`lvh`）。因此浏览器控件展开时，`100vh` 可能延伸到控件后方。应根据设计需要选择行为：

```css
.welcome {
  /* Always fit when browser controls are expanded. */
  min-block-size: 100svh;
}

.app-shell {
  /* Track the currently visible viewport. */
  min-block-size: 100dvh;
}
```

动态单位可能在滚动过程中改变尺寸，因此不要把大量阅读内容锁定到精确的 `100dvh` 高度。如果内容必须能够继续增长，应优先使用 `min-block-size`，而不是 `block-size`。

## 宽度与滚动条

在使用经典滚动条的平台上，`100vw` 可能比文档内容区更宽，因为滚动条本身占据布局空间，结果就会产生横向溢出。

![让经典滚动条始终可见以便测试的系统设置](../../images/06_responsive_css_11_03_a_screenshot_of_the_macos_settings_showing_a_show_scroll_bars_setting.png)

普通的全宽块应直接使用包含块：

```css
.full-width {
  inline-size: 100%;
}
```

如果需要避免滚动条出现时发生布局跳动，可以预留稳定的沟槽：

```css
html {
  scrollbar-gutter: stable;
}
```

不要通过全局隐藏横向溢出来掩盖 `100vw` 错误；这样可能裁掉焦点环、sticky 内容和真正需要滚动的区域。应找到真正超出包含块的元素。

## 实际选择

当形状需要跟随较短的视口轴时，`vmin` 很实用；`vmax` 则可以生成始终大于任何可能圆角的胶囊半径：

```css
.avatar {
  inline-size: clamp(4rem, 20vmin, 10rem);
  aspect-ratio: 1;
  border-radius: 50%;
}

.pill {
  border-radius: 100vmax;
}
```

完整集合还包括 `svw`、`lvw`、`dvw`，逻辑方向的 `svi`/`svb` 变体，以及对应的 `min`/`max` 形式。精确映射见 [MDN 长度参考](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length)。
