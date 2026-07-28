# Accessibility

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/04.01-color-accessibility

When using color in our user interfaces, there are two questions we need to ask ourselves:

1. Is there enough contrast between the text/UI and background?
2. Can folks who are color-blind understand this UI?

Let's look at each in turn.

## Color contrast

In order for text to be legible, it needs to have a significant amount of contrast between it and its background.

For example, very few of us will be able to read this text comfortably:

Secret text!

That's an obvious example of text with not enough contrast, but how about this one?

Not-so-secret text?

Depending on your eyesight and color perception, you may or may not be able to read it clearly. But enough people struggle with it that this is considered an accessibility violation.

There is a standardized way of checking contrast levels: the **WCAG contrast ratios.**

This is a mathematical formula that accepts two colors, and spits out a number. The bigger the number, the greater the contrast:

Aa

1.21

Aa

2.21

Aa

2.99

Aa

5.89

Aa

14.87

Aa

21.00

The scale ranges from 1 (zero contrast) to 21 (maximum contrast).

What's the minimum acceptable number? Well, there are two factors to consider:

1. How big is the text? Large text (eg. headings) is allowed to have lower contrast ratios than normal text (eg. paragraphs).
2. What level of support are you aiming for? There are AA and AAA guidelines. AAA is more strict. Companies generally settle on AA, though this should be thought of as a bare minimum.

Here are the minimum acceptable contrast ratios:

|  | Normal text | Large text |
| --- | --- | --- |
| AA | 4.5 | 3 |
| AAA | 7 | 4.5 |

You can check the color contrast for any two colors using this handy tool: [Color Review](https://color.review/):

If your selected color has insufficient contrast, this tool shows you visually where the thresholds are by drawing lines over the color picker, so you can pick a new value with higher contrast.

Chrome also expose this number while hovering using the element selector:

In my experience, this tooltip works about 75% of the time. Sometimes, it isn't able to decipher what the background color is. When it fails, you can use the [Contrast Checker](https://webaim.org/resources/contrastchecker/) tool instead.

### Color-picking

Once you have the text and background color, you can plug it into a calculator. But what if it isn't clear what the colors are?

For example, if text is in front of an image:

![vibrant red strawberries in baskets](../../images/10_little_big_details_16_01_vibrant_red_strawberries_in_baskets.jpg)

Fresh Strawberries Now Available!

What hex code represents the photo of strawberries??

We'll need to sample some colors to see what the contrast is like. You can find [color picker browser extensions](https://chrome.google.com/webstore/detail/colorpick-eyedropper/ohcpnigalekghcmgcdcenkpelffpdolg?hl=en) that will let you infer the color of any pixel on the page:

![Strawberry photo with a color picker overlay](../../images/10_little_big_details_16_02_strawberry_photo_with_a_color_picker_overlay.png)

Try and find "low-contrast" parts of the photo to check. In this case, my biggest concern is the light glare on the strawberries, like this:

![Strawberry photo with a color picker overlay](../../images/10_little_big_details_16_03_strawberry_photo_with_a_color_picker_overlay.png)

Plugging it into the calculator, I see that `#78717C` has a 4.71 contrast ratio with the white text. That's pretty close to the 4.5 limit, and given how "busy" the background is, I'd probably try and shoot for at least a 6 or 7. Something like this:

![vibrant red strawberries in baskets](../../images/10_little_big_details_16_04_vibrant_red_strawberries_in_baskets.jpg)

Fresh Strawberries Now Available!

> An imperfect formula
>
> The WCAG contrast-ratio formula is pretty sophisticated; it doesn't just look at raw mathematical data, but also considers human vision.
>
> Every color is a combination of red, green, and blue. Each of these channels is given a relative “luminance”. For example, we tend to perceive pure green as brighter than pure blue, and so this distinction is worked into the calculation.
>
> Unfortunately, there's another curious aspect to human vision that the formula *doesn't* take into account: color perception is non-linear.
>
> We have a tendency to perceive higher contrast between brighter colours than between darker colours. According to the WCAG formula, these two examples each have the same color contrast ratio:
>
> Aa
>
> 4.5
>
> Aa
>
> 4.5
>
> We perceive the one on the right as higher-contrast because *both colors are brighter*.
>
> The good news is that the WCAG org is aware of this, and are working on an updated formula. The new standard is called APCA (Advanced Perceptual Contrast Algorithm).
>
> You can learn more about this new standard in this [fantastic Twitter thread](https://twitter.com/danhollick/status/1468958644364402702) from Dan Hollick.

## Color blindness

Color blindness is the inability to see certain colors. It's estimated that between 5-10% of people have some amount of color blindness.

There are several categories of color-blindness

- Red/green colorblindness (protanopia, deuteranopia)
- Blue/yellow colorblindness (tritanopia)
- Complete colorblindness (monochromacy)

The most common form of colorblindness is red/green. My partner has red/green colorblindness. To him, red and green both appear brownish.

It's impossible to truly know what this experience is like unless you're colorblind, but we can get a hint by digitally altering images to simulate it:

![Color wheel with simulated colors](../../images/10_little_big_details_16_05_color_wheel_with_simulated_colors.png)

Simulate

Typical vision

Red/green colorblindness

Blue/yellow colorblindness

Monochromacy

Typical vision

In our work, we need to be careful not to rely on color to communicate meaning. This is a surprisingly easy mistake to make, given how culturally-embedded some color associations are. For example, most people associate green with success and red with failure, but these two colors are identical for most colorblind folks!

(We can still use color as a sort of progressive enhancement! But it needs to be a secondary indicator, not the only one.)

Browser devtools allow us to simulate colorblindness. Here's a quick preview in Chrome:

We explore this feature in depth in the solution video for the exercise below. You can also learn more in the [Chrome documentation](https://developer.chrome.com/blog/new-in-devtools-83/#vision-deficiencies), and learn how to emulate vision deficiencies [in Firefox instead](https://developer.mozilla.org/en-US/docs/Tools/Accessibility_inspector/Simulation).

> Protanopia vs. Deuteranopia
>
> Earlier, I mentioned that red-green colorblindness comes in two flavors: protanopia and deuteranopia. What's the difference?
>

>
> Our eyes have 3 different kinds of color receptors (“cones”): one for red light, one for green light, and one for blue light. Just like computer monitors!
>
> From what I understand, protanopia results from an issue perceiving red light; maybe the person doesn't have any red-light cones, or maybe they're faulty in some way. Deuteranopia, meanwhile, affects green-light cones.
>
> There is also protanomaly and deutanomaly — essentially, these are milder versions of the same thing, where the person can perceive *some* amount of red or green light.
>
> Deuteranopia is the most prevalent, but both forms of red-green colorblindness are relatively common when compared to Tritanopia (blue/yellow colorblindness) or monochromacy (no colors at all).
>
> Because red and green are so close together in the wavelength spectrum, the functional effect on vision is very very similar. That said, it's worth checking both when working on interfaces with prominent / important colors (eg. data visualizations), to make sure everything is distinguishable in both cases.
