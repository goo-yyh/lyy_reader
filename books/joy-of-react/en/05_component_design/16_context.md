# Context

Props are React's primary data-flow mechanism. They make dependencies explicit and let data move from a component to its children.

Sometimes, however, many intermediate components have to forward the same value without using it. Context lets an ancestor provide a value to any descendant that reads the matching context, without threading a prop through every level.

Context is not a replacement for props or a general-purpose state manager. It is most useful for cross-cutting values whose scope naturally covers a subtree, such as a theme, authenticated user, locale, or shared component state.

The following lessons cover the problem Context solves, the React 19 syntax, provider components, update behavior, and performance boundaries.
