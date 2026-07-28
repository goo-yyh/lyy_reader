# 背景图像

CSS 背景绘制在元素内容后面，不会增加文档内容、替代文本或自然尺寸。它适合装饰；图像本身承载含义时，应使用 `<img>`。

```css
.banner {
  min-block-size: 18rem;
  background-color: hsl(220deg 30% 20%);
  background-image: url("/images/texture.png");
}
```

如果没有 `min-block-size`、内边距或内容，背景不会让元素变高。

## 尺寸与位置

```css
.hero {
  background-image: url("/images/landscape.jpg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
```

- `cover` 会保持图像比例并填满背景定位区域，裁掉溢出部分；
- `contain` 会保持比例并显示完整图像，留下未覆盖空间；
- `12rem auto` 这样的明确值会设置宽度并推导高度；
- 发生裁切时，`background-position` 决定保留哪个区域。

`object-fit` 使用相近的适配思想，但语义和尺寸行为不同。背景永远不会用资源的自然尺寸参与布局。

## 重复

初始行为会在两个轴上重复图像。重复资源应让边缘能够无缝拼接：

```css
.pattern {
  background-image: url("/images/dot.svg");
  background-size: 4rem 4rem;
  background-repeat: repeat;
}
```

其他实用值包括：

```css
.horizontal {
  background-repeat: repeat-x;
}

.distributed {
  background-repeat: space;
}

.rescaled {
  background-repeat: round;
}

.single {
  background-repeat: no-repeat;
}
```

`space` 会保持图块大小，并在完整图块之间分配剩余空间。`round` 会调整图块尺寸，使区域恰好容纳整数个图块。如果图稿比例必须准确，应使用 `repeat` 并接受边缘出现不完整图块。

## 高密度背景资源

背景没有 `<img>` 的 `srcset`。同一图稿的不同像素密度应使用 `image-set()`：

```css
.logo-pattern {
  background-image: url("/images/logo-pattern.png");
  background-image: image-set(
    url("/images/logo-pattern.png") 1x,
    url("/images/logo-pattern@2x.png") 2x
  );
  background-size: 6rem 6rem;
}
```

第一条声明是基线。支持的浏览器可以根据分辨率选择 `image-set()` 候选。`background-size` 描述 CSS 像素下的图块大小；缺少它时，`2x` 位图可能显示得更大，而不是更清晰。

当 `image-set()` 能直接表达候选密度时，不要用分辨率媒体查询猜一个“最佳”文件。布局断点需要改变构图时，媒体查询仍然有用。

`image-set()` 定义在 [CSS Images](https://www.w3.org/TR/css-images-4/#image-set-notation) 中。

## 多重图层

使用逗号分隔图层。第一层绘制在最靠近用户的位置：

```css
.card {
  background-image:
    linear-gradient(hsl(220deg 40% 10% / 0.65), hsl(220deg 40% 10% / 0.65)),
    url("/images/city.jpg");
  background-position: center, center;
  background-size: cover, cover;
  background-repeat: no-repeat, no-repeat;
  background-color: hsl(220deg 40% 10%);
}
```

半透明渐变可以提高文字对比度，`background-color` 则在图像失败时提供回退。应针对图像可能出现的最亮与最暗区域测试对比度；仅有遮罩并不能证明一定合格。

简写可以用 `/` 组合单层的位置与尺寸：

```css
.card {
  background:
    linear-gradient(hsl(220deg 40% 10% / 0.65), hsl(220deg 40% 10% / 0.65)),
    url("/images/city.jpg") center / cover no-repeat,
    hsl(220deg 40% 10%);
}
```

如果简写难以阅读，就使用长属性。可维护性比少写几条声明更有价值。

## 渐变也是生成图像

渐变是合法的 `<image>` 值，不需要网络请求：

```css
.generated-pattern {
  background-color: hsl(220deg 30% 12%);
  background-image:
    radial-gradient(circle at 20% 20%, hsl(190deg 80% 55% / 0.4) 0 8rem, transparent 8.1rem),
    linear-gradient(135deg, transparent 45%, hsl(280deg 70% 55% / 0.25) 45% 55%, transparent 55%);
}
```

![生成式几何图案示例](../../images/07_typography_and_media_18_01_a_screenshot_of_8_geometric_patterns.png)

生成式背景与分辨率无关，但复杂的全屏渐变仍可能产生较高绘制成本。应在有代表性的低性能设备上分析滚动与动画。

## 响应式构图

可以使用媒体查询在布局断点切换装饰构图：

```css
.campaign {
  background-image: url("/images/campaign-portrait.jpg");
  background-position: center top;
  background-size: cover;
}

@media (min-width: 50rem) {
  .campaign {
    background-image: url("/images/campaign-wide.jpg");
    background-position: 65% center;
  }
}
```

如果两个文件传达的是信息而不是装饰，应改用 `<picture>`，让内容拥有语义和替代文本。

## 可访问性与失败行为

- 打印或强制颜色模式可能不显示背景；
- 背景图像不能单独为按钮命名，也不能单独传达状态；
- 叠加文字需要具有足够对比度的纯色回退；
- 空装饰元素不应制造令人困惑的阅读顺序或焦点顺序；
- 大型固定背景可能造成昂贵重绘和不适动态效果。

完整图层模型定义在 [CSS Backgrounds and Borders](https://www.w3.org/TR/css-backgrounds-3/) 中。

## 练习：稳健的主视觉

```html
<header class="media-hero">
  <div>
    <p class="eyebrow">Design systems</p>
    <h1>Media that supports the message</h1>
    <a href="/guide">Read the guide</a>
  </div>
</header>
```

```css
.media-hero {
  display: grid;
  min-block-size: min(42rem, 80svh);
  place-items: center;
  padding: 2rem;
  color: white;
  background:
    linear-gradient(
      120deg,
      hsl(230deg 45% 10% / 0.92),
      hsl(230deg 45% 10% / 0.45)
    ),
    url("../../images/07_typography_and_media_01_cover.png") center / cover
      no-repeat,
    hsl(230deg 45% 10%);
}

.media-hero > div {
  inline-size: min(100%, 60rem);
}

.media-hero h1 {
  max-inline-size: 14ch;
  font-size: clamp(2.5rem, 7vw, 6rem);
  line-height: 0.95;
  text-wrap: balance;
}

.media-hero a {
  display: inline-block;
  padding: 0.8rem 1rem;
  color: hsl(230deg 45% 10%);
  background: white;
}
```

纯色和渐变会在位图延迟或缺失时保持对比度。标题与链接仍是真实内容，背景则保持为可替换装饰。
