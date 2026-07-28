# Exercises

## useMousePosition

The earlier `MouseCoords` component subscribes to `window.mousemove` in an Effect and stores the latest coordinates in state. Extract that responsibility into a reusable `useMousePosition` Hook.

**Acceptance criteria:**

- The UI component no longer registers or removes the global listener.
- `useMousePosition` returns an object with the current `x` and `y` coordinates.
- The custom Hook adds the listener during setup and removes the same listener during cleanup.
- The Hook and its caller both follow the top-level Rules of Hooks.

## Solution

`App` calls the Hook and renders its return value:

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

The custom Hook owns the state and subscription:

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

The component no longer needs to know which browser event supplies the coordinates or how cleanup works. Any other component can reuse the same Hook.

Each call still creates independent state and an independent subscription. If many components need the same mouse position, a more efficient architecture may establish one subscription in a common owner and distribute the result through props, context, or an external store. A custom Hook shares logic; it does not automatically merge resources.
