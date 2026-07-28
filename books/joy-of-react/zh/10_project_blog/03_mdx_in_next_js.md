# MDX 输入 Next.js

Source: https://courses.joshwcomeau.com/joy-of-react/project-blog/01.02-mdx-in-next

当涉及使用MDX时, Next.js app,有很多选项,包括:

- @ next/ mdx (帮助)
  
  ,官方的包裹。
- mdx 宽度
  
  由肯特·C·多兹(Kent C.
- ưμ㼯A
  
  由桥公司。

我尝试过所有这些选择(以及其他的选择),我发现,对我最好的选择是: `next-mdx-remote`.

官员 `@next/mdx` 软件包是最简单的开始选择,但我们牺牲了很多灵活性。 对我来说有点太规范了

肯特餐厅 `mdx-bundler`另一方面,感觉有点 *too* 强壮。 它包括自己的捆绑机,这意味着我们的应用程序现在有两个独立的捆绑机,必须合作. 导入别名等事务需要单独配置; 我尝试使用时遇到了几个问题 `mdx-bundler` (原始内容存档于2017-09-21). at joshwcomeau.com.

**Hashicorp's `next-mdx-remote` is in the Goldilocks zone for me.** 它非常强大和灵活 它不包括自己的捆绑机,因此没有额外的维护或兼容性问题. 在三种选择中,我认为它具有最清晰的心理模式,即如何运作.

还有, `next-mdx-remote` 最近更新,以便与 React 服务器组件,说实话,它得到了 *way* 在这个过程中更加方便用户。 `next-mdx-remote` 这比以往更容易使用。

现在,和往常一样,有一些权衡。 最大的缺点是 `next-mdx-remote` 我们不能直接导入我们的MDX文件。 但这不是一个巨大的交易, 你会很快得知。

好吧,让我们学会如何使用 `next-mdx-remote`!

> 2026年最新情况
>
> 很遗憾 `next-mdx-remote` 不再保留。 包裹存档于2026年4月.
>
> 最受欢迎的积极维护的叉子似乎是 [next-mdx-remote-client](https://github.com/ipikuka/next-mdx-remote-client)。“客户端”后缀是指支持客户端和服务器组件。
>
> 如果我今天开始一个新的项目, 那大概是我选的,但官方 `@next/mdx` 软件包也是一个很好的选项 !

## 这个大主意

我们把MDX加载到一个 `<MDXRemote />` 组件 :

````jsx
import { MDXRemote } from 'next-mdx-remote/rsc';

export default function BlogPost() {
  const content = ```
# Hello world!

This is the content of an MDX file.

- Yes
- it
- is
  ```;

  返回( C)
    <MDXRemote source={content} />
  );
}
````

The `<MDXRemote>` component will take this raw `content` string and transform it into a bunch of React elements. In this particular case, it'll be as if we had returned the following JSX:

```jsx
返回( C)
  <>
    <h1>哈罗世界!</h1>
    <p>这是 MDX 文件的内容 。</p>
    <ul>
      <li>对</li>
      <li>这个</li>
      <li>这是</li>
    </ul>
  </>
)
```

`next-mdx-remote` doesn't care where the MDX comes from. In the example above, it's a hardcoded string, but in a more realistic scenario, we'd load it from somewhere, like a database, a CMS, or the local file system.

For example, using the Node `fs` (File System) module, we could do something like this:

```jsx
从“ path” 导入路径;
从“ fs/ 保证” 导入 fs;
从“ next-mdx-remote/rsc” 导入 {MDXReote} ;

导出默认的 async 函数 BlogPost( { parms } ) {
  =等待参数;

  // 将本地存储文件的内容读作字符串 :
  Const 内容 = 等待 fs.readFile ()
    路径. join( process.cwd (),), `/content/${slug}.mdx`),
    "从8"
  );

  返回( C)
    <MDXRemote source={content} />
  );
}
```

This is a Server Component, meaning that this code runs exclusively on the server. We look up the `.mdx` file associated with the provided `slug`, read all of its content, and pass it into `<MDXRemote>` to be rendered.

> File helpers
>
> If you haven't worked with the Node `fs` module before, it can be pretty intimidating. There are a lot of rough edges, like getting the current working directory with `process.cwd()`, and generating the path in an OS-agnostic way with `path.join()`.
>
> For the purposes of this project, **I've provided a little helper module** that sands off these rough edges and simplifies the process of loading MDX files.
>
> I'll share more details in the project README.

## Custom components

The thing that makes MDX so special is the ability to render *custom components*. We're not limited to the handful of built-in HTML tags!

Consider this code:

```jsx
从“ next/link” 导入链接;
从“ next-mdx-remote/rsc” 导入 {MDXReote} ;

从“@/ 组件/ ContentImage” 导入内容图像;

导出默认的 Aync 函数 BlogPost () {
  内容 = `
如果你遇到任何问题,你可以
[contact us](/contact).

<img 语句
  alt=“邮箱剪辑器”
  src="/img/mailbox.svg".
/>
`;

  返回( C)
    < MDX 读取
      来源 *% 1 内容
      组件QQ
        a: 链接,
        img: 内容图像,
      }}
    />
  );
}
```

If this was a typical Markdown document, it would get compiled into the following HTML:

```html
<p>
  如果你遇到任何问题,你可以 <a href="/contact">联系我们</a>.
</p>

<img 语句
  alt=“邮箱剪辑器”
  src="/img/mailbox.svg".
/>
```

In MDX, however, we don't compile to HTML, we compile to JSX. And we're able to “remap” Markdown tags to custom React components.

And so, here's the JSX that gets compiled:

```jsx
<p>
  如果你遇到任何问题,你可以 <Link href="/contact">联系我们</Link>.
</p>

< 图像
  alt=“邮箱剪辑器”
  src="/img/mailbox.svg".
/>
```

Pretty cool right? We can “redefine” any of the built-in HTML tags, to render our own versions instead.

Additionally, we can also specify *brand-new* tags which can be used in our MDX:

```jsx
导入 { MDXRemote } 从“ next- mdx- remote/ rsc” 导入

从“@/ 组件/ FlexDemo” 导入 FlexDemo;
从“@/组件/SocialShareWidget”导入 SocialShareWidget ;

导出默认的 Aync 函数 BlogPost () {
  内容 = `
# 介绍 Flexbox

用这个演示游戏来感受 Flexbox 算法 :

<FlexDemo />

如果你喜欢这个博客,

<SocialShareWidget />
  `;

  返回( C)
    < MDX 读取
      来源 *% 1 内容
      组件QQ
        弗莱克斯德莫
        社会分享网
      }}
    />
  );
}
```

**This is the magic of MDX.** We can create custom components like `<FlexDemo>` and embed them in our MDX documents. We can create as many custom components as we want.

> Two versions of next-mdx-remote
>
> The original version of next-mdx-remote was built before React Server Components was a thing. It has a more-complicated API, with two different parts to run across the client and server.
>
> **We're going to be using the newer React Server Components version of this dependency.** I've used both, and honestly, the RSC version is *way* better.
>
> Just be careful when reading the docs, to make sure you're looking at the correct section. It's described towards the end of the README, under [“React Server Components (RSC) & Next.js app Directory Support”](https://github.com/hashicorp/next-mdx-remote#react-server-components-rsc--nextjs-app-directory-support).
>
> (There's also a warning about the Next.js `app` directory being unstable. This warning is outdated, and can be ignored; The Next `app` directory has been stable since May 2023.)
