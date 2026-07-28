# Margin Collapse

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-margin-collapse-intro

Earlier, we talked about how margin is akin to "personal space". Let's suppose that we want to keep 6 feet* of personal space.

When we think about it, though, that 6 feet can be "shared". If each person has a 6-foot bubble, we don't actually need to be 12 feet away!

![An illustration of a bus shelter. A person stands waiting for the bus, wearing a winter coat. They have a circle showing their “personal space”.](../../images/02_rendering_logic_i_11_01_an_illustration_of_a_bus_shelter_a_person_stands_waiting_for_the_bus_wearing_a_winter_coat_they_have_a_circle_showing_their_personal_space.png)

![](../../images/02_rendering_logic_i_11_02_person_standing.png)

![](../../images/02_rendering_logic_i_11_03_person_walking.png)

Drag this fella

(Or focus him and press Left/Right)

![](../../images/02_rendering_logic_i_11_04_arrow_diagonal_2.png)

Margins work in a similar fashion—adjacent margins will sometimes "collapse", and overlap.

This can lead to some surprising behaviour. Let's explore an example.

> Video skipped.

If you'd like, you can [poke around with the same example](https://courses.joshwcomeau.com/demos/margin-collapse).
