# Exercise: Decompose a Product Page

An e-commerce product page has been implemented as one large `ProductDetails` component. Extract at least one lower-level component without moving product-specific responsibilities into a generic primitive.

Good candidates include:

- a photo gallery that owns the selected-photo state;
- a star-rating display that owns its visual and accessible representation.

The exercise uses existing global CSS classes so the refactor can focus on component boundaries.

## Acceptance criteria

- Extract at least one coherent, potentially reusable component.
- Keep state with the smallest component that owns the interaction.
- Preserve native button and image semantics.
- Give the photo controls an accessible name and selected state.
- Give the star rating a programmatic text equivalent.

## One solution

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

`PhotoGallery` owns the only state used by the photo interaction. `ProductDetails` still owns product layout and data selection. `StarRating` turns a number into both a visual representation and an accessible name.

This is one valid decomposition, not a required file structure. Extracting a component is valuable when it creates a meaningful boundary, not merely because a block of JSX is long.
