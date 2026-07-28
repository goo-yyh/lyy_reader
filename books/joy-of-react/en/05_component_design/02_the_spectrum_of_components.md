# The Spectrum of Components

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/01-spectrum-of-components

So, here's an implementation of a `<Banner />` component, meant to show the user a message:

Take a few moments to consider this component, and how it's structured. What do you think about it?

Let's discuss.

Video Summary

This code doesn't have any bugs, any errors... it isn't even deviating from the “best practices” we've seen throughout the first few modules of this course. There's nothing explicitly *wrong* with it, but there is a bit of a missed opportunity.

I'd like to introduce you to the **spectrum of components.**

![Horizontal gradient showinga spectrum of components. Described below](../../images/05_component_design_02_01_horizontal_gradient_showinga_spectrum_of_components_described_below.svg)

On the left end of this spectrum, we have our generic, low-level, reusable LEGO brick components, things like `<Button>` and `<Modal>`. As we move up the spectrum, we get components like `<SearchIconButton>` and `<LoginForm>`. At the far end, our highest-level component is `<App>`.

The further we move along this spectrum, the more and more "tied in" the components get to our application. For `<LoginForm>`, for example, we need to know quite a bit about our user model: do users use email addresses or usernames to log in? For `<UserProfileCard>`, we need to know if users have an avatar, and if so, what size it is.

Every component should have a clear spot on this spectrum. It should be clear if our component is a low-level LEGO brick, a high-level application-specific view, or something in-between.

Now, looking again at the code from above, we have a `Banner` component... But where should we put it?

On the one hand, `<Banner>` seems like a low-level thing, something we might find in a component library. So maybe it should go on the left end?

But, we also have some business logic stuff in this component: we check and see if we have a user, if that user's `registrationStatus` property is equal to the string `"unverified"`. That's not typically something we'd find in a low-level LEGO brick!

As a result, this component sorta “stretches out” along the spectrum:

![Same image, showing the <Banner> component stretching from the left edge of the spectrum to the center](../../images/05_component_design_02_02_same_image_showing_the_banner_component_stretching_from_the_left_edge_of_the_spe.svg)

We'll talk about why I think this is a bad thing shortly, but first, let me show you how I would structure this `<Banner>` component:

```jsx
function Banner({ type, children }) {
  const backgroundColor =
    type === 'success'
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

export function LoggedInBanner({
  type,
  user,
  children,
}) {
  if (
    !user ||
    user.registrationStatus === 'unverified'
  ) {
    return null;
  }

  return <Banner type={type}>{children}</Banner>;
}

export default Banner;
```

We've now split the responsibilities up into 2 components:

- Banner
  
  , a low-level LEGO brick that deals with the UI concerns, showing a banner
- LoggedInBanner
  
  , a mid-level component that checks whether the user is verified, and renders a
  
  Banner
  
  if so.

We're *composing* the `Banner` component, passing along the relevant components.

Here's what this looks like:

![Same image, showing a <Banner> component on the left, and a <LoggedInBanner> component in the middle](../../images/05_component_design_02_03_same_image_showing_a_banner_component_on_the_left_and_a_loggedinbanner_component.svg)

In terms of the benefits, there are two big ones.

The first is flexibility. Now we have these two separate components, and we can use them in different scenarios. If we need a generic banner to show all the time, we can use `<Banner>`. If we want a banner that only shows for logged-in users, we can use `<LoggedInBanner>`.

The second benefit, and honestly the more important one, is that it allows us to keep things simple even as our application grows in size and scale.

I used to work at Khan Academy, which was one of the first organizations outside of Facebook to really adopt React. It was 7-8 years old, with 30-40 developers working on it, and things got *complex*.

We would have components that *seemed* low-level, like banners or buttons, that would have 600+ lines of code. Absolutely full of business logic and special conditions and edge-cases. Every time the product team had a new requirement, we'd cram it all in the same component. It got overwhelming.

With this new model, we would keep spinning off new variations as product requirements come up.

Let's suppose we're having a Black Friday sale. Rather than adding a bunch of logic to the `<Banner>` component, we could create a `<BlackFridaySaleBanner>`:

```jsx
function BlackFridaySaleBanner({ saleStartDate, saleEndDate }) {
  // Check to see if the banner should be shown
  const now = new Date();
  if (now < saleStartDate || now > saleEndDate) {
    return null;
  }

  // Hardcode the type and children
  return (
    <Banner type="success">
      We're having a Black Friday sale! Get 50% off selected products.
    </Banner>
  );
}
```

All of these higher-level "spinoffs" still use the same underlying `<Banner>` component. That way, if we have a design update (eg. tweaked padding, new colors), all of these spinoffs will automatically be updated as well.

I first learned of this mental model back in 2016, and it's really changed how I build React applications. I feel like I can keep things simple even as the product grows, which is a really rare feeling in software development!

> Video skipped.

> Small correction
>
> In the video above, I discuss a hypothetical `BlackFridaySaleBanner`. This hypothetical component took `type` and `children` as props.
>
> Thinking about it more, though, this component probably *wouldn't* need these props, since a Black Friday sale banner should always have the same type, and probably the same content.

Here's the final code from the video:

```html
import React from 'react';

import styles from './Banner.module.css';

function Banner({ type, children }) {
  const backgroundColor =
    type === 'success'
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

export function LoggedInBanner({
  type,
  user,
  children,
}) {
  if (
    !user ||
    user.registrationStatus === 'unverified'
  ) {
    return null;
  }
  
  return <Banner type={type}>{children}</Banner>;
}

export default Banner;
```

> Atomic Design
>
> Several students have asked how this concept compares to [Atomic Design](https://bradfrost.com/blog/post/atomic-web-design/).
>
> If you’re not familiar, the core idea with Atomic Design is that our UI is broken into 5 levels:
>
> ![The progression of atomic design: atoms to molecules to organiams to templates to pages](../../images/05_component_design_02_04_the_progression_of_atomic_design_atoms_to_molecules_to_organiams_to_templates_to.png)
>
> (Image courtesy of Brad Frost, from the [Atomic Design homepage](https://bradfrost.com/blog/post/atomic-web-design/).)
>
> Conceptually, it's quite similar; “atoms” are the super-reusable primitives like `<Button>` or `<Slider>`. Atoms are combined into molecules, which are a bit less reusable (eg. maybe a `<Modal>` which uses a `<Button>` internally). On the other end, “pages” are the sum collection of everything rendered for a given route.
>
> The main difference: my “Spectrum of Components” idea doesn't have discrete groups. It's a fluid spectrum.
>
> The problem with the real world is that it’s messy. In simple cases, it's easy to categorize them: `<Button>` is an atom, `<CheckoutPage>` is a page. But in practice, things are a lot more ambiguous. Two different developers might look at the same component and disagree about how it should be categorized.
>
> The reason I prefer a fluid spectrum is that there aren’t rigid categories that we need to fit our components within, and so there's less opportunities for debate about which side of the line a component falls on. It's a bit more forgiving, while still giving us a helpful mental model we can use to see if our components are well-structured.
>
> This becomes especially relevant when it comes to file/directory structure. I prefer to keep all of my components in a flat `components` directory. With Atomic Design, some teams try to organize their components by type (`/components/atoms`, `/components/molecules`, etc). This, in my opinion, is a bad idea; it means that developers will burn calories and waste time trying to figure out which box each component fits into. Counter-intuitively, this can make components *harder* to find, since different developers on the same team have their own ideas about where each component belongs.
>
> But yeah, that’s just my experience! Your mileage may vary.

> Additional resources
>
> A few years ago, Facebook developer Cheng Lou gave a talk at React Europe, [“On the Spectrum of Abstraction”](https://www.youtube.com/watch?v=mVVNJKv9esE). It's a difficult talk to understand; Cheng has a computer science background, and it shows. I had to watch it several times to really get a handle on what he's saying. But it's a mindblowing talk, full of really interesting insights.
