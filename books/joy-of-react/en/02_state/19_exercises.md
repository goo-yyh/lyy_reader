# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/06.02-state-exercises

## Gradient generator

Let's keep working on our gradient generator tool! Instead of limiting the user to 2 colors, we'll let them add up to 5 colors.

**Acceptance Criteria:**

- The color inputs should work; picking a new color should update the gradient accordingly.
- Clicking “Add color” should add a new color, at the end of the array.
- Clicking "Remove color" should remove the last color in the array.
- When adding new colors, they should default to
  
  #FF0000
  
  (bright red).
- There should always be between 2 and 5 colors. No more, no less.

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> import React from 'react';
> function App() {
>   const [colors, setColors] = React.useState([
>     '#FFD500',
>     '#FF0040',
>   ]);
>
>   const colorStops = colors.join(', ');
>   const backgroundImage =
>     `linear-gradient(${colorStops})`;
>
>   function addColor() {
>     if (colors.length >= 5) {
>       window.alert('There is a maximum of 5 colors')
>       return;
>     }
>
>     const nextColors = [...colors];
>     nextColors.push('#FF0000');
>     setColors(nextColors);
>   }
>
>   function removeColor() {
>     if (colors.length <= 2) {
>       window.alert('There is a minimum of 2 colors')
>       return;
>     }
>
>     const nextColors = [...colors];
>     nextColors.pop();
>     setColors(nextColors);
>   }
>
>   return (
>     <div className="wrapper">
>       <div className="actions">
>         <button onClick={removeColor}>
>           Remove color
>         </button>
>         <button onClick={addColor}>
>           Add color
>         </button>
>       </div>
>
>       <div
>         className="gradient-preview"
>         style={{
>           backgroundImage,
>         }}
>       />
>
>       <div className="colors">
>         {colors.map((color, index) => {
>           const colorId = `color-${index}`;
>           return (
>             <div
>               key={colorId}
>               className="color-wrapper"
>             >
>               <label htmlFor={colorId}>
>                 Color {index + 1}:
>               </label>
>               <div className="input-wrapper">
>                 <input
>                   id={colorId}
>                   type="color"
>                   value={color}
>                   onChange={(event) => {
>                     const nextColors = [...colors];
>                     nextColors[index] = event.target.value;
>
>                     setColors(nextColors);
>                   }}
>                 />
>               </div>
>             </div>
>           );
>         })}
>       </div>
>     </div>
>   );
> }
>
> export default App;
> ```

> Avoiding `window.alert`
>
> In the solution above, I provide the user with feedback about why certain actions are disallowed using `window.alert`.
>
> This is a quick and dirty way to give the user some feedback, but it’s not recommended for real applications. Instead, we should come up with some sort of error UI (a tooltip, a banner, etc), and we should conditionally show/hide this UI using an extra bit of React state.
>
> It’s beyond the scope of this lesson, but we’ll see several examples of how to do this later in the course, in both the [word game project](https://courses.joshwcomeau.com/joy-of-react/project-wordle) and [Toast component project](https://courses.joshwcomeau.com/joy-of-react/project-toast).

## Stretch Goal

When the user removes and then re-adds a color, it should be restored to the previously-set value, rather than being reset to `#FF0000`.

Here's an example. Notice how the blue and green colors are "remembered", instead of being re-added as bright red:

If your solution already works this way, you're done! But I suspect most students will need to make some pretty substantial tweaks to implement this new requirement.

You can continue working **in the sandbox above.** Also, we cover some *very interesting* ground in the “stretch” solution video below, so be sure to check it out!

**Stretch goal solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> import React from 'react';
>
> function App() {
>   const [colors, setColors] = React.useState([
>     '#FFD500',
>     '#FF0040',
>     '#FF0040',
>     '#FF0040',
>     '#FF0040',
>   ]);
>   const [
>     numOfVisibleColors,
>     setNumOfVisibleColors,
>   ] = React.useState(2);
>
>   const visibleColors = colors.slice(0, numOfVisibleColors);
>
>   const colorStops = visibleColors.join(', ');
>   const backgroundImage = `linear-gradient(${colorStops})`;
>
>   function addColor() {
>     if (numOfVisibleColors >= 5) {
>       window.alert('There is a maximum of 5 colors');
>       return;
>     }
>
>     setNumOfVisibleColors(numOfVisibleColors + 1);
>   }
>
>   function removeColor() {
>     if (numOfVisibleColors <= 2) {
>       window.alert('There is a minimum of 2 colors');
>       return;
>     }
>
>     setNumOfVisibleColors(numOfVisibleColors - 1);
>   }
>
>   return (
>     <div className="wrapper">
>       <div className="actions">
>         <button onClick={removeColor}>Remove color</button>
>         <button onClick={addColor}>Add color</button>
>       </div>
>
>       <div
>         className="gradient-preview"
>         style={{
>           backgroundImage,
>         }}
>       />
>
>       <div className="colors">
>         {visibleColors.map((color, index) => {
>           const colorId = `color-${index}`;
>           return (
>             <div key={colorId} className="color-wrapper">
>               <label htmlFor={colorId}>
>                 Color {index + 1}:
>               </label>
>               <div className="input-wrapper">
>                 <input
>                   id={colorId}
>                   type="color"
>                   value={color}
>                   onChange={(event) => {
>                     const nextColors = [...colors];
>                     nextColors[index] = event.target.value;
>
>                     setColors(nextColors);
>                   }}
>                 />
>               </div>
>             </div>
>           );
>         })}
>       </div>
>     </div>
>   );
> }
>
> export default App;
> ```
