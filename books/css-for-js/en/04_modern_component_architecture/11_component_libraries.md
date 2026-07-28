# Component Libraries

Source: https://courses.joshwcomeau.com/css-for-js/03-components/10-component-libraries

Over the past few years, it's become increasingly common for larger organizations to build a *component library*.

A component library is a collection of generic, reusable components that can be dropped in to multiple applications. It's a way to ensure consistency between products, and it can help boost new development speed, since you have a suite of drop-in primitives and don't have to build everything from scratch.

There are many open-source component libraries out there. For example, the [Material component library](https://material.angular.io/) for Angular:

In this module, we're going to explore this concept in depth, and learn how to build our own mini component library!

> This module is for you!
>
> Some of you might be thinking: “I'm not looking to build a massive open-source component library! I just want to improve my CSS to build small web apps. Will this module help me with that goal?”
>
> The answer is a resounding **yes!** The methodology used by large corporations to structure their component libraries can benefit every single React/Angular/Vue/Svelte app out there. By thinking of the components we write in these terms, we produce better applications.
>
> This doesn't mean that you need to spin up an entirely separate project, or open-source anything. The lessons in this module are applicable even if your “component library” is a half-dozen components sitting inside your side-project application.

## Design systems and design tokens

Over the past few years, component-driven frameworks like React have grown to be massively popular within the front-end web scene. A similar transformation has been happening in the design world.

A design system is essentially the "designer version" of a component library. Instead of a suite of React components, though, a design system is made up of a suite of vector graphics produced in tools like Figma or Sketch or Adobe Illustrator.

In many organizations, the two are linked; the design team has a design system with components like Button and Modal and Combobox, and the development team has a component library with those same elements. Designers combine their design components into mockups, and we can map those components neatly to our component library.*

Design systems also consist of *design tokens*. A lot of systems will specify scales for sizes or colors, and a design token is a value in that scale.

We saw this in an earlier workshop. Rather than allow all possible font sizes under the sun, we might limit it to a smaller subset:

- 0.75rem
- 0.875rem
- 1rem
- 1.25rem
- 1.5rem
- 2.5rem

## CSS as a specialty

Some have said that as more and more organizations adopt the "component library" strategy, fewer and fewer developers will need to know CSS to do front-end dev work.

Let's talk about it.

> Video skipped.

## Using a pre-existing component library

Should you use a third-party component library, like Google's Material Design library?

> Video skipped.

**Update:** Reach UI, the library we saw in this video, is no longer being actively maintained. Fortunately, there are plenty of other options for us to choose from!

Here are my current recommendations:

- Radix Primitives
- Headless UI
- Ariakit
- React Aria

I share more information about these tools [in the Treasure Trove](https://courses.joshwcomeau.com/css-for-js/treasure-trove/012-component-libraries).
