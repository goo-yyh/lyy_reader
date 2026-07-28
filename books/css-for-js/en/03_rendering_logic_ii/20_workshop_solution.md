# Workshop Solution

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/20-character-workshop-solution

> Modernizing the workshops
>
> In December 2024, I updated many of the workshops to use Vite, a modern build tool for React applications. Previously, they used *create-react-app*, a tool which is no longer actively maintained. The solution videos on this page were filmed using the older version of this workshop.
>
> The solution code itself hasn’t changed, but you may notice some discrepancies between your local repository and the one shown in the videos. For example, some file extensions have been changed from `.js` to `.jsx`, because Vite doesn’t support using JSX inside `.js` files.
>
> Below each solution video, you’ll find a link to the solution code on Github. This code *has* been updated to use Vite, so please use this as the “source of truth” for all exercise solutions, rather than what you see in the videos.
>
> Apologies in advance for any confusion! If you spot any mistakes or have any questions, please let me know in [our community Discord](https://courses.joshwcomeau.com/css-for-js/00-introduction/03-community).

## Exercise 1: Footer link color

> Video skipped.

- View the code on Github

## Exercise 2: Layout

> Video skipped.

> Collapsed SVGs?
>
> If you try and code along with this video, you'll notice something interesting. About halfway through, your SVG will have a height of 0px, and will be completely invisible.
>
> **By the end of the video, everything is correct.** But, if you're halfway through the video and wondering why you're not getting the result you see in the video, read on for an explanation:
>

>
> About halfway through this video, I have the following code applied:
>
> ```html
> <style>
>   .characterWrapper {
>     position: fixed;
>     top: 15%;
>     left: 60%;
>     min-height: 500px;
>   }
>
>   .character {
>     height: 100%;
>   }
> </style>
>
> <div class="characterWrapper">
>   <svg class="character">
>     <!-- SVG stuff here -->
>   </svg>
> </div>
> ```
>
> If you try this in the browser today, the SVG will be 0px tall and invisible. It won't be ~250px tall, as it appears in the video.
>
> **Why is it 0px tall?** It actually makes perfect sense! As we learned [in the last module](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height), percentage-based heights can be funky.
>
> Let's think about it. The SVG, `.character`, has `height: 100%`. This means it should take up the full height of its parent. But, **this only works if the parent's height is known.**
>
> The parent, `.characterWrapper`, doesn't have a height set. It has `min-height: 500px`. At first glance, it's intuitive to think that this is sufficient, but it's not. What exactly does it mean for a child to be 100% of “at least 500px”?
>
> Remember, for most layout modes in CSS, height looks "down the tree". We need to know how large the children are, in order to calculate the size for the parent, since the parent will grow and shrink as-needed to contain its children.
>
> We know that `.characterWrapper` won't be less than 500px, but it can still be anywhere from 500px to infinity. This isn't a “known” value. And because it's not a known value, we fall into the infinite-loop trap: the child says "I want to be 100% of your height!", and the parent says "I want to be as large as you need!".
>
> When we run into infinite loops like this, `height: 100%` has no effect. It may as well not exist. And that's what we're seeing here: the parent, `.characterWrapper`, has a height of 500px. The child has no height at all, since `height: 100%` isn't valid.
>
> **How do we fix it?** We need `.characterWrapper` to have a known height. We can do this by giving it an explicit `height` instead of `min-height`.
>
> In the video, we solve this problem in another way. We add `bottom: 5%`. Because the parent has both a `top` and `bottom`, the height can be calculated! If we know how far the element is from both edges of the screen, we can calculate its height. And since the height is known, the child's `height: 100%` will work once more.
>
> So: by the end of the video, we have a solution that will work across all major browsers. The weird behaviour only affects the "half-solved" state in the middle of the video.
>
> **Why does it work for me, in the video?** My guess is that there was an edge-case bug concerning SVGs inside fixed-position parents, and that the bug has been fixed since then.

- View the code on Github

## Exercise 3: Overflow

> Video skipped.

- View the code on Github

> Improved accessibility
>
> To make this application accessible for folks who rely on a keyboard or screen reader, I chose to make each option a `<button>`, and to indicate the selected option with `aria-pressed`:
>
> ```jsx
> <button
>   {...delegated}
>   aria-pressed={isSelected}
>   className={styles.toggleButton}
>   style={{ backgroundColor: color }}
> >
>   <span className="visually-hidden">{label}</span>
>   {children}
> </button>
> ```
>
> A side-effect of this implementation is that it’s a bit tedious for keyboard users. Each option is its own `<button>`, which means users have to tab through each and every option. With more than 50 combined options, that’s a lot of tabbing to make it through the page!
>
> A better solution would be to use *radio buttons.* When a radio button is focused, the left/right arrow keys can be used to move between options, while the tab key skips between *sets* of radio buttons.
>
> Here’s a quick sketch of this alternative approach:
>
> ```html
> <style>
>   input[type="radio"] {
>     /*
>       Stretch the radio button
>       to cover the entire button:
>     */
>     position: absolute;
>     inset: 0;
>
>     /*
>       Remove all built-in styling
>       so that it doesn't look like
>       a radio button:
>     */
>     appearance: none;
>     -webkit-appearance: none;
>   }
>
>   /*
>     Add styling to make clear which
>     option is currently selected:
>   */
>   input:checked + label {
>     background: green;
>   }
> </style>
>
> <h2>Bodies</h2>
> <div class="button-row">
>   <div class="button-wrapper">
>     <input
>       type="radio"
>       name="body"
>       id="body-01"
>       value="01"
>     />
>     <label for="body-01">
>       <span class="visually-hidden">
>         body
>       </span>
>       01
>     </label>
>   </div>
>   <div class="button-wrapper">
>     <input
>       type="radio"
>       name="body"
>       id="body-02"
>       value="02"
>     />
>     <label for="body-02">
>       <span class="visually-hidden">
>         body
>       </span>
>       02
>     </label>
>   </div>
>   <div class="button-wrapper">
>     <input
>       type="radio"
>       name="body"
>       id="body-03"
>       value="03"
>     />
>     <label for="body-03">
>       <span class="visually-hidden">
>         body
>       </span>
>       03
>     </label>
>   </div>
> </div>
> <h2>Faces</h2>
> <div class="button-row">
>   <div class="button-wrapper">
>     <input
>       type="radio"
>       name="face"
>       id="face-01"
>       value="01"
>     />
>     <label for="face-01">
>       <span class="visually-hidden">
>         face
>       </span>
>       01
>     </label>
>   </div>
>   <div class="button-wrapper">
>     <input
>       type="radio"
>       name="face"
>       id="face-02"
>       value="02"
>     />
>     <label for="face-02">
>       <span class="visually-hidden">
>         face
>       </span>
>       02
>     </label>
>   </div>
>   <div class="button-wrapper">
>     <input
>       type="radio"
>       name="face"
>       id="face-03"
>       value="03"
>     />
>     <label for="face-03">
>       <span class="visually-hidden">
>         face
>       </span>
>       03
>     </label>
>   </div>
> </div>
> ```
>
> Using your keyboard, try to select various options. You should notice that the Tab key moves you between *groups*, and the left/right arrow keys allow you select specific options.
>
> (If you use Safari on macOS, you may need to [tweak a global setting](https://www.scottohara.me/blog/2014/10/03/link-tabbing-firefox-osx.html) to allow you to tab through radio buttons.)

## Exercise 4: Perspective

> Video skipped.

- View the code on Github

You can also [see all of the changes](https://github.com/css-for-js/character-creator-v2/compare/solution) for the solution on Github, for all exercises.

## Stretch goal quirk

Unfortunately, I don't have a solution for the stretch goal, but I *did* want to touch on something a bit funky that Discord member bjrmatos discovered: on mobile, a mysterious horizontal scrollbar appears!

We'll discuss weird horizontal scrollbars more in [Module 5](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/13-scrollburglars), but I think if you attempted the stretch goal and were stymied by this strange quirk, it's worth taking a quick detour.

I explain what's going on in this Video Archive video:

- Video Archive video: Mysterious Workshop Scrollburglar

## Onto a new module!

Congratulations on making it through Module 2! This module deals with some of the most complex mechanics in the language.

If you're still feeling a bit shaky when it comes to stacking contexts and the new layout modes, **it's OK!** We'll have plenty more opportunities in this course to practice these ideas 😄

If there are any concepts that still seem foggy to you, *bring it up on Discord!* Our community exists to help students like you push through the complex bits and develop a deeper understanding of CSS.
