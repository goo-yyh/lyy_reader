# 槽数

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/07-slots

视频摘要

假设我们在建一个 `CaptionedImage` 组件。 我们从这里开始:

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

它会使用 `<figure>` 标记以包含一个附件标题,常用于图表或装饰图像(从教科书中思考“图1”!) 。

问题就在这里 我想说清楚 *multiple* 图像源!

例如,将每个图像至少包含两个版本是一个最佳做法:一个用于标准密度显示,另一个用于高密度显示,如苹果的"视网膜显示".

另外,使用现代图像格式,例如 `avif`。AVIF格式生成的图像比质量相当的JPEG小25-75%。

并非所有浏览器都支持AVIF(在写作时,Safari正在增加支持). 所以,我们需要继续使用jpegs 作为后退

那么,假设我想在4个不同的图像文件中选择:

- merkat.jpg.
- (原始内容存档于2018-09-21). meerkat.avif
- 缩写@ 2x.jpg
- 缩写@ 2x.avif

最好的办法是 `<picture>` 标签 :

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

**Oh dear.** 好多东西! 视画面的不同,会有所不同!

我们的关键问题 `CaptionedImage` 组成部分是: **so many valid possibilities** 用于图像。

图像可能是这样的:

```jsx
<img
  alt="A punk-rock cat illustration"
  src="https://sandpack-bundler.vercel.app/img/punk-cat.png"
/>
```

或者像这样:

```jsx
<picture>
  <source
    type="image/webp"
    srcSet={`
      https://sandpack-bundler.vercel.app/img/spaceship.webp 1x,
      https://sandpack-bundler.vercel.app/img/spaceship@2x.webp 2x,
      https://sandpack-bundler.vercel.app/img/spaceship@3x.webp 3x
  `}
  />
  <source
    type="image/png"
    srcSet={`
      https://sandpack-bundler.vercel.app/img/spaceship.png 1x,
      https://sandpack-bundler.vercel.app/img/spaceship@2x.png 2x,
      https://sandpack-bundler.vercel.app/img/spaceship@3x.png 3x
  `}
  />
  <img
    alt="A meerkat looking curiously at the camera"
    src="https://sandpack-bundler.vercel.app/img/meerkat.jpg"
  />
</picture>
```

或者像这样:

```jsx
<svg
  width="67"
  height="70"
  viewBox="0 0 67 70"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="M33.5 0C38.0348 0 38.1612 5.97002 42.474 7.37181C46.7869 8.7736 50.3971 4.01804 54.0658 6.68441C57.7346 9.35077 54.3288 14.2549 56.9943 17.9248C59.6598 21.5948 65.3748 19.8701 66.7762 24.1844C68.1775 28.4987 62.5406 30.4637 0Z"
    fill="#0AB852"
  />
  <path
    d="M21 34L30.36 43L47 27"
    stroke="white"
    stroke-width="8"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
```

如果我们想要我们的 `CaptionedImage` 要与 *all* 图像,我们需要支持很多变体!

我们 *could* 尝试添加一堆道具, 和一大堆逻辑 有条件地使不同的元素 取决于这些道具... 但有一个更好的解决方案: *slots* 模式。

是这样的:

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

// We'd use it like this:

<CaptionedImage
  image={
    <img
      alt="A punk-rock cat illustration"
      src="https://sandpack-bundler.vercel.app/img/punk-cat.png"
    />
  }
  caption="Illustration by Josh Comeau"
/>
```

那个 `image` 道具需要一个 *React element*从本质上讲,它创造了一个内部的“空间”。 `<figure>` 给消费者包括我们需要的加价

从某种意义上说,这不是一个新想法:我们从模块1开始就一直这样做了! 但是,直到现在,它一直 通过 `children` 螺旋桨。

```jsx
// Using `children` instead of `image`:
<CaptionedImage caption="Illustration by Josh Comeau">
  <img
    alt="A punk-rock cat illustration"
    src="https://sandpack-bundler.vercel.app/img/punk-cat.png"
  />
</CaptionedImage>
```

**The `children` prop isn't special.** 我们可以通过 React 元素到 *any* 道具,不仅仅是 `children`!

这个图案的美妙之处在于 它允许我们加入 *multiple* 单个组件中的插槽。 这就像能够指定 多个不同的孩子!

例如: 我们可以通过一个 React 参数 `caption` prop,如果我们想要包含自定义标记:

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
      Photo by <a href="">Manuel Capellari</a>, shot in August 2019 and
      published on <strong>Unsplash</strong>.
    </>
  }
/>
```

我们现在指定了两个不同的 React 元素,要填入两个独立的空格:

```jsx
function CaptionedImage({ image, caption }) {
  return (
    <figure>
      {image}         {/* <— Slot 1 */}
      <div
        className="divider"
      />
      <figcaption>
        {caption}     {/* <— Slot 2 */}
      </figcaption>
    </figure>
  );
}
```

这个模式提供了 **maximum control and power to the consumer:**

- 与
  
  授权道具
  
  我们可以为特定元素提供额外的道具
- 与
  
  多态性
  
  我们可以改变某个元素 HTML 标签
- 有了插槽,我们就可以提供任何我们想要的标记,没有限制.

**This isn't necessarily a good thing!** 谓取舍. 我们给消费者的力量越大, 我们的成分就越灵活, 但事情越有可能出错。 消费者可以引入bug,以从未设想的方式使用组件,并偏离一贯的风格.

但是,在这种情况下,有正义 *so many* 图像的有效选项,我看不出有其他可行的方法解决问题。

我们所了解的所有规律 在不同的情况下都是有用的。 我们正在建立一个工具箱 充满有用的工具!

> 视频跳过 。

> 这么多麻烦!
>
> 在上述例子中,我们使用了 `<picture>` 标记以杠杆化 4 个不同的图像文件。
>
> 你可能会在想:这似乎是很多工作! 我们每个图像都要创造4个不同的拷贝?
>
> 就我个人而言,我经历了这么多麻烦 *critical* 图片,诸如我的粘土吉祥物 [my blog’s homepage](https://joshwcomeau.com/)对于不重要的图像,我可能只使用一个2x网络图像,为每个人服务。
>
> 还有一些第三方服务 可以抽象出很多这些东西,比如 [Imgix](https://www.imgix.com/) 或 [Next.js Image component](https://nextjs.org/docs/api-reference/next/image)警告一下,如果交通量大的话,这些服务会变得很麻烦!

以下是以上视频的起始代码:

```html
import React from 'react';

function App() {
  return (
    <>
      <CaptionedImage
        alt="A meerkat looking curiously at the camera"
        src="https://sandpack-bundler.vercel.app/img/meerkat.jpg"
        caption="Photo by Manuel Capellari, shot in August 2019 and published on Unsplash."
      />
    </>
  );
}

function CaptionedImage({
  alt,
  src,
  caption,
}) {
  return (
    <figure>
      <img alt={alt} src={src} />
      <div className="divider" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default App;
```

...这是最后的代码, 和我们所有的调整:

```html
import React from 'react';

function App() {
  return (
    <>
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
            Photo by <a href="">Manuel Capellari</a>, shot in August 2019 and
            published on <strong>Unsplash</strong>.
          </>
        }
      />
    </>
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
