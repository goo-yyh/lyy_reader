# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/06.01-custom-hook-exercises

## useMousePosition

In another earlier exercise, we tracked the user's mouse position to display it in a `MouseCoords` component.

Let's pull this logic into a generic, reusable hook called `useMousePosition`.

**Solution:**

> Video skipped.

(If you're curious how the "Magnetic lines" effect works from my blog, I did a walkthrough on some of the basic concepts on the [Frontend Horse Holiday Snowtacular](https://youtu.be/_tbgg8-q5pY?t=12026) in 2021. It uses this exact custom hook!)

> Solution code
>

>
> ```jsx
> // App.js
> import React from 'react';
>
> import useMousePosition from './hooks/use-mouse-position.js';
>
> function App() {
>   const mousePosition = useMousePosition();
>
>   return (
>     <div className="wrapper">
>       <p>
>         {mousePosition.x} / {mousePosition.y}
>       </p>
>     </div>
>   );
> }
>
> export default App;
> ```
>
> ```jsx
> // hooks/use-mouse-position.js
> import React from 'react';
>
> function useMousePosition() {
>   const [mousePosition, setMousePosition] = React.useState({
>     x: 0,
>     y: 0,
>   });
>
>   React.useEffect(() => {
>     function handleMouseMove(event) {
>       setMousePosition({
>         x: event.clientX,
>         y: event.clientY,
>       });
>     }
>
>     window.addEventListener('mousemove', handleMouseMove);
>
>     return () => {
>       window.removeEventListener('mousemove', handleMouseMove);
>     };
>   }, []);
>
>   return mousePosition;
> }
>
> export default useMousePosition;
> ```
