# Margin Collapse

Margin is often described as a box's “personal space”. Two people who each request the same amount of personal space do not necessarily need twice that distance between them; their protected areas can overlap.

![A person waiting at a bus shelter with a circle showing personal space.](../../images/02_rendering_logic_i_11_01_an_illustration_of_a_bus_shelter_a_person_stands_waiting_for_the_bus_wearing_a_winter_coat_they_have_a_circle_showing_their_personal_space.png)

Some block-axis margins behave similarly. Under the right conditions, adjacent margins **collapse** into one shared margin instead of adding together.

```html
<style>
  p {
    margin-block: 24px;
  }
</style>

<p>Paragraph one</p>
<p>Paragraph two</p>
```

The first paragraph asks for 24px after itself, and the second asks for 24px before itself. In ordinary block layout, those margins collapse, so the paragraphs are 24px apart—not 48px.

The declarations have not changed. Developer tools still report both 24px margins. Their margin areas simply occupy the same region during layout.

This behavior supports document rhythm. A heading, paragraph, and list can each declare the space they need without every neighboring pair automatically doubling the gap.

Margin collapse is narrow and conditional:

- It concerns adjoining block-axis margins in block layout.
- Inline-axis margins do not collapse.
- Flex and grid item margins do not collapse.
- Padding and borders never collapse.
- Parent–child and empty-block cases can join more than two margins into one collapsed set.

That last point causes most surprises. A child's margin can sometimes collapse through its parent, making it look as if the margin moved outside the parent. The next article defines exactly when this happens and how a block formatting context stops it.

For now, keep one mental model: **collapsing margins share space; they do not sum**. Then inspect the formatting context and the material separating the boxes.
