# The Spectrum of Components

Components range from generic primitives to application-specific views:

![Horizontal gradient showing a spectrum of components](../../images/05_component_design_02_01_horizontal_gradient_showinga_spectrum_of_components_described_below.svg)

At the low-level end are reusable building blocks such as `Button`, `Banner`, and `Modal`. They understand visual variants, interaction behavior, and accessibility, but they do not know the application's user model or sales rules.

At the high-level end are components such as `LoginForm`, `AccountPage`, and `CheckoutSummary`. They know the product's data and workflows, and they compose lower-level components to render them.

Components in the middle adapt generic building blocks to a feature or domain. Every component should have a reasonably clear position on this spectrum.

## A component stretched across the spectrum

This component mixes a generic banner implementation with an account rule:

```jsx
function VerifiedUserBanner({ user, tone, children }) {
  if (
    !user ||
    user.registrationStatus !== 'verified'
  ) {
    return null;
  }

  const backgroundColor =
    tone === 'success'
      ? 'var(--color-success)'
      : 'var(--color-error)';

  return (
    <div
      className={styles.banner}
      style={{ backgroundColor }}
    >
      {children}
    </div>
  );
}
```

Its styling could be useful anywhere, but its visibility depends on an application-specific `registrationStatus` field. The component spans two abstraction levels:

![The Banner responsibility stretching from the primitive end toward application logic](../../images/05_component_design_02_02_same_image_showing_the_banner_component_stretching_from_the_left_edge_of_the_spe.svg)

This is not automatically a bug. It becomes costly when every new business condition is added to the same low-level component. The generic API grows, unrelated rules interact, and changing a visual primitive becomes risky.

## Split responsibilities, then compose

Separate the visual primitive from the account rule:

```jsx
function Banner({ tone = 'info', children }) {
  const backgroundColor =
    tone === 'success'
      ? 'var(--color-success)'
      : tone === 'error'
        ? 'var(--color-error)'
        : 'var(--color-info)';

  return (
    <div
      className={styles.banner}
      style={{ backgroundColor }}
    >
      {children}
    </div>
  );
}

export function VerifiedUserBanner({
  user,
  tone,
  children,
}) {
  if (
    !user ||
    user.registrationStatus !== 'verified'
  ) {
    return null;
  }

  return (
    <Banner tone={tone}>
      {children}
    </Banner>
  );
}

export default Banner;
```

`Banner` now owns presentation. `VerifiedUserBanner` owns the product rule and composes `Banner`:

![A Banner primitive and a VerifiedUserBanner feature component at different points on the spectrum](../../images/05_component_design_02_03_same_image_showing_a_banner_component_on_the_left_and_a_loggedinbanner_component.svg)

This split provides:

- **Reuse:** `Banner` can render messages that have nothing to do with accounts.
- **Local reasoning:** each component has one level of knowledge.
- **Safer change:** visual updates flow through every composed variant, while a business-rule change remains local.
- **Focused tests:** the primitive can be tested for rendering and semantics; the adapter can be tested for visibility rules.

## Create feature-specific adapters

New product requirements should usually create new compositions instead of new switches inside the primitive:

```jsx
function SaleBanner({ isActive }) {
  if (!isActive) {
    return null;
  }

  return (
    <Banner tone="success">
      Selected products are 50% off today.
    </Banner>
  );
}
```

The owner decides how `isActive` is calculated—from server data, a timer, or feature configuration. `SaleBanner` translates that domain decision into a visual primitive.

Do not split components merely to make every function short. Split when responsibilities change abstraction level, when a concept deserves its own name, or when independent reuse and testing become valuable.
