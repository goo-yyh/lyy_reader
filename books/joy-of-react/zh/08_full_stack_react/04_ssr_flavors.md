# SSR 火焰

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/01.02-taste-the-rainbow

以我的课程平台为例,我们看到一个如何实施服务器侧面渲染的例子:

1. 用户访问课页.
2. 服务器接收请求, 并执行第一个 React 生成初始 HTML.
3. 用户收到一个全形 HTML 文档,这样他们就可以开始学习,即使 JavaScript 捆绑正在下载。

这叫做 *on demand* 服务器侧渲染 。 那个 HTML 当服务器收到请求时生成“及时”。

**It's not the only strategy we can use, though!** SSR 来了很多不同的味道。 另一种流行的执行叫做 *Static Site Generation*(原始内容存档于2018-09-21). SSG.

这是我在博客上使用的策略, [joshwcomeau.com](https://www.joshwcomeau.com).

![Screenshot of joshwcomeau.com, a blog index page](../../images/08_full_stack_react_04_01_screenshot_of_joshwcomeau_com_a_blog_index_page.png)

SSG公司最大的创新就是 *the HTML is generated ahead of time.* 而不是让我们 React 应用程序 *on demand* (在收到请求时) *at compile-time*.

我们聊了一下如何 React 应用程序需要编译 。 这个过程做了很多事情:

- 转弯 JSX 输入方便浏览器 JavaScript.
- 像ESLint一样进行任何检查。
- 把我们所有的人都包起来 JavaScript 将文件输入几个脚本。

与SSG,我们在这个管道中再增加一个步骤: **Generate the initial HTML for each page by doing the first React render.**

然后,我们上传所有 HTML 向服务器提供文件,当用户要求时,这些文件会被“即时”提供。

从表现的角度来思考这意味着什么. 当用户访问joshwcomeau.com/动画/css-过渡/时,服务器 *immediately* 沿着完整的形制发送 HTML 文档。 服务器完全不需要进行任何处理, 因为这项工作已经在编译步骤中完成 !

0

10

20

30

服务器

客户端

水合剂

下载 JavaScript

> 有用的类比
>
> 如果你不明白“按需”的区别 SSR 和SSG,我有一个类比 可以帮助! **Content Warning: This is a food-related analogy.**
>
> “按需” SSR 就像点披萨一样 你给当地的披萨店打个电话 他们开始给你做披萨了 从一团钱开始, 他们把它变成一个比萨饼, 然后滑进烤箱。 披萨30分钟后出现在你家
>
> 另一方面,静态景点生成就像加热冰冻的披萨。
>
> 冷冻披萨提前数周/数月生产. 它们是通用的;当你在杂货店购买冷冻披萨时,是不可能定制的.
>
> 不管怎样,你最后会吃披萨, 但它是在完全不同的时间生产。

## 关于术语的说明

让我们来澄清一些 在网上讨论这些东西时 经常会感到困惑的东西。

“服务员侧面渲染”一词非常具体地指一件事: `react-dom/server` 生成此选项的 API HTML 输入 Node.js (英语:

```jsx
import { renderToString } from 'react-dom/server';

import App from './components/App';

const html = renderToString(<App />);
```

无论我们运行这个代码 *on-demand*就像我们用我的课程平台,或者在 *compile-time*因为他们都使用相同的API。 **The only difference between them is the timing!**

与SSG,我们叫 `renderToString` 方法,当我们编译我们的网站,并保存 HTML 文件到磁盘,在用户访问页面时提供给用户。 加上“按需” SSR,我们叫 `renderToString` 应用户请求生成 HTML 随你便 归根结底,这两个不同的“爱好者”是: SSR.

第三个味道,由 Next.js,称为 *Incremental Static Regeneration* (爱尔兰)*。

因此我创造了一个互动性的解释,希望它能清晰明了。 **Unfortunately, this demo doesn't fit on mobile screens.** 我建议用更大的屏幕检查一下这门课

这是一段录像, 同时:

ISR流有点难以用文字来解释,所以这里的相互作用应该(希望)使它清楚. **Try clicking "Request page" for a couple of the people here:**

用户第一次请求特定页面时,服务器将生成 HTML 并将其发送给用户,与“按需”服务器侧渲染相同。 不同之处在于它挂在产生 HTML。下一次有人要求同一页时,下一个会自动服务于预生成的 HTML和SSG一样

为了防止生成的文件生长过慢,我们可以配置下一个来重生 HTML 在一定时间过后提交文件。 这叫做 *revalidation*.

例如,假设我们设定了60分钟的重新验证时间. 当61分钟后有人访问这个页面时,下一个服务器将服务于该用户 Stale HTML 文件,但将在背景中启动全新的服务器侧面渲染器。 下一个用户会得到新生成的文件.

你可以学习所有渐进式静态再生 [in the Next docs](https://nextjs.org/docs/app/building-your-application/data-fetching/revalidating)老实说,我并不认为你现在需要调查

**Here's the important takeaway:** “服务员侧面渲染”是一个总括术语,可以指许多不同的潜在战略! 它们各自都有自己的利弊,但从根本上来说,它们都服务于相同的目的:提高性能.
