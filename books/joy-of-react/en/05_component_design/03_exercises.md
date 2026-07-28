# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/01.01-spectrum-exercises

## Product Details page

Let's suppose we're building an e-commerce site. We received a mockup, and we implemented it as one big component.

In terms of our spectrum of abstraction, we've created a very high-level component, but there are two lower-level components hiding within, begging to be extracted into their own components.

Your mission is to identify a spectrum-related problem, and to extract at least 1 lower-level component.

**Acceptance Criteria:**

- Extract at least 1 lower-level, potentially-reusable component
- The extracted component(s) can be defined inside
  
  /ProductDetails.js
  
  , below the main component.
- If you're not sure where to start / which components should be extracted, I provide my suggestions below the sandbox:

> Back to CSS classes?
>
> In the exercise below, we're using standard CSS classes rather than CSS modules. This is done for two reasons:
>
> 1. To make it a bit quicker/easier to refactor the components, without having to touch the styles / move them between modules
> 2. The sandbox software I use,
>
>   Sandpack
>
>   , doesn't make it possible for users to create their own files, and so you wouldn't be able to create new CSS modules for newly-extracted components
>
> In a real-world context, I **absolutely recommend** using a tool like CSS Modules or styled-components. But, in this course, we'll occasionally use “plain” CSS when I want us to focus on React logic stuff without tripping over CSS abstractions.

> Suggestions
>
> Not sure which components to extract? Here are some suggestions:
>

>
> - The “photo picker”, with the 4 thumbnails, could make a good standalone widget.
> - There's some logic to generate a set of stars, for the product rating... Maybe a
>
>   StarRating
>
>   component?

**Solution:**

> Video skipped.

> Solution code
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
