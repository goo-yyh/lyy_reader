# Rendering Vs. Painting

A 3D scene provides a useful analogy for the word “render”. Consider this complex machine:

![3D illustration showing a very complicated machine with buttons, sliders, joysticks, DJ gear, lightning balls, a toaster, and more](../../images/02_state_07_01_3d_illustration_showing_a_very_complicated_machine_with_buttons_sliders_joystick.png)

The scene can be edited in 3D modeling software such as [Blender](https://www.blender.org/):

![Screenshot showing the same complex machine in 3D modelling software](../../images/02_state_07_02_screenshot_showing_the_same_complex_machine_in_3d_modelling_software.png)

The software can *render* the scene—turning models, materials, lights, and a camera into a final image.

The term “render” generally refers to this sort of thing: we're taking some sort of unprocessed raw input, and generating the final ready-to-use output.

Even in web frameworks, this definition is pretty consistent. In Express, for example, a request ends when we render an HTML template:

```js
app.get('/user/profile', (req, res) => {
  const user = database.get(req.query.userId);

  // Generate the final HTML file and send it to the client:
  return res.render('profile', { name: user.name });
});
```

**In React, however, “render” means something slightly different.** Confusing component rendering, DOM updates, and browser painting leads to incorrect performance assumptions.

Let's look at an example. Suppose I have the following component:

```jsx
function AgeLimit({ age }) {
  if (age < 18) {
    return (
      <p>You're not old enough!</p>
    );
  }

  return (
    <p>Hello, adult!</p>
  );
}
```

Our `AgeLimit` component checks an `age` prop and returns one of two paragraphs.

Now, let's suppose we re-render this component, and wind up with the following before/after pair of snapshots:

```js
age: 16

{
  type: 'p',
  key: null,
  props: {
    children: "You're not old enough!",
  },
}
```

```js
age: 17

{
  type: 'p',
  key: null,
  props: {
    children: "You're not old enough!",
  },
}
```

In both cases, `age` is less than 18, and so we wind up with **the exact same UI**. As a result, *no DOM mutation happens at all.*

So, when we talk about “re-rendering” a component, we aren't *necessarily* saying that anything will change in the DOM! We're saying that React is going to check if anything's changed. *If* React spots a difference between snapshots, it'll need to update the DOM, but it will be a precisely-targeted minimal change.

When React *does* change the DOM, the browser evaluates which rendering work is necessary. Depending on what changed, it may recalculate styles, perform layout, paint new pixels, or only composite existing layers. A DOM mutation does not automatically imply that every one of these steps will run.

To summarize:

- A re-render is a React process where it figures out what needs to change (AKA. “reconciliation”, the spot-the-differences game).
- If something has changed between the two snapshots, React will “commit” those changes by editing the DOM, so that it matches the latest snapshot.
- After a DOM edit, the browser performs only the style, layout, paint, or compositing work required by that change.
- Not all re-renders cause DOM edits, and not all DOM edits require a paint.

The critical thing to understand is that when we talk about “re-rendering”, we're **not** saying that we should throw away the current UI and re-build everything from scratch.

React minimizes DOM work by comparing snapshots and committing only the required changes. The browser then updates its rendering pipeline as needed, rather than rebuilding and repainting the entire page from scratch.

> Additional resources
>
> The official React docs cover this topic in depth in their new article, [Render and Commit](https://react.dev/learn/render-and-commit).
