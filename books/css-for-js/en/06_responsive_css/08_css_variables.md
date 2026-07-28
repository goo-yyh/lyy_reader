# CSS Variables

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/08-css-variables

CSS variables are one of the most exciting developments to come to CSS of all time. They're **incredibly powerful**, and they unlock lots of really effective workflows.

We've already seen them briefly, but in this lesson we'll go deeper, to understand exactly what they are, how they work, and why they're so great.

## Custom properties

The first thing to understand about CSS variables is that they function exactly like *properties* (like `display`, `color`, etc). We aren't setting a variable, we're creating a brand-new property:

```css
strong {
  display: block;
  color: red;
  --favorite-food: tomato;
  --temperature: 18deg;
}
```

Custom properties always start with two dashes (`--`), to differentiate them from built-in properties.

Custom properties are also inheritable, just like `color` or `font-size`. Inspect the anchor tag in your devtools to see what I mean:

The anchor inherits both the font-size *and* our custom `--favorite-food` property:

![A screenshot showing the two properties inherited from main on the anchor tag](../../images/06_responsive_css_08_01_a_screenshot_showing_the_two_properties_inherited_from_main_on_the_anchor_tag.png)

Of course, `--favorite-food` doesn't have any effect on its own; the CSS rendering engine doesn't make use of that property. But we can access its value using the `var` function:

```html
<style>
  main {
    font-size: 2rem;
    --favorite-food: tomato;
  }

  a {
    padding: 32px;
    background-color: var(--favorite-food);
  }
</style>

<main>
  <section>
    <a>Hello World</a>
  </section>
</main>
```

(I'm being a bit cheeky here; `tomato` is one of the [140 named HTML colors](https://htmlcolorcodes.com/color-names/). Most foods don't actually work as colors.)

## Not global

A common misconception is that CSS variables are "global". When we attach a CSS variable to an element, it's only available to that element and its children:

```html
<style>
  a {
    --color: red;
  }

  main {
    color: var(--color);
  }
</style>

<main>
  <section>
    <a>Hello World</a>
  </section>
</main>
```

The variable `--color` is only available to the `a` and its children. When `main` tries to use it, it has no effect, since that property was defined lower in the tree.

It's similar to scopes in JavaScript:

```js
function main() {
  console.log(color); // Not defined

  function section() {
    function a() {
      let color = 'red';
    }
  }
}
```

The reason for this misconception, I believe, is that CSS variables are often hung on `:root`:

```css
:root {
  --color-primary: red;
  --color-secondary: green;
  --color-tertiary: blue;
}
```

`:root` is an alias for the `html` tag, the “root” of the HTML document. By attaching our CSS variables to the top-level element, they're inherited through the entire DOM tree.

But we can attach CSS variables to *any* selector! It doesn't *have* to be the root `html` tag. I frequently use CSS variables lower down in the tree. We'll see an example of this shortly.

> Disabling inheritance
>
> By default, all CSS variables are inheritable. This is why CSS variables hung on `:root` are available globally.
>
> But what if we *only* want our CSS variable's value to only be available to the element in question, not any of its children?
>

>
> An exciting new API makes this possible. Here's what it looks like:
>
> `@property` allows us to configure a specific variable. In this case, we're specifying that `--text-color` holds a color value that defaults to black, and that it doesn't inherit.
>
> If you're viewing this in a supported browser, you'll notice that the first line is coloured pink, but the second line is black:
>
> ![the two text lines from the above snippet. The first line is pink, the second is black.](../../images/06_responsive_css_08_02_the_two_text_lines_from_the_above_snippet_the_first_line_is_pink_the_second_is_black.png)
>
> This feature is available in Chrome, Safari, and Edge, and it's coming soon to Firefox! You can see up-to-date support information [on caniuse](https://caniuse.com/mdn-css_at-rules_property).

## Default values

Our `var` function takes two arguments. The second argument is a default value:

```css
.btn {
  padding: var(--inner-spacing, 16px);
}
```

If our `.btn` element or one of its ancestors assigns a value to the `--inner-spacing` property, that value will be used. Otherwise, it'll use a fallback of 16px.

## Reactive properties

If you've used a CSS preprocessor like Sass or Less, you might be thinking *“So what? We've had variables in preprocessors for years!"*.

The big difference is that CSS preprocessors can only be used to generate *initial* values. A `.scss` file will get compiled into a `.css` file, and the variables are resolved during that process, before the code ever runs in the browser.

**With CSS variables, however, the variable exists in the browser.** This means we can dynamically change its value with JavaScript.

Check this out:

```html
<style>
  button {
    font-size: var(--inflated-size);
  }
</style>

<button>Click me</button>

<script language="javascript">
  let fontSize = 1;
  const button = document.querySelector('button');
  
  button.addEventListener('click', () => {
    fontSize += 0.25;
    button.style.setProperty(
      '--inflated-size',
      fontSize + 'rem'
    );
  });
</script>
```

CSS variables are *reactive*—when their value changes, any properties that reference that value also change. In this case, clicking the button causes us to update the value for `--inflated-size`, which automatically updates the button's `font-size` property.

Being able to mutate variables from within JS opens lots of exciting doors.

## With JS frameworks

CSS variables go hand-in-hand with JS frameworks.

Here's a quick example with React and styled-components:

```html
import styled from 'styled-components';

function ConfirmationMessage({ status, children }) {
  return (
    <Wrapper
      style={{
        '--main-color': status === 'success'
          ? 'green'
          : 'red'
      }}
    >
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.p`
  font-weight: 500;
  background: white;
  padding: 32px;
  border-radius: 2px;
  color: var(--main-color);

  @media (min-width: 500px) {
    border-left: 2px solid var(--main-color);
  }
`;

const App = () => (
  <ConfirmationMessage status="error">
    Something has exploded
  </ConfirmationMessage>
);

export default App;
```

In this example, we assign a new CSS custom property called `--main-color` to a derived value based on the `status` prop. Like any other CSS declaration, it can be set in an inline style.

Inside the `Wrapper` style definition, we access that value and assign it to the `color` property.

As we learned about [earlier in the course](https://courses.joshwcomeau.com/css-for-js/03-components/08-dynamic-styles), styled-components has its own built-in solution for dynamic styles, but I prefer to use platform features whenever possible. The skills I learn with CSS variables will work with *any* tool or framework.

(That said, styled-components' interpolation syntax is more powerful, and can do things not possible with CSS variables. For example, we can interpolate in a whole chunk of CSS based on a condition, or dynamically create media queries. So it's worth knowing about both strategies, if you work with styled-components!)

## Responsive values

We can use the fact that CSS variables are reactive to our advantage when it comes to responsive design.

As an example, let's look at interactive mobile UI elements like buttons or inputs.

As we saw earlier, our fingers aren't particularly precise instruments when it comes to tapping on things (it's a *coarse* pointer, in official terms). We've all experienced the frustration of trying to tap on a super-tiny checkbox, and not being able to hit it.

In [Apple's Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/ios/visual-design/adaptivity-and-layout/), they recommend a minimum tap size of 44×44px.

Our CSS for a button might therefore look something like this:

```jsx
const FancyButton = styled.button`
  /* Other styles omitted for brevity */

  @media (pointer: coarse) {
    min-height: 44px;
  }
`;
```

This works well enough, but in reality, we'll have many other components that need to implement the same thing! Maybe a `TextInput` component as well, with a default min-height:

```jsx
const TextInput = styled.input`
  /* Other styles omitted for brevity */
  min-height: 32px;

  @media (pointer: coarse) {
    min-height: 44px;
  }
`;
```

We can use CSS variables here to make our life a bit easier.

First, let's define a new global CSS variable, `--min-tap-height`:

```jsx
const GlobalStyles = createGlobalStyle`
  @media (pointer: coarse) {
    html {
      --min-tap-height: 44px;
    }
  }
`;
```

*We only define this variable for folks with a coarse pointer.* We'll leave the variable undefined for everyone else.

Then, we can use this property inside our styled-components:

```jsx
const FancyButton = styled.button`
  min-height: var(--min-tap-height);
`;

const TextInput = styled.input`
  min-height: var(--min-tap-height, 32px);
`;
```

If the user is using a mouse or other “fine” pointer, `--min-tap-height` will never be set. `FancyButton` won't have a `min-height`, and `TextInput` will fall back to the default value of 32px.

But, if the user is using a finger or similarly “coarse” pointer, `--min-tap-height` will be set to `44px`, and that value will be used in both components.

This is a really handy trick, since it means we aren't saddling individual components with any media queries / responsive logic. At the same time, individual components are still able to set default `min-height` values using the fallback syntax.

> Tap target trickery
>
> In some cases, we may want to be a bit more subtle with our tap target sizes. In Module 9, we'll learn [an alternative way](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/06-mobile-ux#increasing-target-sizes) to increase tap target sizes without affecting the design.

## Exercise

### Stacked cards

This UI features a stacked set of cards. Depending on the viewport size, we want to apply different styles:

As it stands, we're solving this problem by setting new values for `padding`, `gap`, and `border-radius` inside media queries. For example, here's how we're changing `padding` on `main`:

```css
main {
  padding: 8px;
}

@media (min-width: 350px) {
  main {
    padding: 16px;
  }
}

@media (min-width: 500px) {
  main {
    padding: 32px;
  }
}
```

Your mission in this exercise is to see if you can simplify the CSS a bit by using CSS variables.

**Acceptance Criteria:**

- A CSS variable should hold the spacing value, so that the amount of
  
  padding
  
  /
  
  gap
  
  /
  
  border-radius
  
  can be changed by editing a single value.
- The media queries should not directly change
  
  padding
  
  /
  
  gap
  
  /
  
  border-radius
  
  .

```html
<style>
  main {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 8px;
  }
  article {
    border-radius: 8px;
    padding: 8px;
  }

  @media (min-width: 350px) {
    main {
      gap: 16px;
      padding: 16px;
    }
    article {
      border-radius: 16px;
      padding: 16px;
    }
  }

  @media (min-width: 500px) {
    main {
      gap: 32px;
      padding: 32px;
    }
    article {
      border-radius: 32px;
      padding: 32px;
    }
  }
</style>

<main>
  <article>Card 1</article>
  <article>Card 2</article>
  <article>Card 3</article>
</main>
```

**Solution:**

> Video skipped.
