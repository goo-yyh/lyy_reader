# Key Gotchas

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/07.01-key-gotchas

Video Summary

In the previous lesson, I shared my go-to solution for situations where our data doesn't come with a “built-in” ID: when the data is first created, I generate a unique value, and attach it to the data. Then, when I'm iterating through the data, I can use this value as the key.

You might be wondering, though: why am I going through all this trouble when there are simpler solutions available?

For example, I can use the array index as the key:

```jsx
<button>
  {stickers.map((sticker, index) => (
    <img
      key={index}
    />
  ))}
</button>
```

Or, maybe I can use an increasing counter, with `stickers.length`:

```jsx
<button
  onClick={(event) => {
    const stickerData = getSticker();
    const newSticker = {
      ...stickerData,
      x: event.clientX,
      y: event.clientY,
      id: stickers.length
    };
  }}
>
```

Both of these solutions will work in *this* case, but they won't work in *every* case. In other scenarios, these two alternatives will lead to significant performance problems. They can even lead to baffling, hard-to-understand UI bugs.

In this video, we dig into two scenarios where both of these solutions will cause problems. First, we look at a slight variant on the “Sticker” example, where I can right-click to delete stickers:

We also look at an “Invitee List” application:

Unfortunately, it's difficult to adequately summarize the problems with these two scenarios; I highly recommend watching (or re-watching) this video to see exactly what the problems are.

To quickly summarize:

- The problem with using the array index as the key is that we can never delete or re-order the indexes. If we remove the first item in the array, for example, React will actually delete the DOM nodes associated with the
  
  last
  
  item in the array, and will then have to do a bunch of work on all the other DOM nodes.
- The problem with using
  
  stickers.length
  
  is that it can lead to duplicate keys, if items can be deleted.

Keys are how React uniquely identifies each DOM node. If we tell React that a given DOM node is identified by `0` or `1`, React will change *that specific DOM node* on every render so that it matches the current UI.

Here are the Figma diagrams from the video:

![Diagram from Figma showing what happens when we use array indexes as keys. The final item is deleted, and each sticker is updated](../../images/02_state_21_01_diagram_from_figma_showing_what_happens_when_we_use_array_indexes_as_keys_the_fi.png)

![Diagram from Figma showing 6 stickers with ID 0, 1, 2, 3, 4, 4. The first sticker, the cactus, is opaque, signifying that it's been deleted](../../images/02_state_21_02_diagram_from_figma_showing_6_stickers_with_id_0_1_2_3_4_4_the_first_sticker_the.png)

> Video skipped.

Here are the two sandboxes from the videos above, with comments explaining some things that were glossed over in the video:

**Removable stickers:**

**Invitee List:**

```html
import React from 'react';

function App() {
  const [invitees, setInvitees] = React.useState([
    'J. Jonah Jameson',
    'Mary Jane',
    'Aunt May',
  ]);

  // NOTE: This form is incomplete. It should have:
  // • A <label> for each input
  // • A <form> tag, with submission behaviour
  //
  // I'm omitting them here because they're not
  // relevant to the problem at hand. Please don't
  // use this markup as a template for anything real 😅

  return (
    <>
      <h1>Invitees</h1>
      <ul>
        {invitees.map((item, index) => (
          <li key={index}>
            <input
              // the `defaultValue` attribute
              // allows us to initialize the input
              // to a particular value, without
              // binding the input to it. This
              // will produce an *uncontrolled*
              // input.
              defaultValue={invitees[index]}
            />
            <button
              onClick={() => {
                const nextInvitees = [...invitees];
                nextInvitees.splice(index, 1);
                
                setInvitees(nextInvitees);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
```

> Bending the rules
>
> In this lesson, we saw some examples of how using the array index as the `key` can lead to trouble. I mention at the end of the video that you can avoid all of these problems by following the “generate a random value” strategy I shared in the previous lesson.
>
> But, do we *always* need to do this? Or is it sometimes OK to use the array index as the key?
>
> *Technically*, it is safe to use the array index as the key if the order stays 100% consistent. If the items never change position, there won't be any issues.
>
> **But here's the thing: it's not always obvious when the order changes.** There are *lots* of situations that can lead to problems. Here's an incomplete list:
>
> - Deleting items.
> - Adding new items to the start/middle of the array.
> - Changing the way the items are sorted (eg. ascending
>
>   →
>
>   descending).
> - Filtering the items to show/hide certain elements.
>
> There have been times where I *thought* it was safe to use the array index as the key, and I turned out to be wrong. 😬
>
> Eventually, I reached a point where I got really comfortable with this stuff, and *these* days, I do occasionally use the array index as the key, when I'm 100% confident that it won't cause any problems (and I'm feeling a bit lazy 😅).
>
> But until you reach that level of comfort, I'd recommend *always* taking a couple of extra minutes and doing things the right way, generating a truly unique value for each element in the array. It's a bit more work upfront, but it can avoid a *lot* of confusion down the road.
