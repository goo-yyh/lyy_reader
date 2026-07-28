# Build a Tiny Renderer

Implementing a deliberately small renderer reveals the boundary between a React element description and the DOM nodes shown by the browser.

The exercise uses a `render` function with two inputs:

1. A React-like element object that describes one DOM element.
2. A container DOM node that will receive the result.

This is not a replacement for React. The model is intentionally limited to one element, primitive attributes, and a string child.

## Acceptance criteria

- Create the DOM tag named by `reactElement.type`.
- Copy the string from `reactElement.children` into the node as text.
- Support string, number, and boolean HTML attributes.
- Map React's `className` spelling to the HTML `class` attribute.
- Append the completed node to the supplied container.

The implementation uses three standard DOM APIs:

- `document.createElement(tagName)` creates a node.
- `element.setAttribute(name, value)` writes an attribute.
- `container.appendChild(node)` inserts the node.

## Reference implementation

```js
function render(reactElement, containerDOMElement) {
  const domElement = document.createElement(
    reactElement.type
  );

  domElement.textContent = reactElement.children;

  for (const [reactName, value] of Object.entries(
    reactElement.props
  )) {
    const htmlName =
      reactName === 'className' ? 'class' : reactName;

    if (typeof value === 'boolean') {
      if (value) {
        domElement.setAttribute(htmlName, '');
      }
      continue;
    }

    if (value !== null && value !== undefined) {
      domElement.setAttribute(htmlName, String(value));
    }
  }

  containerDOMElement.appendChild(domElement);
}
```

`textContent` treats the child as text rather than parsing it as HTML. Boolean attributes such as `disabled` are controlled by presence: `disabled=""` means enabled as an attribute and therefore disables the control, while `disabled={false}` should omit the attribute.

## What this model leaves out

React DOM does considerably more:

- It recursively renders nested children and arrays.
- It updates an existing tree instead of appending a duplicate on every render.
- It translates React property names and handles DOM properties, styles, events, form state, namespaces, and security rules.
- It preserves component state according to type, key, and tree position.
- It schedules and commits updates while keeping application code declarative.

The exercise still demonstrates the central relationship: a React element is a JavaScript description; the renderer interprets that description and performs concrete host-environment operations.

## A useful practice loop

For a difficult exercise, try a small implementation first, compare it with a reference, and then explain the difference in your own words. A failed attempt is useful when it exposes a specific missing concept. After reading the solution, close it and rebuild the idea from memory; reproduction is a stronger check than recognition.
