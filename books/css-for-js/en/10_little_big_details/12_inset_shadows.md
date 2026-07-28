# Inset Shadows

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/03.03-inset-shadows

There's one more nifty trick exclusive to `box-shadow`: we can use it to create inner shadows!

Inset shadows allow us to create the illusion that an element is *lower* than its surrounding environment. This can be a very useful tool!

One of my favourite tricks with inset shadows is to create a "moat", a thin canal around a child element:

In addition to the inset shadow on `.wrapper`, we also apply a shadow on the `.box` child. Aside from the fact that this second shadow isn't inset, the two shadows are identical. This completes the illusion.

> Why “overflow: hidden”?
>
> In the code sample above, we add `overflow: hidden` to the parent `.wrapper`. How come?
>

>
> If our shadows have a large blur radius, the child's shadow might spill out of the parent's content box. This spoils the illusion, since that wouldn't happen if there truly was a moat carved around it.
>
> If we increase the blur radius and color the shadow red, we can see this effect clearly:
>
> Visible overflow
>
> ![The moat example with a larger shadow and no overflow management](../../images/10_little_big_details_12_01_the_moat_example_with_a_larger_shadow_and_no_overflow_management.png)
>
> Hidden overflow
>
> ![The moat example with overflow hidden](../../images/10_little_big_details_12_02_the_moat_example_with_overflow_hidden.png)
