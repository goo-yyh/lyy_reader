# 响应式图像

响应式图像会在下载图像字节之前，为浏览器提供选择合适文件所需的信息。选择可以综合渲染槽位宽度、设备像素比、支持的格式和艺术指导。

响应式标记不能代替图像优化。每个候选文件仍需要正确尺寸、压缩、颜色配置和视觉质量。

## 像素密度描述符

图像始终以一个 CSS 尺寸渲染时，可以提供不同密度版本：

```html
<img
  src="/images/avatar-320.jpg"
  srcset="/images/avatar-320.jpg 1x, /images/avatar-640.jpg 2x"
  alt="Nora smiling"
  width="320"
  height="320"
/>
```

`1x` 与 `2x` 描述资源像素密度，不是媒体查询断点。浏览器可以根据显示密度、缩放和自身加载策略选择候选。

所有密度候选都必须描绘同一内容，并拥有相同宽高比。描述符也必须符合真实文件：`640 × 640` 文件标成 `2x`，适用于 `320 × 320` 槽位。

## 宽度描述符与 `sizes`

渲染宽度会随布局变化时，应描述每个文件的固有宽度：

```html
<img
  src="/images/forest-800.jpg"
  srcset="
    /images/forest-480.jpg 480w,
    /images/forest-800.jpg 800w,
    /images/forest-1200.jpg 1200w,
    /images/forest-1600.jpg 1600w
  "
  sizes="
    (min-width: 64rem) 50vw,
    (min-width: 40rem) 75vw,
    100vw
  "
  alt="Morning light entering a pine forest"
  width="1600"
  height="1067"
/>
```

`480w` 表示文件宽 480 个资源像素。`sizes` 预测的是**以 CSS 像素计的渲染槽位宽度**：

- `64rem` 及以上，图像约占视口一半；
- 从 `40rem` 开始，约占视口四分之三；
- 其他情况占满视口宽度。

浏览器会把槽位估算与显示密度结合，再选择候选，并不是简单采用第一个匹配 URL。

`sizes` 必须与 CSS 一致。如果 CSS 把图像限制在 `40rem`，而 `sizes` 在宽桌面上仍写 `100vw`，浏览器可能下载没有必要的大文件：

```css
.article-image {
  display: block;
  inline-size: min(100%, 40rem);
  block-size: auto;
}
```

开发者工具可以通过 `currentSrc` 显示已选文件：

```js
const image = document.querySelector(".article-image");
console.log(image.currentSrc);
```

![检查响应式图像选中的候选文件](../../images/07_typography_and_media_17_01_responsive_image_devtools.png)

## `<picture>` 元素

当选择涉及**格式**或**不同构图**，而不只是不同分辨率时，应使用 `<picture>`。

### 格式候选

```html
<picture>
  <source
    type="image/avif"
    srcset="/images/harbor-800.avif 800w, /images/harbor-1600.avif 1600w"
    sizes="(min-width: 60rem) 50vw, 100vw"
  />
  <source
    type="image/webp"
    srcset="/images/harbor-800.webp 800w, /images/harbor-1600.webp 1600w"
    sizes="(min-width: 60rem) 50vw, 100vw"
  />
  <img
    src="/images/harbor-800.jpg"
    srcset="/images/harbor-800.jpg 800w, /images/harbor-1600.jpg 1600w"
    sizes="(min-width: 60rem) 50vw, 100vw"
    alt="Fishing boats returning to a harbor"
    width="1600"
    height="1067"
    loading="lazy"
    decoding="async"
  />
</picture>
```

浏览器会按顺序检查 `<source>`，采用第一个 `type` 受支持且 `media` 匹配的元素，再在它的 `srcset` 中选择候选。嵌套的 `<img>` 必不可少：替代文本、加载行为、固有尺寸和最终渲染盒都属于它。

应始终保留普遍可用的 `<img src>` 回退。只有在同等视觉质量下真实编码文件更小时，新格式才有价值；应比较实际文件，不能想当然。

### 艺术指导

宽桌面裁切可能让主体在手机上过小，此时可以提供不同构图：

```html
<picture>
  <source
    media="(max-width: 40rem)"
    srcset="/images/team-portrait-640.jpg 640w, /images/team-portrait-960.jpg 960w"
    sizes="100vw"
  />
  <img
    src="/images/team-wide-1200.jpg"
    srcset="/images/team-wide-1200.jpg 1200w, /images/team-wide-1800.jpg 1800w"
    sizes="(min-width: 70rem) 70rem, 100vw"
    alt="The product team gathered around a worktable"
    width="1800"
    height="900"
  />
</picture>
```

每种裁切都必须保留同一条 `alt` 表达的含义。如果构图传达不同信息，它们就不是可互换的响应式候选。

## 为 `<picture>` 添加样式

`<source>` 只提供选择元数据，没有渲染盒。应给 `<picture>` 包装或最终 `<img>` 添加样式：

```css
.responsive-figure picture,
.responsive-figure img {
  display: block;
}

.responsive-figure img {
  inline-size: 100%;
  block-size: auto;
  border-radius: 0.75rem;
}
```

不要把 `alt`、`loading` 或尺寸写在 `<picture>` 上；它们属于 `<img>`。

在 JSX 中使用 `srcSet` 和 `fetchPriority`；`sizes`、`loading`、`width` 与 `height` 保持原名。

## 性能规则

- 包含 `width` 与 `height`，让浏览器预留空间；
- 同内容候选保持相同宽高比；
- 只懒加载首屏之外的图像；
- 最多给可能的关键图像使用 `fetchpriority="high"`，不要给整个画廊使用；
- 只生成有用断点，十个几乎相同的宽度会增加构建和缓存复杂度；
- 不要在同一个 `srcset` 中混用 `w` 与 `x` 描述符；
- 在代表性视口与设备像素比下测试 `currentSrc`。

完整选择算法定义在 [HTML Standard](https://html.spec.whatwg.org/multipage/images.html) 中。

## 练习：响应式文章图片

假设构建流程生成三个同构图 JPEG 文件，宽度分别为 `640`、`1024` 和 `1600` 像素。文章在小屏上占满宽度，最大限制为 `48rem`。

```html
<figure class="article-figure">
  <img
    src="/images/workbench-1024.jpg"
    srcset="
      /images/workbench-640.jpg 640w,
      /images/workbench-1024.jpg 1024w,
      /images/workbench-1600.jpg 1600w
    "
    sizes="(min-width: 48rem) 48rem, 100vw"
    alt="Hand tools arranged on a wooden workbench"
    width="1600"
    height="1067"
    loading="lazy"
    decoding="async"
  />
  <figcaption>Choosing by slot width avoids sending the largest file to every screen.</figcaption>
</figure>
```

```css
.article-figure {
  inline-size: min(100%, 48rem);
  margin-inline: auto;
}

.article-figure img {
  display: block;
  inline-size: 100%;
  block-size: auto;
}
```

在每个测试宽度下，应比较 CSS 渲染尺寸、`sizes` 估算、选中的 `currentSrc` 和传输字节。只有这四项相互一致，响应式图像才算正确。
