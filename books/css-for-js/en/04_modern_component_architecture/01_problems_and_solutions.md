# Problems and Solutions

Source: https://courses.joshwcomeau.com/css-for-js/03-components/01-intro

![Modern Component Architecture cover](../../images/04_modern_component_architecture_01_cover.png)

There are a few “Hard Problems” when it comes to CSS. One of the very hardest has to do with CSS' global nature: how do we structure large applications to avoid specificity wars and naming collisions? How do we identify which styles affect a given element?

As it turns out, this doesn't have to be a major pain point! With the right combination of tooling and methodology, these are solved problems.

Let's dig into this a bit:

> Video skipped.

> CSS Nesting
>
> In the video above, I mention that preprocessors like Sass allow us to nest styles like this:
>
> ```css
> .form {
>   border: 1px solid;
>
>   p {
>     color: red;
>   }
> }
> ```
>
> Since filming this video, browsers have been adding support for *native* CSS nesting. This means that this code is now valid CSS, without any preprocessing!
>
> As I write this update in December 2025, native CSS nesting is sitting around [85% browser support](https://caniuse.com/css-nesting) according to caniuse*. It’s been supported in all major browsers since late 2023, but there’s still a significant population using an older or more-niche browser. So, I’d say it’s still generally a good idea to use a tool that will convert nested styles into flat styles. Most of the libraries/frameworks/tools we explore in the next lesson will do this for us.

Can you look at a piece of markup and know what it'll look like, when it's rendered? Historically, this hasn't been possible. And similarly, when faced with a chunk of CSS, it was impossible to say which element(s) would be affected if we changed or removed it.

Let's talk about how we can answer these questions:

> Video skipped.

In this module and throughout the course, we'll use styled-components alongside React to cover CSS fundamentals in a modern context. I can't stress enough that these tools are just *vehicles* for the underlying knowledge: It's OK if you never plan on using styled-components or React, you'll still get a ton out of this module!

> Maintenance mode
>
> In March 2025, styled-components maintainer Evan Jacobs announced that [styled-components was entering “maintenance mode”](https://opencollective.com/styled-components/updates/thank-you).
>
> Initially, I assumed that the library would not receive any significant updates beyond bug fixes. In the year since, I’ve been pleasantly surprised; several improvements have been added to the library, including [support for React Server Components](https://styled-components.com/docs/advanced#react-server-components)!
>
> So, I would say even in 2026, styled-components is a viable choice. It continues to be popular, with [over 8 million downloads per week](https://npmx.dev/package/styled-components) on NPM.
>
> I should also note: we use styled-components in this course, but the course isn’t really *about* styled-components. That’s just the vehicle we use to cover CSS concepts.
>
> Even if you never plan on using a tool like styled-components, most of the lessons in this module are still relevant for you, since they cover core underlying concepts. And the lessons that are strictly about styled-components (eg. the [installation instructions](https://courses.joshwcomeau.com/css-for-js/03-components/04-setup)) have been marked as *Optional*, so feel free to skip them.

> Global and inherited styles
>
> In the video above, we talked about how it's good to have a strict boundary around our component, that all applied styles should be internal, and not the result of a style “leaking out” of another component.
>
> There are a couple exceptions, when styles won't be colocated within a component. Fortunately, this doesn't tend to cause major issues, but I'd be neglectful if I didn't mention them.
>

>
> First, to explain what the heck I'm talking about, consider this:
>
> ```jsx
> function App() {
>   return (
>     <div style={{ color: 'red' }}>
>       <Kid />
>     </div>
>   )
> }
>
> function Kid() {
>   return <p>Hello world</p>
> }
> ```
>
> The `Kid` component sets no styles, but it winds up with red text; this is because `color` happens to be an *inherited property*; all descendants will default to red text.
>
> This is technically a leak, but it's a pretty harmless one, for a few reasons:
>
> 1. Any style I set will overrule it, since the specificity of inherited styles is zero. If I explicitly set a property, I can have confidence that it will be applied. The authority still rests with the component.
> 2. Only a few CSS properties are inheritable, and they're almost exclusively related to typography. Layout properties like
>
>   padding
>
>   or
>
>   border
>
>   aren't inherited. And in general, typographic styles
>
>   should
>
>   be passed along; it would be really annoying to need to re-apply the current font color to every
>
>   <strong>
>
>   or
>
>   <em>
>
>   in a paragraph.
> 3. If we do inspect these elements in-browser, the devtools make it clear where these styles are coming from.
>
> In a couple lessons, we'll learn about how to set “global” styles with styled-components, and they follow the same idea: global styles are baseline defaults that are very low specificity, so they will always be overwritten by any explicitly-set styles.
