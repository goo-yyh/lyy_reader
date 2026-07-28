# Exercises

## Icon Buttons

Build an `IconButton` component using the maintained [`lucide-react`](https://lucide.dev/guide/react) package.

A Lucide icon is a regular React component:

```jsx
import { Award } from 'lucide-react';

<Award size={32} />
```

### Acceptance criteria

- The caller can pass any icon as a React element.
- `IconButton` renders that element in the icon slot and renders its children as the visible label.
- Because the visible text already names the button, the icon is decorative and should be hidden from assistive technology.
- The button uses `type="button"` so it does not accidentally submit a surrounding form.

### Solution

```jsx
// App.js
import React from 'react';
import { Frown } from 'lucide-react';

import IconButton from './IconButton';

function App() {
  return (
    <IconButton
      icon={<Frown aria-hidden="true" focusable="false" />}
    >
      Rate Our Product
    </IconButton>
  );
}

export default App;
```

```jsx
// IconButton.js
import React from 'react';

import styles from './IconButton.module.css';

function IconButton({ icon, children }) {
  return (
    <button type="button" className={styles.wrapper}>
      <span className={styles.iconWrapper}>
        {icon}
      </span>
      <span className={styles.childrenWrapper}>
        {children}
      </span>
    </button>
  );
}

export default IconButton;
```

Lucide is a maintained continuation of the Feather visual style and exports each icon as a tree-shakable component. [Phosphor Icons](https://phosphoricons.com/) is another maintained option with multiple weights and fill styles. Whichever library you choose, verify whether an icon is decorative or meaningful:

- If visible text already communicates the button's purpose, hide the icon with `aria-hidden`.
- If an icon-only button has no visible text, the **button** still needs an accessible name, such as `aria-label="Close"`.

## Stretch goal: let `IconButton` control the icon

Passing a finished element gives the caller complete control:

```jsx
<IconButton
  icon={
    <Frown size={128} />
  }
>
  Rate Our Product
</IconButton>
```

![An IconButton with an oversized icon](../../images/05_component_design_15_01_our_iconbutton_but_with_a_huge_icon.png)

That flexibility can conflict with a design system. Suppose every icon button should use a 20-pixel icon with a `strokeWidth` of `1.5`:

```jsx
<IconButton
  icon={
    <Frown strokeWidth={1.5} />
  }
>
  Rate Our Product
</IconButton>
```

Before:

![Icon button with thick icon lines](../../images/05_component_design_15_02_icon_button_with_thick_icon_lines.png)

After:

![Icon button with thinner icon lines](../../images/05_component_design_15_03_icon_button_with_normal_icon_lines.png)

It is fragile to require every caller to remember these props.

### Acceptance criteria

- `IconButton` still receives the icon from its caller. It should not import every possible icon itself.
- `IconButton` owns the props applied to the icon.
- The icon remains decorative because the button has a visible label.

### Recommended solution: pass the component type

Pass the icon **component**, rather than an already-created element:

```jsx
// App.js
import React from 'react';
import {
  Award,
  Frown,
  CircleX,
} from 'lucide-react';

import IconButton from './IconButton';

function App() {
  return (
    <>
      <IconButton icon={Award}>
        Collect Award
      </IconButton>
      <IconButton icon={Frown}>
        Rate Our Product
      </IconButton>
      <IconButton icon={CircleX}>
        Dismiss
      </IconButton>
    </>
  );
}

export default App;
```

Rename the `icon` prop to `Icon` while destructuring it, then render it like any other component:

```jsx
// IconButton.js
import React from 'react';

import styles from './IconButton.module.css';

function IconButton({ icon: Icon, children }) {
  return (
    <button type="button" className={styles.wrapper}>
      <span className={styles.iconWrapper}>
        <Icon
          aria-hidden="true"
          focusable="false"
          size={20}
          strokeWidth={1.5}
        />
      </span>
      <span className={styles.childrenWrapper}>
        {children}
      </span>
    </button>
  );
}

export default IconButton;
```

This keeps the choice of icon at the call site while centralizing its visual and accessibility props.

### Why not clone the element?

`React.cloneElement` can override props on a supplied element:

```jsx
const clonedIcon = React.cloneElement(icon, {
  'aria-hidden': true,
  focusable: false,
  size: 20,
  strokeWidth: 1.5,
});
```

The API still works, but React documents `cloneElement` as uncommon and potentially fragile because it obscures where props come from. Passing the component type is more explicit for this use case. See the official [`cloneElement` guidance](https://react.dev/reference/react/cloneElement).

## Why not select icons by string?

Another possible API is:

```jsx
<IconButton icon="award">
  Collect Reward
</IconButton>
```

It can be implemented with a map:

```jsx
import {
  Award,
  Camera,
  Frown,
} from 'lucide-react';

const ICON_MAP = {
  award: Award,
  camera: Camera,
  frown: Frown,
};

function IconButton({ icon, children }) {
  const Icon = ICON_MAP[icon];

  return (
    <button type="button">
      <Icon aria-hidden="true" size={20} />
      <span>{children}</span>
    </button>
  );
}
```

This is reasonable for a deliberately small, fixed icon vocabulary. At larger scales, a central map couples the button to every supported icon and can make ownership, type safety, and bundle composition harder to understand. Passing a statically imported component keeps the dependency explicit at each call site and allows normal tree shaking to include only imported icons.
