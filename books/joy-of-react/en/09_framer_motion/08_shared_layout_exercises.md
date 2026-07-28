# Shared Layout Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/04.02-shared-layout-exercises

## Finishing our non-fungible WidgetProcessor

In the previous lesson, we saw how to use a “non-fungible” approach, so that each widget has a unique identity. This allows us to process individual widgets:

The solution I came up with isn't fully complete. Your mission in this exercise is to finish this implementation!

This (short!) video explains what you need to do:

Video Summary

This exercise has two parts:

1. Wiring up the up/down arrow.
2. When a widget is moved between boxes, it should be placed at the end of its new group.

For #1, the goal is to match what the behaviour was in the original fungible solution. The "Down" arrow should process the last unprocessed widget. The "Up" arrow should unprocess the first processed widget.

For #2, it's a bit tough to explain. It'll hopefully be clearer in the video.

When we click a widget in the outbox, it jumps back to the inbox, but it *remembers its original position*:

This feels weird to me. Instead, when a widget is processed and reverted, it should go to the *end* of the group:

More specifically, the logic is:

- When a widget is processed, it should be pulled to the
  
  start
  
  of the group.
- When a widget is unprocessed / reverted, it should be pushed to the end of the group.

> Video skipped.

**Acceptance Criteria:**

- Clicking the "Down" button should mark a single widget as
  
  processed
  
  . It should select the final unprocessed widget in the inbox.
- Clicking the "Up" button should mark the very first processed widget as
  
  unprocessed
  
  .
- If there are no widgets in the relevant box when the Up/Down buttons are clicked, it should have no effect. No error should be thrown.
- When widgets are processed, they should stack at the
  
  start
  
  of the
  
  .outbox
  
  .
- When widgets are reverted, they should stack at the
  
  end
  
  of the
  
  .inbox
  
  .
- This start/end stack logic should apply both when clicking individual widgets, and when using the "Up"/"Down" buttons.

**Solution:**

> Video skipped.

In this video, I briefly mention the [“Principle of Least Privilege”](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/06-principle-of-least-privilege). You can hop over to that lesson if you'd like a quick refresher.

> Solution code
>

>
> Because this solution involves multiple files, here it is in an interactive playground:

> Making it reusable
>
> Community member *Siddharth* noticed that the solution we wind up with breaks if we try and render multiple `WidgetProcessor` instances:
>
> If you'd like, spend a moment or two seeing if you can make sense of why this is happening, and come up with a possible solution. We'll discuss below.
>

>
> This happens because there are multiple DOM nodes on the page with the same `layoutId`. This is a problem: Motion relies on this prop to know when it should pretend that two different DOM nodes are actually the same node, to animate from one to another!
>
> One possible solution is to use the `useId` hook within `WidgetProcessor`:
>
> ```jsx
> function WidgetProcessor({ widgets, processWidget }) {
>   const id = React.useId();
>
>   const unprocessedWidgets = widgets.filter(
>     (widget) => widget.status === 'unprocessed'
>   );
>   const processedWidgets = widgets.filter(
>     (widget) => widget.status === 'processed'
>   );
>
>   return (
>     <LayoutGroup>
>       <div className="wrapper">
>         <div className="inbox">
>           {unprocessedWidgets.map((widget) => {
>             const layoutId = `${id}-${widget.id}`;
>
>             return (
>               <motion.button
>                 layoutId={layoutId}
>                 key={layoutId}
>                 className="widget"
>                 onClick={() =>
>                   processWidget(widget.id, 'processed')
>                 }
>               />
>             );
>           })}
>         </div>
>
>         {/* ✂️ */}
>
>         <div className="outbox">
>           {processedWidgets.map((widget) => {
>             const layoutId = `${id}-${widget.id}`;
>
>             return (
>               <motion.button
>                 layoutId={layoutId}
>                 key={layoutId}
>                 className="widget"
>                 onClick={() =>
>                   processWidget(widget.id, 'unprocessed')
>                 }
>               />
>             );
>           })}
>         </div>
>       </div>
>     </LayoutGroup>
>   );
> }
> ```
>
> With this change, both `WidgetProcessor` instances share the same processed / unprocessed state, but *not* the same `layoutId`:
>
> This solves our problem, but it does make the code a bit more complicated. I don't love that we have two separate IDs to manage inside these code blocks:
>
> ```jsx
> processedWidgets.map((widget) => {
>   const layoutId = `${id}-${widget.id}`;
>
>   return (
>     <motion.button
>       // 1️⃣ — ID for animation:
>       layoutId={layoutId}
>       key={layoutId}
>       className="widget"
>       onClick={() =>
>         // 2️⃣ — ID for business logic:
>         processWidget(widget.id, 'unprocessed')
>       }
>     />
>   );
> })
> ```
>
> In general, I strive to make all of my components reusable by default, so that they can be duplicated without causing problems. But this is more of a nice-to-have than a hard requirement.
>
> In cases like this, I'd take a moment to consider how likely it is that this `WidgetProcessor` component will ever actually be used multiple times on the same page. If it's even a little bit likely, I'd make this optimization. But if I know for sure that it'll never happen, I'd probably keep my original solution as-is.
