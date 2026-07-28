# A Durable CSS Practice

CSS becomes easier when it is treated as a system of constraints rather than a collection of isolated declarations.

When approaching an unfamiliar interface, work in this order:

1. **Start with semantics.** Choose HTML that preserves reading order, form behavior, landmarks, and keyboard interaction.
2. **Identify the formatting context.** Normal flow, flexbox, grid, positioning, and fragmentation solve different classes of layout problem.
3. **Define intrinsic behavior.** Decide what should grow, shrink, wrap, scroll, clip, or preserve an aspect ratio.
4. **Add responsive constraints.** Prefer content-driven limits, container space, and user preferences over assumptions about a device.
5. **Establish tokens and layers.** Make spacing, color, typography, elevation, and cascade ownership explicit.
6. **Enhance progressively.** Build a usable base before adding filters, motion, advanced selectors, or newly available features.
7. **Test real states.** Include long content, localization, zoom, keyboard focus, reduced motion, forced colors, loading, errors, and empty data.
8. **Measure the result.** Use browser tools to inspect layout, accessibility, rendering, and performance instead of guessing.

## Debug from the outside inward

For a layout bug, inspect the relationship that owns the behavior:

- Which ancestor establishes the containing block or formatting context?
- What are the element's available inline and block sizes?
- Which min/max constraint wins?
- Is overflow visible, clipped, or scrollable?
- Did a transform, filter, opacity, containment rule, or positioned element create a new stacking context?
- Is the unexpected rule winning through origin, layer, specificity, scope, or source order?

Changing random declarations often hides the symptom while preserving the cause. A clear explanation of the browser's chosen algorithm is the most reusable fix.

## Keep accessibility inside the implementation

Accessibility is not a final styling pass. Color contrast affects tokens; focus affects clipping and stacking; reduced motion affects animation design; text resizing affects intrinsic layout; target size affects spacing.

A robust component remains understandable when:

- CSS fails to load.
- Optional enhancement is unsupported.
- Content is longer than expected.
- The user navigates without a pointer.
- Animation is disabled.
- System colors replace authored colors.
- The viewport or component becomes unusually narrow.

## Continue with specifications and tests

CSS continues to evolve. Prefer stable mental models—flow, intrinsic sizing, the cascade, containing blocks, stacking contexts, and progressive enhancement—over memorizing today's browser quirks.

When adopting a newer feature:

1. Read the current specification or authoritative reference.
2. Confirm the product's actual browser targets.
3. Define the fallback behavior.
4. Test dynamic state and accessibility, not only a static screenshot.
5. Remove obsolete workarounds when the support policy permits.

The goal is not to use the most CSS. It is to express the interface's constraints clearly enough that the browser can do the right work across content, devices, and user preferences.
