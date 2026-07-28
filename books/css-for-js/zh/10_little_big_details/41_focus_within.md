# 重点在内部

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/11.02-focus-within

使用儿童选择器,当一个祖先被聚焦时,可以给后代样式:

我们在此课程中见过几次这种模式;当父母有徘徊/焦点/活动状态时,应用一些 CSS 给孩子

但如果我们想做相反的事呢? 如果我们想给 *parent* 当一个 *child* 专注?

放下那个 JavaScript我们可以用 CSS 现在,使用 `:focus-within` 伪阶级!

> 浏览器支持
>
> `:focus-within` 已经 [very good browser support](https://caniuse.com/?search=focus-within):在所有现代桌面和移动浏览器中都支持. 在Internet Explorer中不支持.
>
> 友好提醒:如果使用Safari或macOS Firefox,标签导航默认跳过链接. 您可以在系统首选项中改变此行为 。 更多信息请查看此文章: [No, Tabbing Is Not Broken](https://www.scottohara.me/blog/2014/10/03/link-tabbing-firefox-osx.html).

## 实际

最常见的使用例 `:focus-within` 是窗体 :

```html
<style>
  form {
    transform: translateY(0px);
    filter: drop-shadow(
      1px 2px 4px hsl(0deg 0% 0% / 0.2)
    );
    transition:
      filter 300ms, transform 300ms;
    will-change: transform;
  }
  
  form:focus-within {
    transform: translateY(-4px);
    filter: drop-shadow(
      2px 4px 16px hsl(0deg 0% 0% / 0.2)
    );
  }
</style>

<form>
  <div class="row">
    <label for="full-name">
      Name:
    </label>
    <input
      id="full-name"
      type="text"
      placeholder="Jane Doe"
    />
  </div>
  <div class="row">
    <label for="email">
      Email Address:
    </label>
    <input
      id="email"
      type="email"
      placeholder="jane@domain.com"
    />
  </div>
  <button>Submit</button>
</form>
```

在这个例子中,我们应用一些 CSS 给父母的 `<form>` 当它的后代被聚焦时标记。 我们正在增加阴影的突出度,并模拟一个带有纵向翻译的页面升降机(使用它更现实) `transform: scale(1.1)`,但缩放的文本在一些显示上看起来很怪异).

不幸的是,对其他国家来说,没有类似的情况(例如: `:hover-within`).
