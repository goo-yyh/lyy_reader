# Prop Delegation

A wrapper component often consumes a few props of its own and passes the rest to another component or a native element. **Prop delegation** keeps that public API flexible without listing every possible forwarded prop by hand.

## Collecting and forwarding props

Consider a component that decides whether a banner should be visible:

```jsx
function VerifiedUserBanner({
  user,
  ...bannerProps
}) {
  if (
    !user ||
    user.registrationStatus !== 'verified'
  ) {
    return null;
  }

  return <Banner {...bannerProps} />;
}
```

The component owns `user`: it reads that prop to make a rendering decision. Every other prop is collected into the `bannerProps` object and delegated to `Banner`.

For example, this call:

```jsx
<VerifiedUserBanner
  user={currentUser}
  tone="success"
>
  Your account is ready.
</VerifiedUserBanner>
```

produces a `bannerProps` object equivalent to:

```js
{
  tone: 'success',
  children: 'Your account is ready.',
}
```

Spreading an object into JSX assigns each key as a prop:

```jsx
<Banner {...bannerProps} />

// Conceptually equivalent:
<Banner
  tone={bannerProps.tone}
  children={bannerProps.children}
/>
```

The rest property must be the final item in a destructuring pattern because it collects everything that remains:

```js
const {
  user,
  ...bannerProps
} = props;
```

## Building a stronger native control

Delegation is especially useful for components that enhance a native HTML element. A text field can add a visible label and generate a stable ID while preserving the input's full native API:

```jsx
function TextInput({
  id,
  label,
  ...inputProps
}) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        {...inputProps}
        id={appliedId}
      />
    </div>
  );
}
```

`TextInput` consumes `label` because it belongs to the wrapper. It also consumes `id` so the label's `htmlFor` and the input's `id` always use the same value. Props such as `required`, `name`, `autoComplete`, `aria-describedby`, event handlers, and `data-*` attributes pass through to the input.

The nullish-coalescing operator (`??`) uses the generated ID only when `id` is `null` or `undefined`. It does not silently replace some other explicitly supplied value.

The component can now be used much like a native input:

```jsx
function LoginForm() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  function handleSubmit(event) {
    event.preventDefault();
    authenticate({ email, password });
  }

  return (
    <form onSubmit={handleSubmit}>
      <TextInput
        label="Email"
        name="email"
        type="email"
        value={email}
        required
        autoComplete="email"
        data-testid="login-email"
        onChange={(event) => {
          setEmail(event.target.value);
        }}
      />
      <TextInput
        label="Password"
        name="password"
        type="password"
        value={password}
        required
        minLength={12}
        autoComplete="current-password"
        onChange={(event) => {
          setPassword(event.target.value);
        }}
      />
      <button type="submit">
        Sign in
      </button>
    </form>
  );
}
```

Native form validation, browser autofill, test selectors, and future input attributes work without changing `TextInput`.

## Define the delegation boundary

Delegating every unspecified prop is useful only when the destination is clear. A reliable wrapper separates its API into three groups:

1. **Wrapper props** are consumed and never reach the DOM, such as `label`, `tone`, or `layout`.
2. **Coordinated props** are handled explicitly because multiple elements depend on them, such as the label/input ID pair.
3. **Native props** are delegated to the underlying element.

Do not accidentally spread component-only props onto a DOM node. React may warn about unknown attributes, and implementation details can leak into the rendered HTML. Destructure those props first, translate them into the markup or styles they control, and delegate only the remaining native contract.

Spread order also determines which value wins when a delegated prop conflicts with an explicit one. The next lesson examines that design decision in detail.

## Typing a delegated wrapper

In TypeScript, React's element prop helpers can inherit the native input contract:

```tsx
type TextInputProps = {
  label: React.ReactNode;
} & React.ComponentPropsWithoutRef<'input'>;

function TextInput({
  id,
  label,
  ...inputProps
}: TextInputProps) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div className="text-input">
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        {...inputProps}
        id={appliedId}
      />
    </div>
  );
}
```

This version intentionally excludes a ref from the inherited props. A later lesson extends the pattern so consumers can also reach the underlying input.
