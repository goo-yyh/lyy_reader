# Portals

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/10-portals

## (Optional lesson)

> Video skipped.

The video references portals, which are an advanced React feature. Alternatives exist for most component-driven frameworks:

- React Portals
- Angular Portals
- Vue Teleport
  
  (same idea, just a different name)
- Svelte Portal
  
  (third-party)

Also, **you probably don't need to fuss with portals directly.** Portals are a low-level tool intended primarily for library authors.

They're often used for tricky UI elements like modals, tooltips, and dropdowns. These sorts of elements are notoriously tricky to build properly, especially when considering touch devices and accessibility!

Instead, I recommend using a style-agnostic accessibility-first component library like [Radix Primitives](https://www.radix-ui.com/docs/primitives).

Radix Primitives can be thought of as "the missing standard library of the web". It includes components for things like modals/dialogs and comboboxes. Critically, **it's unopinionated when it comes to styling.** You can think of them almost like primitives, like `<input>` or `<button>`. Like these elements, you're supposed to bring your own styles.

I share my favourite component libraries over in the Treasure Trove:

- Recommended Component Libraries

Finally, you can [play with the code from this video](https://codesandbox.io/s/stacking-contexts-global-contexts-zcjbt?file=/src/Header.js) to get a feel for how it works! The key files are `CustomLoginModal` and `ReachLoginModal`, and you can toggle between them in `Header.js`.

> <dialog> element?
>
> A few students have asked: what about the native `<dialog>` element? Could it be used in this situation, to solve the problem without needing to use portals or any JS libraries?
>
> The `<dialog>` element has been around for a few years, but it's really picked up steam recently. They've addressed a bunch of accessibility concerns, and I believe it's generally seen as a solid way to create modals and dialogs. And so, yeah! It could provide a much more straightforward way to solve this problem.
>
> That said, I still think it's worth knowing about portals, at least at a high level, because we still need to rely on libraries for other forms of global UI, like popovers.
>
> And when I tinkered with `<dialog>` myself, I remember having a few issues getting it to play nicely with React. Regrettably I don't remember most of the issues; the one that I do remember is that if my `<dialog>` contained a tooltip, the tooltip wound up getting stuck behind the `<dialog>`.
>
> But yeah, you should definitely experiment with `<dialog>` for yourself! You can [learn more on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog).
