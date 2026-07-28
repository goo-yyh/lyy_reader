# 练习：拆分商品详情页

一个电商商品页目前全部写在大型 `ProductDetails` 组件中。请提取至少一个低层组件，同时避免把商品专用职责塞进通用基础组件。

适合提取的候选包括：

- 自己管理选中图片状态的图片画廊；
- 同时负责视觉与无障碍表达的星级组件。

练习沿用现有全局 CSS 类，让重构重点保持在组件边界。

## 验收条件

- 至少提取一个职责完整、可能复用的组件。
- 状态放在拥有这项交互的最小组件中。
- 保留原生按钮和图片语义。
- 图片控制项具有可访问名称与选中状态。
- 星级评分具有程序可读的文字等价信息。

## 一种解法

```jsx
import React from 'react';
import { Star } from 'react-feather';

import { range } from './utils';
import VisuallyHidden from './VisuallyHidden';

function ProductDetails({ product }) {
  return (
    <article className="product-details">
      <div className="photos-wrapper">
        <PhotoGallery
          photos={product.photos}
          productName={product.title}
        />
      </div>
      <div className="product-info">
        <h1>{product.title}</h1>
        <StarRating rating={product.rating} />
        <p className="product-description">
          {product.description}
        </p>
      </div>
    </article>
  );
}

function PhotoGallery({ photos, productName }) {
  const [
    selectedPhotoIndex,
    setSelectedPhotoIndex,
  ] = React.useState(0);

  return (
    <div>
      <img
        className="primary-photo"
        alt={`${productName}, view ${selectedPhotoIndex + 1}`}
        src={photos[selectedPhotoIndex]}
      />
      <div className="buttons">
        {photos.map((photoSrc, index) => {
          const isSelected =
            selectedPhotoIndex === index;

          return (
            <button
              key={photoSrc}
              type="button"
              className="thumbnail-button"
              aria-pressed={isSelected}
              onClick={() =>
                setSelectedPhotoIndex(index)
              }
            >
              <VisuallyHidden>
                Show {productName}, view {index + 1}
              </VisuallyHidden>
              <img alt="" src={photoSrc} />
              <span
                aria-hidden="true"
                className="selected-ring"
                style={{
                  opacity: isSelected ? 1 : 0,
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StarRating({ rating }) {
  const filledStars = Math.round(rating);

  return (
    <div
      className="star-rating"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {range(5).map((num) => {
        const className = num < filledStars
          ? 'star filled'
          : 'star hollow';

        return (
          <Star
            key={num}
            aria-hidden="true"
            className={className}
          />
        );
      })}
    </div>
  );
}

export default ProductDetails;
```

`PhotoGallery` 管理图片交互唯一需要的状态；`ProductDetails` 仍负责商品布局与数据选择；`StarRating` 则把数值同时转换成视觉表示和可访问名称。

这只是一种合理拆法，不是强制文件结构。只有当提取能形成有意义的边界时才有价值，不能仅因为一段 JSX 较长就机械拆分。
