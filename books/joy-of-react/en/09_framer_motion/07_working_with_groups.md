# Working With Groups

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/04.01-layout-groups

Video Summary

> Don't skip this one!
>
> Honestly, this is another one of those difficult-to-summarize videos, since it involves us trying lots of stuff and working towards a solution. I know I'm sounding like a broken record at this point, but this is one of those videos you'll really want to watch!

In this video, we explore how to implement the following shared layout animation:

Below, you'll find a sandbox that includes a fully-implemented but not-yet-animated component. I'd encourage you to spend a few moments seeing if you can figure it out!

The first thing we tried was to use a standard layout animation:

```jsx
<div className="inbox">
  {range(numOfUnprocessedWidgets).map(
    (itemNum) => {
      return (
        <motion.div
          layout={true}
          key={itemNum}
          className="widget"
        />
      );
    }
  )}
</div>

<div className="outbox">
  {range(numOfProcessedWidgets).map((itemNum) => {
    return (
      <motion.div
        layout={true}
        key={itemNum}
        className="widget"
      />
    );
  })}
</div>
```

This adds *some* motion, but not the kind we're after:

The trouble is that we need to tell Motion that the element disappearing from the top box is semantically the same element as the one appearing in the bottom box. We do that with the `layoutId` prop.

Well, we already have a unique identifier, `itemNum`, which we're using for the `key`. Maybe we can use that?

```jsx
<div className="inbox">
  {range(numOfUnprocessedWidgets).map(
    (itemNum) => {
      return (
        <motion.div
          layoutId={itemNum}
          key={itemNum}
          className="widget"
        />
      );
    }
  )}
</div>

<div className="outbox">
  {range(numOfProcessedWidgets).map((itemNum) => {
    return (
      <motion.div
        layoutId={itemNum}
        key={itemNum}
        className="widget"
      />
    );
  })}
</div>
```

Unfortunately, this doesn't quite work:

The problem is that while the `key` is a unique identifier within the context of both arrays, it isn't *globally* unique. We can see this if we include the `itemNum` as a child to our motion div:

![Widgets 0 through 7 in the first box, and 0 through 3 in the second](../../images/09_framer_motion_07_01_widgets_0_through_7_in_the_first_box_and_0_through_3_in_the_second.png)

Instead, what we need to do is give each of the 12 boxes a consistent ID, like this:

![Widgets 0 through 7 in the first box, and 8 through 11 in the second](../../images/09_framer_motion_07_02_widgets_0_through_7_in_the_first_box_and_8_through_11_in_the_second.png)

There are several ways to do this, but I think the cleanest way is to use our `range` utility:

```jsx
<div className="inbox">
  {range(numOfUnprocessedWidgets).map(
    (itemNum) => {
      return (
        <motion.div
          layoutId={itemNum}
          key={itemNum}
          className="widget"
        />
      );
    }
  )}
</div>

<div className="outbox">
  {range(numOfUnprocessedWidgets, total).map((itemNum) => {
    return (
      <motion.div
        layoutId={itemNum}
        key={itemNum}
        className="widget"
      />
    );
  })}
</div>
```

As a quick reminder, the `range` utility produces an array with numbers between a start and end position. If we only include 1 number, we start from 0:

```jsx
range(5);     // [0, 1, 2, 3, 4]
range(5, 10); // [5, 6, 7, 8, 9]
```

For more information, check out the [“Range Utility” lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/08-range-util) from earlier in the course.

Now, this implementation *mostly* works, but there are several quirks to be aware of / that you might run into.

First, we notice that the very first item isn't animating:

This is because the `layoutId` for that very first element is `0`. Motion ignores any falsy values passed to `layoutId`, and `0` is falsy, so it doesn't actually get set.

We want our `layoutId` values to be globally unique. They should never be as simple as plain numbers from 0 to 11! If we had two `WidgetProcessor` components, they'd interfere with each other. And with such a generic `layoutId`, I can imagine *totally different* components winding up with the same values, and producing some seriously janky results.

Instead, let's use the `useId` hook to come up with a unique ID, and combine it with the individual element number:

```jsx
const id = React.useId();

range(numOfUnprocessedWidgets).map(
  (itemNum) => {
    const layoutId = `${id}-${itemNum}`;

    return (
      <motion.div
        layoutId={layoutId}
        key={layoutId}
        className="widget"
      />
    );
  }
)
```

The `layoutId` will now be a value like `:r1:-0` instead of `0`, which is both a truthy value, and one guaranteed by React to be unique!

Another important issue to be aware of: we want to use the *same value* for `layoutId` and `key`. Even though the `key` doesn't have to be *globally* unique, strange things happen when the `key` and `layoutId` don't match.

Finally, if we want to move *multiple* items at once, we'll notice something kinda strange:

This happens because there's an implicit dependency between the 4 items that get transported. We need Motion to calculate them as a group, rather than individually.

We can fix this by wrapping everything up in a `LayoutGroup` element:

```jsx
import {
  LayoutGroup,
  motion,
} from 'motion/react';

function WidgetProcessor({ total }) {
  return (
    <LayoutGroup>
      {/* All the same stuff in here */}
    </LayoutGroup>
  );
}

export default WidgetProcessor;
```

I know I've spent a lot of time in these past couple of lessons talking about quirks and gotchas and edge-cases. I hope I'm not giving you the impression that Motion is a constant struggle! Once you get the hang of it, it's delightful to use.

Ultimately, we're going through this stuff *very quickly*, because I want to show you the really cool things we can do with it. But this stuff is advanced, and it'll take some time for you to build up an intuition.

Because this isn't a Motion course, I'm more focused on inspiring you / giving you a sense of what's possible. Hopefully, that serves as motivation for you to keep learning on your own!

> Video skipped.

In this video, we make good use out of our `range` utility function. As a reminder, you can learn more about it in the [“Range Utility” lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/08-range-util) from earlier in the course.

Here's the sandbox that holds the initial, un-animated version:

And here's a sandbox with the final fully-animated version:

```html
import React from 'react';
import { LayoutGroup, motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'react-feather';
import range from 'lodash.range';

import VisuallyHidden from './VisuallyHidden';

function WidgetProcessor({ total }) {
  const id = React.useId();

  const [
    numOfProcessedWidgets,
    setNumOfProcessedWidgets,
  ] = React.useState(0);

  const numOfUnprocessedWidgets =
    total - numOfProcessedWidgets;

  function handleProcessWidget() {
    if (numOfProcessedWidgets < total) {
      setNumOfProcessedWidgets(
        numOfProcessedWidgets + 4
      );
    }
  }

  function handleRevertWidget() {
    if (numOfProcessedWidgets > 0) {
      setNumOfProcessedWidgets(
        numOfProcessedWidgets - 4
      );
    }
  }

  return (
    <LayoutGroup>
      <div className="wrapper">
        <div className="inbox">
          {range(numOfUnprocessedWidgets).map(
            (itemNum) => {
              const layoutId = `${id}-${itemNum}`;
              return (
                <motion.div
                  layoutId={layoutId}
                  key={layoutId}
                  className="widget"
                />
              );
            }
          )}
        </div>

        <div className="actions">
          <button onClick={handleProcessWidget}>
            <VisuallyHidden>
              Process widget
            </VisuallyHidden>
            <ChevronDown />
          </button>
          <button onClick={handleRevertWidget}>
            <ChevronUp />
            <VisuallyHidden>
              Revert widget
            </VisuallyHidden>
          </button>
        </div>

        <div className="outbox">
          {range(numOfUnprocessedWidgets, total).map(
            (itemNum) => {
              const layoutId = `${id}-${itemNum}`;

              return (
                <motion.div
                  layoutId={layoutId}
                  key={layoutId}
                  className="widget"
                />
              );
            }
          )}
        </div>
      </div>
    </LayoutGroup>
  );
}

export default WidgetProcessor;
```

> Funky interrupts
>
> One thing you might notice is that things look a bit strange if we spam the button:
>
> This happens because the layout changes while the widgets are mid-transition. We're pulling the rug out from under them!
>
> Unfortunately, I don't really know how to make the animation smooth in situations like this. My suggestion would be to use a faster spring transition, or to temporarily disable the button after each click for a fraction of a second, to prevent the user from clicking so quickly.
