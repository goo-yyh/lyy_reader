# Component Design at Scale

![Component Design cover](../../images/05_component_design_01_cover.png)

A small React application can tolerate inconsistent props and one-off components. In a long-lived product, the same decisions are repeated across hundreds of components and thousands of call sites. Component design is the practice of making those decisions intentional.

The goal is not to predict every future requirement. It is to create clear boundaries that let the application change without turning every low-level component into a collection of unrelated special cases.

## Producers and consumers

Every reusable component has two perspectives:

- The **producer** implements its markup, styles, state, and behavior.
- The **consumer** uses its public interface to build a feature.

That interface includes more than named props. It also includes:

- accepted children and composition points;
- emitted events and callback contracts;
- refs and imperative capabilities;
- DOM semantics and accessibility behavior;
- styling hooks such as `className`, variants, or CSS custom properties;
- defaults, constraints, and TypeScript types.

The implementation is private, but the interface becomes a dependency. A low-level `Button` may take a day to build and then be used for years. Small inconsistencies in its API are multiplied across every consumer.

## Design from the call site

Before implementing a reusable component, write a few realistic call sites. They reveal whether the API matches the task a consumer is trying to complete.

Useful questions include:

1. Which behavior is an invariant, and which behavior should consumers control?
2. Can native HTML semantics and attributes pass through naturally?
3. Are prop names, defaults, and event contracts consistent with nearby components?
4. Does the component remain usable with a keyboard, a screen reader, zoom, and reduced motion?
5. Is there a deliberate escape hatch for legitimate exceptions?

Optimizing the consumer experience does not mean exposing every internal detail. A strong component API grants enough control to solve its intended problems while protecting the invariants that make the component correct.

The lessons that follow place components on a spectrum from generic primitives to application-specific views, then use composition, prop delegation, refs, polymorphism, and compound components to design clearer interfaces.
