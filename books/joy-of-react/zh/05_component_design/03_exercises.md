# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/01.01-spectrum-exercises

## 产品细节页面

假设我们在建设电子商务网站. 我们收到了一个模型,我们把它作为一个大的组成部分加以实施。

在我们抽象的谱面上,我们创造了一个非常高层次的组件,但是有两个低层次的组件隐藏在内部,乞求被提取到自己的组件中.

你的任务是找出一个与频谱有关的问题, 并提取至少一个低级组件。

**Acceptance Criteria:**

- 提取至少一个低级、可重复使用的组件
- 提取的组件可以在内部定义
  
  /生产
  
  ,位于主要构成部分以下。
- 如果你不确定从哪里开始 哪些组件应该提取, 我提供下面的建议:

> 回来 CSS 上课?
>
> 在下面的练习中,我们使用标准 CSS 类而不是 CSS 模块。 这样做有两个原因:
>
> 1. 要让组件重构速度更快/ 容易一些, 不需要触摸样式/ 在模块间移动
> 2. 我用的沙盒软件
>
>   沙子包装
>
>   ,但无法让用户创建自己的文件,因此无法创建新的文件 CSS 新提取组件模块
>
> 在现实世界中,我 **absolutely recommend** 使用工具 CSS Modules 或 styled-components但是,在这个过程中,我们偶尔会使用“平面” CSS 当我想要我们集中精力 React 没有绊倒的逻辑 CSS 抽象主义。

> 建议
>
> 不确定要提取哪些组件? 以下是一些建议:
>

>
> - 4个缩略图的“取影器”可以制作一个很好的独立部件。
> - 有某种逻辑来生成一组恒星, 对于产品评级... 也许一个
>
>   星际关系
>
>   组件?

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
> import { Star } from 'react-feather';
>
> import { range } from './utils';
> import VisuallyHidden from './VisuallyHidden';
>
> function ProductDetails({ product }) {
>   return (
>     <article className="product-details">
>       <div className="photos-wrapper">
>         <PhotoToggle photos={product.photos} />
>       </div>
>       <div className="product-info">
>         <h1>{product.title}</h1>
>         <StarRating rating={product.rating} />
>         <p className="product-description">
>           {product.description}
>         </p>
>       </div>
>     </article>
>   );
> }
>
> function PhotoToggle({ photos }) {
>   const [
>     selectedPhotoIndex,
>     setSelectedPhotoIndex,
>   ] = React.useState(0);
>
>   return (
>     <div>
>       <img
>         className="primary-photo"
>         alt=""
>         src={photos[selectedPhotoIndex]}
>       />
>       <div className="buttons">
>         {photos.map((photoSrc, index) => {
>           const isSelected =
>             selectedPhotoIndex === index;
>
>           return (
>             <button
>               key={index}
>               className="thumbnail-button"
>               onClick={() =>
>                 setSelectedPhotoIndex(index)
>               }
>             >
>               <VisuallyHidden>
>                 Toggle image #{index + 1}
>               </VisuallyHidden>
>               <img alt="" src={photoSrc} />
>               <span
>                 className="selected-ring"
>                 style={{
>                   opacity: isSelected ? 1 : 0,
>                 }}
>               />
>             </button>
>           );
>         })}
>       </div>
>     </div>
>   );
> }
>
> function StarRating({ rating }) {
>   return (
>     <div className="star-rating">
>       {range(5).map((num) => {
>         const className = rating > num
>           ? 'star filled'
>           : 'star hollow';
>
>         return <Star key={num} className={className} />;
>       })}
>     </div>
>   );
> }
>
> export default ProductDetails;
> ```
