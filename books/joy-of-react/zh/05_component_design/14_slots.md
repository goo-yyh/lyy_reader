# 插槽

假设要构建一个带说明文字的 `CaptionedImage` 组件：

```jsx
function CaptionedImage({ alt, src, caption }) {
  return (
    <figure>
      <img alt={alt} src={src} />
      <div className="divider" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
```

这个 API 可以处理单个 `<img>`，但真实项目中的图片标记可能有很多形式。

响应式图片可能同时提供多种格式和像素密度。当前浏览器已经广泛支持 AVIF，不过 JPEG 后备资源仍能兼顾旧客户端和其他图片处理环境：

```jsx
<picture>
  <source
    type="image/avif"
    srcSet={`
      https://sandpack-bundler.vercel.app/img/meerkat.avif 1x,
      https://sandpack-bundler.vercel.app/img/meerkat@2x.avif 2x
    `}
  />
  <source
    type="image/jpeg"
    srcSet={`
      https://sandpack-bundler.vercel.app/img/meerkat.jpg 1x,
      https://sandpack-bundler.vercel.app/img/meerkat@2x.jpg 2x
    `}
  />
  <img
    alt="A meerkat looking curiously at the camera"
    src="https://sandpack-bundler.vercel.app/img/meerkat.jpg"
  />
</picture>
```

另一个调用方可能只需要简单的 PNG：

```jsx
<img
  alt="A punk-rock cat illustration"
  src="https://sandpack-bundler.vercel.app/img/punk-cat.png"
/>
```

视觉内容也可能是内联 SVG，而不是位图：

```jsx
<svg
  aria-label="Completed"
  role="img"
  width="67"
  height="70"
  viewBox="0 0 67 70"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <circle cx="33.5" cy="35" r="32" fill="#0AB852" />
  <path
    d="M21 34L30.36 43L47 27"
    stroke="white"
    strokeWidth="8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>
```

如果用 `format`、`density`、`isSvg` 等标志描述每一种合法结构，prop API 会迅速变得庞大而脆弱。当组件应当负责外围布局，而调用方需要掌控其中一块完整标记时，插槽更合适。

## 把元素作为命名插槽传入

React prop 可以保存任意 JavaScript 值，React 元素也不例外。`CaptionedImage` 不必接收 `alt` 和 `src`，可以直接接收完整的图片元素：

```jsx
function CaptionedImage({ image, caption }) {
  return (
    <figure>
      {image}
      <div className="divider" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

<CaptionedImage
  image={
    <img
      alt="A punk-rock cat illustration"
      src="https://sandpack-bundler.vercel.app/img/punk-cat.png"
    />
  }
  caption="Illustration by the design team"
/>
```

`image` prop 在 `<figure>` 中创建了一个命名插槽。组件负责 figure、分隔线和说明文字的位置，调用方则负责图片区域的具体标记。

熟悉的 `children` prop 也是同一种思路，只是采用了约定俗成的名字：

```jsx
<CaptionedImage caption="Illustration by the design team">
  <img
    alt="A punk-rock cat illustration"
    src="https://sandpack-bundler.vercel.app/img/punk-cat.png"
  />
</CaptionedImage>
```

`children` 不只可以保存文本，也不是唯一能接收 JSX 的 prop。一个组件拥有多个可独立配置的区域时，命名插槽尤其有用。

例如，`caption` 也可以接收 JSX：

```jsx
<CaptionedImage
  image={
    <img
      alt="A meerkat looking curiously at the camera"
      src="https://sandpack-bundler.vercel.app/img/meerkat.jpg"
    />
  }
  caption={
    <>
      Photo by <a href="/photographers/manuel">Manuel Capellari</a>,
      published on <strong>Unsplash</strong>.
    </>
  }
/>
```

此时组件暴露了两个插槽：

```jsx
function CaptionedImage({ image, caption }) {
  return (
    <figure>
      {image}         {/* Slot 1 */}
      <div className="divider" />
      <figcaption>
        {caption}     {/* Slot 2 */}
      </figcaption>
    </figure>
  );
}
```

## 选择恰当的控制程度

不同组件模式开放的控制范围不同：

- 委托 prop 允许调用方给组件拥有的元素添加或覆盖 prop。
- 多态组件允许调用方选择最终渲染的元素或组件。
- 插槽允许调用方提供一整块标记。

开放的控制越多，组件越灵活，但一致性和验证也越困难。如果合法变体是已知、有限的，应优先设计收敛的 prop API。只有当标记确实是开放式的，或调用方需要组合复杂内容时，才使用插槽。

对于响应式图片，框架组件有时能用更小的 API 生成正确标记，例如当前的 [Next.js Image 文档](https://nextjs.org/docs/app/api-reference/components/image)。无论最终标记由谁生成，可访问性要求都不会改变：每张有意义的图片都必须提供有用的替代文本。

## 完整示例

```jsx
import React from 'react';

function App() {
  return (
    <CaptionedImage
      image={
        <picture>
          <source
            type="image/avif"
            srcSet={`
              https://sandpack-bundler.vercel.app/img/meerkat.avif 1x,
              https://sandpack-bundler.vercel.app/img/meerkat@2x.avif 2x
            `}
          />
          <source
            type="image/jpeg"
            srcSet={`
              https://sandpack-bundler.vercel.app/img/meerkat.jpg 1x,
              https://sandpack-bundler.vercel.app/img/meerkat@2x.jpg 2x
            `}
          />
          <img
            alt="A meerkat looking curiously at the camera"
            src="https://sandpack-bundler.vercel.app/img/meerkat.jpg"
          />
        </picture>
      }
      caption={
        <>
          Photo by <a href="/photographers/manuel">Manuel Capellari</a>,
          published on <strong>Unsplash</strong>.
        </>
      }
    />
  );
}

function CaptionedImage({ image, caption }) {
  return (
    <figure>
      {image}
      <div className="divider" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default App;
```
