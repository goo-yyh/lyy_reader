# Avoiding Muddy Gradient Midpoints

Two vivid endpoint colors can produce a dull or gray-looking region between them. The endpoints are not the problem; the interpolation path passes through low-chroma colors.

Legacy gradients made from named, hexadecimal, `rgb()`, or `hsl()` colors are interpolated in gamma-encoded sRGB for web compatibility. In a rectangular color space, the straight path between distant hues can cross a desaturated center:

![Color wheel with a straight interpolation path crossing a muted center](../../images/10_little_big_details_25_01_color_wheel_with_a_line_between_both_colors.svg)

A hue-based polar space can travel around the color wheel instead and preserve more chroma:

![Color wheel with a curved interpolation path following vivid hues](../../images/10_little_big_details_25_02_color_wheel_with_a_line_between_both_colors.svg)

## Add an intentional midpoint

The broadly compatible technique is to choose one or more intermediate colors:

```css
.vivid-fallback {
  background-image: linear-gradient(
    to right,
    hsl(320deg 85% 55%),
    hsl(20deg 95% 58%) 45%,
    hsl(55deg 95% 55%)
  );
}
```

The midpoint controls the route instead of letting the browser take a direct path between the endpoints. Inspect the entire gradient: an oversaturated midpoint can create a new band rather than solving the transition.

## Choose an interpolation space

Modern gradient syntax can state the interpolation space explicitly:

```css
.perceptual {
  background-image: linear-gradient(
    in oklab to right,
    oklch(65% 0.24 330),
    oklch(82% 0.2 85)
  );
}

.chroma-preserving {
  background-image: linear-gradient(
    in oklch longer hue to right,
    oklch(65% 0.24 330),
    oklch(82% 0.2 85)
  );
}
```

Oklab is rectangular and designed for more perceptually uniform changes. Oklch is polar: lightness, chroma, and hue are interpolated separately. Its hue keyword chooses the route around the color circle:

- `shorter hue` uses the shorter arc and is the default for polar spaces.
- `longer hue` uses the longer arc.
- `increasing hue` and `decreasing hue` force one angular direction.

The most colorful route is not always the correct route. A status gradient, brand gradient, or data scale may require a particular intermediate hue or monotonic lightness.

## Provide a fallback

Place a legacy declaration first, followed by the enhanced declaration. A browser that cannot parse the second value keeps the first:

```css
.hero {
  background-image: linear-gradient(
    to right,
    deeppink,
    coral,
    gold
  );
  background-image: linear-gradient(
    in oklch longer hue to right,
    oklch(65% 0.24 330),
    oklch(82% 0.2 85)
  );
}
```

Finally, check gamut and contrast. Highly chromatic intermediate colors may be mapped into the display's available gamut, and a beautiful transition can still place unreadable colors behind text.
