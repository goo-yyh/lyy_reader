# Practices That Scale

![Happy Practices cover](../../images/07_happy_practices_01_cover.png)

React has firm correctness rules and flexible design choices. Components must remain pure during rendering, Hooks must follow their calling rules, and HTML semantics must stay valid. Decisions such as where state lives, whether a value is derived, or how a component exposes composition are contextual.

A useful practice is therefore a **well-reasoned default**, not a slogan. It should explain:

- which problem it prevents;
- which invariant it protects;
- what tradeoff it introduces;
- when another design is more appropriate;
- how to verify the decision with tests, profiling, or accessibility checks.

This chapter develops a connected mental model for those decisions. It covers element identity and keys, minimal state, controlled and uncontrolled APIs, moving state and content through the component tree, and narrow callback contracts.

The central question is always the same: **what is the smallest clear source of truth and the smallest public API that keeps the interface correct?**

As requirements change, the answer may change too. Refactoring state upward for coordination, downward for isolation, or out of state because it can be calculated is normal maintenance—not evidence that the earlier design was careless.
