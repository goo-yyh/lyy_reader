# 调色器

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/04.03-accent-colors

## (备选课程)

当设计某些类型的UI(如复选框,无线电按钮,滑动器)时,我们通常有两个选择:

- 使用浏览器默认为- is
- 从零开始重建元素,使用更灵活的标记,如
  
  <button>
  
  .

通常,设计者会推动定制元素,因为浏览器默认与设计相冲突.

幸运的是,一个即将增加的 CSS 语言将给我们第三个选择: **accent colors.**

带着 `accent-color` 我们就能改变其中少数 HTML 要素:

![A set of UI elements with a pink accent color](../../images/10_little_big_details_18_01_a_set_of_ui_elements_with_a_pink_accent_color.png)

上面的画面 [courtesy of Adam Argyle and Joey Arhar](https://web.dev/accent-color/),我们看到如何设置 `accent-color: hotpink` 改变少数形式控件。

形式控制的具体外观会因浏览器和操作系统而异. 规格显示重音- 颜色如何影响 [radio buttons across platforms](https://www.w3.org/TR/css-ui-4/#widget-accent)

![A table showing radio buttons across platforms. Taken from the linked CSS Specification](../../images/10_little_big_details_18_02_a_table_showing_radio_buttons_across_platforms_taken_from_the_linked_css_specifi.png)

在浏览器支持方面,这个属性一直是 [supported in all major browsers](https://caniuse.com/mdn-css_properties_accent-color) 从2022年3月起!
