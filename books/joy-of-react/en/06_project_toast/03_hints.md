# Hints

Source: https://courses.joshwcomeau.com/joy-of-react/project-toast/03-hints

As I mentioned earlier, **this is a tough project.** The README tells you what the final result should be (via the “acceptance criteria”), but it doesn't provide step-by-step instructions for accomplishing the goal.

This page includes hints for each exercise that help bridge the gap. They're meant to help get you unstuck.

If you're still not sure how to proceed for a particular exercise after reading the hints, check out the [solution video](https://courses.joshwcomeau.com/joy-of-react/project-toast/05-solution), and I'll show you exactly how I'd solve the problem.

## Exercise 1: Wiring up form controls

> State requirements
>
> You'll need to create two new state variables using the `useState` hook: one for `message`, and one for `variant`.

> Variable shadowing gotcha
>
> To generate the radio buttons for each variant, we'll want to map over the `VARIANT_OPTIONS` array.
>
> If you're not careful, you'll wind up with a naming collision which can cause a lot of problems. 😬
>
> Let's look at an example:
>

>
> ```jsx
> const [variant, setVariant] = React.useState();
>
> // Further down:
> {VARIANT_OPTIONS.map((variant) => {
>   return (
>     <label>
>       <input
>         type="radio"
>       />
>       {variant}
>     </label>
>   );
> })}
> ```
>
> **The problem is that we're re-using the name `variant`.** It refers both to the state hook *and* the map parameter.
>
> This is known as “shadowing”, and I think it should be avoided at all costs. It can lead to a lot of confusion, and prevent us from accessing the outer variable's value.
>
> Specifically, the problem here is that we can no longer access the `variant` state hook's value. This will cause a problem when we try to data-bind these radio buttons.
>
> Instead, you can name the parameter `option`:
>
> ```jsx
> {VARIANT_OPTIONS.map((option) => {
>   return (
>     <label>
>       <input
>         type="radio"
>       />
>       {option}
>     </label>
>   );
> })}
> ```

> Data-binding radio buttons
>
> In this exercise, you'll need to wire up several radio buttons to be controlled by the same `variant` state variable.
>
> Here's the structure you can use:
>

>
> ```jsx
> {VARIANT_OPTIONS.map((option) => {
>   const id = `variant-${option}`;
>
>   return (
>     <label key={id} htmlFor={id}>
>       <input
>         id={id}
>         type="radio"
>         name="variant"
>         value={option}
>         checked={option === variant}
>         onChange={(event) => {
>           setVariant(event.target.value);
>         }}
>       />
>       {option}
>     </label>
>   );
> })}
> ```
>
> For more information on how this stuff works, check out the [“Input Cheatsheet”](https://courses.joshwcomeau.com/joy-of-react/02-state/11-bonus-cheatsheet#radio-buttons) from Module 2.

## Exercise 2: Live-editable toast preview

> Toast API structure
>
> We want to pass two bits of state to our `Toast` component: `message` and `variant`.
>
> One option is to pass them both “as-is”:
>
> ```jsx
> <Toast
>   message={message}
>   variant={variant}
> />
> ```
>
> To me, however, this feels a bit clunky. I'd prefer to leverage the `children` prop:
>
> ```jsx
> <Toast variant={variant}>
>   {message}
> </Toast>
> ```
>
> Honestly, both options are 100% fine. It comes down to personal preference. But I wanted to mention this, as other hints on this page will show this structure being used.

> Applying the correct class
>
> Let's suppose we add a `variant` prop to our Toast component:
>
> ```jsx
> function Toast({ variant, children }) {
>   return (
>     <div className={`${styles.toast} ${styles.notice}`}>
>       {/* Omitted content */}
>     </div>
>   );
> }
> ```
>
> Our goal is to apply a CSS class based on the variant. By default, this `<div>` has `styles.notice`, but we want to make it *dynamic*.
>

>
> You might have tried to do this:
>
> ```jsx
> <div className={`${styles.toast} ${styles.variant}`}>
> ```
>
> Unfortunately, this doesn't work, because it's treating the term “variant” as a string. If we want it to *resolve the variable*, we need to use the square brackets:
>
> ```jsx
> <div className={`${styles.toast} ${styles[variant]}`}>
> ```
>
> This distinction is discussed in the [Styling exercises lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/09.02-styling-exercises#when-to-use-square-brackets).

> Dynamically picking the right icon
>
> In our component, we have this object that contains different React components:
>
> ```jsx
> const ICONS_BY_VARIANT = {
>   notice: Info,
>   warning: AlertTriangle,
>   success: CheckCircle,
>   error: AlertOctagon,
> };
> ```
>
> In the [“Slots” exercises](https://courses.joshwcomeau.com/joy-of-react/04-component-design/07.01-slots-exercises), we built an `IconButton` component that dealt with a similar sort of problem. There are several valid solutions here, but I prefer the one discussed in the “Stretch goal”.
>
> It looks like this:
>

>
> ```jsx
> function Toast({ variant, children }) {
>   const Icon = ICONS_BY_VARIANT[variant];
>
>   return (
>     <div className={`${styles.toast} ${styles[variant]}`}>
>       <div className={styles.iconContainer}>
>         <Icon size={24} />
>       </div>
>     </div>
>   );
> }
> ```
>
> We're using the `variant` prop to look up the right component in the `ICONS_BY_VARIANT` object, and then assigning it to a variable, `Icon`.
>
> Then, we render that `Icon` variable as if it was a component!
>
> This brain-bending technique works because of how JSX is compiled. I think it'll help to see the “raw JS” version:
>
> ```jsx
> const Icon = ICONS_BY_VARIANT[variant];
>
> // This JSX:
> <Icon size={24} />
>
> // Turns into this JS:
> React.createElement(Icon, { size: 24 })
> ```
>
> For more information, check out the [“Restricting Control” solution video](https://courses.joshwcomeau.com/joy-of-react/04-component-design/07.01-slots-exercises#stretch-goal-restricting-control).

> Showing and hiding the toast
>
> In order to show/hide the toast, we need a new state variable! This variable should hold a boolean value:
>
> - Clicking the “Pop Toast!” button should set it to
>
>   true
>
>   .
> - Clicking the “×” button should set it to
>
>   false
>
>   .
>
> You'll need to pass a new prop to the `<Toast>` element, something like `handleDismiss`, that changes the state to `false` when the “×” button is clicked.

## Exercise 3: Toast shelf

**NOTE: This is a really challenging exercise.** You might wish to skip straight to the [solution video](https://courses.joshwcomeau.com/joy-of-react/project-toast/05-solution#exercise-3-toast-shelf) for this one, if you're feeling overwhelmed / not sure how to proceed.

> New state structure
>
> Fundamentally, the main thing we need to do in this exercise is come up with a new model for how state moves through the application.
>

>
> Instead of having a boolean value that shows/hides the toast, we need an *array* of objects. Each object will correspond to a single toast:
>
> ```jsx
> const [toasts, setToasts] = React.useState([
>   {
>     message: 'Something went wrong!',
>     variant: 'error'
>   },
>   {
>     message: '17 photos uploaded',
>     variant: 'success'
>   },
> ]);
> ```
>
> Before, our `ToastPlayground` was a "live preview" of a single toast. The toast was connected to the same state as the textarea / radio buttons. But that doesn't work when we have multiple toasts!
>
> And so now, when the “Pop Toast!” button is clicked, we want to *transfer over* that bit of state. The `message` and `variant` will be packaged into a new object, and that object will be added to the `toasts` array.
>
> Structurally, this is similar to the [“Shopping List” exercise](https://courses.joshwcomeau.com/joy-of-react/02-state/08.01-lift-exercises#shopping-list), where we're “transferring” state when a specific event occurs. We also saw an example of this in [Exercise 2 of the Wordle project](https://courses.joshwcomeau.com/joy-of-react/project-wordle/06-solution#exercise-2-keeping-track-of-guesses).

> Displaying toasts in ToastShelf
>
> The `ToastShelf.js` file comes with some example code, essentially a placeholder showing two `<Toast>` elements:
>
> ```jsx
> function ToastShelf() {
>   return (
>     <ol className={styles.wrapper}>
>       <li className={styles.toastWrapper}>
>         <Toast variant="notice">Example notice toast</Toast>
>       </li>
>       <li className={styles.toastWrapper}>
>         <Toast variant="error">Example error toast</Toast>
>       </li>
>     </ol>
>   );
> }
> ```
>
> To display our new data, we need to add a new `toasts` prop, and map over that array inside:
>
> ```jsx
> function ToastShelf({ toasts }) {
>   return (
>     <ol className={styles.wrapper}>
>       {toasts.map(toast => (
>         <li className={styles.toastWrapper}>
>           <Toast variant={toast.variant}>
>             {toast.message}
>           </Toast>
>         </li>
>       ))}
>     </ol>
>   );
> }
> ```

> Avoiding mutation when adding new toasts
>
> In this exercise, we're working with a complex state variable, the array of `toasts`.
>
> In React, we're not allowed to mutate state. That means we're not allowed to do this:
>
> ```js
> const [toasts, setToasts] = React.useState([]);
>
> toasts.push({
>   message: 'A new toast!',
>   variant: 'error',
> });
> ```
>
> Instead, we need to use *immutable updates*.
>
> Here's how I'd tackle it:
>

>
> ```js
> const nextToasts = [
>   ...toasts,
>   {
>     message,
>     variant,
>   },
> ];
>
> setToasts(nextToasts);
> ```
>
> First, we clone the existing array with the [spread syntax 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/12-rest-spread). Then, we add a new object afterwards. Finally, we set this array into state.

> Uniquely identifying toasts
>
> We need a way to uniquely identify each toast message. This is necessary for two reasons:
>
> 1. We need a
>
>   key
>
>   value, when we map over the toasts.
> 2. When dismissing toasts, we need to specify which one we're deleting.
>

>
> When creating the new toast, we can generate a random ID. Here's what this looks like, using the `randomUUID` method:
>
> ```js
> const nextToasts = [
>   ...toasts,
>   {
>     id: crypto.randomUUID(),
>     message,
>     variant,
>   },
> ];
>
> setToasts(nextToasts);
> ```

> Avoiding mutation when dismissing toasts
>
> Like we saw with generating new toasts, we also can't mutate the array when *dismissing* toasts.
>
> Here's how I'd tackle it:
>

>
> ```js
> const nextToasts = toasts.filter((toast) => {
>   return toast.id !== id;
> });
>
> setToasts(nextToasts);
> ```
>
> Assuming our toasts have an `id` prop (discussed above), we can use `filter` to create a brand new array that includes all of the toasts *except* the one we want to remove. When we set this new array with `setToasts`, the UI will re-render, and the dismissed toast will be removed from the DOM.
>
> Check out the primer lesson on [Array Iteration Methods 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/08-array-iteration-methods) for more info on `filter`.

> Switching to a form
>
> In the old “real-time preview” model, we didn't really need to use a form, because there was no “submission” process. Even the “Pop Toast!” button was used to toggle a single piece of state.
>
> In the new model, though, it feels much more like a conventional form. And so, as we learned in [“The onClick Parable”](https://courses.joshwcomeau.com/joy-of-react/02-state/04.02-on-click-parable), we should use a form!
>
> You'll want to switch one of the `<div>` tags to use a form. It should have an `onSubmit` attribute that invokes our function to create a toast. There shouldn't be an `onClick` on the button anymore.
>
> Be sure to call `event.preventDefault` to disable the default form-submission behaviour.

## Exercise 4: Context

> Provider components
>
> The basic structure for this exercise is taken straight from the [“Provider Components” lesson](https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.04-provider-component). Reviewing this lesson should help a lot with this exercise!
>
> Here's the basic structure, applied to this app:
>

>
> ```jsx
> import React from 'react';
>
> export const ToastContext = React.createContext();
>
> function ToastProvider({ children }) {
>   const [toasts, setToasts] = React.useState([]);
>
>   return (
>     <ToastContext.Provider value={{ toasts }}>
>       {children}
>     </ToastContext.Provider>
>   );
> }
>
> export default ToastProvider;
> ```
>
> We can then wrap this context around the `App` component:
>
> ```jsx
> import React from 'react';
>
> import ToastProvider from '../ToastProvider';
> import ToastPlayground from '../ToastPlayground';
> import Footer from '../Footer';
>
> function App() {
>   return (
>     <ToastProvider>
>       <ToastPlayground />
>       <Footer />
>     </ToastProvider>
>   );
> }
>
> export default App;
> ```

> Plucking toasts out of context
>
> Before, the `toasts` state lived in `ToastPlayground`. We passed it to `ToastShelf`, which iterated over it.
>
> With the provider component, we can pluck it out through context:
>

>
> ```jsx
> import React from 'react';
>
> import { ToastContext } from '../ToastProvider';
> import Toast from '../Toast';
> import styles from './ToastShelf.module.css';
>
> function ToastShelf() {
>   const { toasts } = React.useContext(ToastContext);
>
>   return (
>     <ol className={styles.wrapper}>
>       {/* Unchanged */}
>     </ol>
>   );
> }
>
> export default ToastShelf;
> ```

> Passing actions through context
>
> We need to modify the `toasts` state in two ways:
>
> - Inside
>
>   ToastPlayground
>
>   , when adding a new toast.
> - Inside
>
>   Toast
>
>   , when the toast is dismissed.
>

>
> Now, we *could* pass the `setToasts` function through context:
>
> ```jsx
> function ToastProvider({ children }) {
>   const [toasts, setToasts] = React.useState([]);
>
>   return (
>     <ToastContext.Provider
>       value={{
>         toasts,
>         setToasts
>       }}
>     >
>       {children}
>     </ToastContext.Provider>
>   );
> }
>
> export default ToastProvider;
> ```
>
> Honestly, though, I don't like this.
>
> It's too much control for the children to have. And it forces the consumers to do much more work.
>
> Instead, I prefer to create “actions” that are shared through context:
>
> ```jsx
> function ToastProvider({ children }) {
>   const [toasts, setToasts] = React.useState([]);
>
>   function createToast(message, variant) {
>     const nextToasts = [
>       ...toasts,
>       {
>         id: crypto.randomUUID(),
>         message,
>         variant,
>       },
>     ];
>
>     setToasts(nextToasts);
>   }
>
>   function dismissToast(id) {
>     const nextToasts = toasts.filter((toast) => {
>       return toast.id !== id;
>     });
>     setToasts(nextToasts);
>   }
>
>   return (
>     <ToastContext.Provider
>       value={{
>         toasts,
>         createToast,
>         dismissToast,
>       }}
>     >
>       {children}
>     </ToastContext.Provider>
>   );
> }
>
> export default ToastProvider;
> ```
>
> The `ToastPlayground` component can pluck the `createToast` function from context, and invoke it when the user submits the form.
>
> And the `Toast` component can pluck the `dismissToast` function, instead of receiving a function through props.

## Exercise 5: Keyboard and screen reader support

> Keyboard shortcut
>
> We want to be able to hit the "Escape" key to disable all toasts.
>
> In order for this to work, we need to start a subscription on mount. This technique is described in the [“Running on Mount” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.04-running-on-mount) from Module 3 (and described in more depth in the [“Cleanup” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.06-cleanup)).
>
> Here's what it looks like in this project:
>

>
> ```jsx
> React.useEffect(() => {
>   function handleKeyDown(event) {
>     if (event.code === 'Escape') {
>       setToasts([]);
>     }
>   }
>
>   window.addEventListener('keydown', handleKeyDown);
>
>   return () => {
>     window.removeEventListener('keydown', handleKeyDown);
>   };
> }, []);
> ```
>
> I've placed this code in `ToastProvider`, since I want to "bundle" this functionality with the toasts, but you could also do this in `ToastShelf` (and expose a new `dismissAllToasts` function).

As mentioned in the README, I realize that I've glossed over all of the markup changes specified for screen readers. We'll discuss in depth in [the solution video](https://courses.joshwcomeau.com/joy-of-react/project-toast/05-solution#exercise-5-keyboard-and-screen-reader-support).
