# 部署

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.04-deploying

好吧,所以你创建了一个本地项目, 你想把它展示给全世界! 学船 it.

使用像Next这样的全面框架工作可能有点棘手。 我们真的不能像GoDaddy那样 使用“下架”的托管公司。 这些服务只有在你拥有一堆静态时才有效。 HTML/CSS/JS 文档,但与Next,我们需要一个实时运行 Node.js服务器, 这样我们就可以做 我们的点播服务器侧渲染。

几年前,这是一个非常艰巨的挑战。 基本上,我们需要提供Linux服务器,建立SSH,获得SSL证书,学习如何配置nginx,找出部署策略,列表继续.

**Fortunately, it's way way easier nowadays.** 几家公司已经让自己的任务 尽可能地简化这些东西。

以下是这类公司的一些例子:

- 净化
- 虚拟
- 渲染器
- 赫鲁库

我们将会探索如何部署你 Next.js 在Netlify上的进程,这是我现在的最高选择。 对于其他提供者,这些指示应相当相似。

这个课的早期版本使用了Vercel而不是Netlify. 如果你愿意部署在Vercel上, [old version](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.04B-deploying-on-vercel) 这个教训。

> Git 部署触发器
>
> Netlify等现代供应商使用基于Git的工作流程;当你将您的项目推向源头(如. Github, Gitlab),您的项目将自动部署在背景中.
>
> 如果你对Git不熟悉,你可以在这里学习基本知识:
>
> - 基特和 Github
>
> Netlify等某些提供商也提供了通过下列方式上传您的网站的选项: [dragging and dropping](https://docs.netlify.com/site-deploys/create-deploys/#drag-and-drop)但不幸的是 这纯粹是为了 HTML/CSS/JS 网站。 这似乎没有效果 Next.js 应用。

## 管理与自我托管

在我们与Netlify一起逐步进行部署之前,我想迅速回答一个问题: **Should we use a managed hosting provider, or do it ourselves?**

Netlify、Vercel、Render和Heroku都是“管理”托管商的例子。 这些服务提供了一层位于实际硬件之上的抽象.

我们没有 *have* 利用其中一项服务, 我们可以自己管理托管。 典型的方法就是租个VPS? 并且从头开始安排一切 一个更现代的替代品是使用像AWS Lambda这样的云基础设施供应商.

但是这些选择是 *hard*. 这是整个工程学科("DevOps"). 作为曾经走过“经典”路线的人, *so many* 事情我们必须考虑。 诸如持续维护(更新软件以补补上安全漏洞)和缩放(提供额外服务器和负载平衡器)等.

如果我们使用亚马逊网络服务(Amazon Web Services)或Google Cloud(Google Cloud),我们可以避免一些这种痛苦,但这些服务却臭名昭著地难以学习. 有“AWS认证”方案 *months* 来完成

Netlify等现代管理供应商建在AWS和Google Cloud等云基础设施供应商之上. 它们包罗了这些复杂的服务,提供了一种超级用户友好的使用方式. 这是他们的主要价值建议。

他们 *do* 当然,这服务收费。 在规模上,像Netlify或Vercel这样的服务比像AWS这样的基础云基础设施供应商充电要多. 而一般而言,AWS / Google Cloud比管理自己的提供服务器更昂贵.

尽管如此,几乎每个供应商都有一个免费的“热情”级别,这些级别通常足够宽大,可以用于大多数非专业用途。 即使对商业项目来说,成本也会低得惊人。 例如,我的博客每年获得几百万个页面浏览,并且可以主办约20美元/月。

> 小心那个曲线!
>
> 虽然这种定价结构对中小项目很慷慨,但我要警告你,定价规模要提高 *dramatically* 在1TB标记之后。
>
> 例如,根据Vercel的“Pro”计划的带宽使用情况,定价看起来如何:
>
> Netlify的定价模式几乎完全相同:前1TB为20美元,然后是55/100GB美元。
>
> Vercel和Netlify都有“企业”计划,但我的理解是,在获得这些计划的资格之前,你们需要每月花费数千美元。
>
> 这些都是相当大的数字, 并且可能没有什么你需要担心 在开始一个新的项目一段时间。 但我想指出这一点,因为它在某些情况下可能变得重要。
>
> 学习更多定价:
>
> - Vercel定价
> - 净额化定价

## 我们的第一个部署

好了,够了 师便打.

首先,我们需要一个我们要部署的项目。 我将使用 [“hello-next” project](https://github.com/joy-of-react/hello-next) 我们之前在课程上看到的

你需要你自己的 这个项目的副本在 Github实现这一点的最简单方式是“叉子”。 单击此小按钮 :

![Screenshot of the Github UI with the “fork” button highlighted](../../images/08_full_stack_react_23_01_screenshot_of_the_github_ui_with_the_fork_button_highlighted.png)

你最后应该用你自己的个人项目副本:

![Screenshot of a forked project on Github](../../images/08_full_stack_react_23_02_screenshot_of_a_forked_project_on_github.png)

这是我在上课时使用的项目 但你应该可以随意使用 React 您想要的项目 ! 不管怎么样,这个过程都是一样的。

现在我们有了我们的项目, 我们准备开始。

### 网络化登机

访问 [signup page](https://app.netlify.com/signup),然后通过登机流。

在回答一些基本问题后,请访问本页:

![Signup screen asking the user to connect their Git account to start the first deploy](../../images/08_full_stack_react_23_03_signup_screen_asking_the_user_to_connect_their_git_account_to_start_the_first_de.png)

> 不完全是你看到的吗?
>
> 像Netlify这样的公司 不断在他们的产品上奔波 当你继续学习这个课程时,你可能会注意到你看到的和这些截图中显示的有些差异。
>
> 如果你不知道如何继续,

我们首先需要连接我们 Github 因此我们可以选择我们的项目,并在项目更新时自动部署。

点击 "GitHub"(或您使用的Git供应商),并遵循弹出窗口中的指令完成授权.

连接后,请查看您的列表 Github 网络化应用程序中的项目。 您可以过滤以找到您想要部署的项目 :

![Screenshot showing a list of git repositories, to be deployed on Netlify](../../images/08_full_stack_react_23_04_screenshot_showing_a_list_of_git_repositories_to_be_deployed_on_netlify.png)

点击工程 。 网易将审查, Next.js 项目。 我们根本不需要调整建筑设置。 单击大绿色“部署”按钮:

![A confirmation screen showing basic details about our project, with a button to confirm and deploy.](../../images/08_full_stack_react_23_05_a_confirmation_screen_showing_basic_details_about_our_project_with_a_button_to_c.png)

这创造了一个新的Netlify项目,并让我们来到了主要的Netlify仪表板,显示了正在进行中的部署:

![The Netlify dashboard showing a deploy in progress.](../../images/08_full_stack_react_23_06_the_netlify_dashboard_showing_a_deploy_in_progress.png)

有了这样的超小项目,部署只需要一两分钟. 你应该很快看到一个成功的消息!

> 构建错误
>
> 如果你的建筑不成功,那很可能是因为 Next.js 无法成功完成生产建设。
>
> 为了解决这个问题,运行一个 [local production build](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.03-building)一旦在当地工作,它也应该在Netlify上工作。

Netlify为所有项目生成一个独特的ID. 就我而言 身份证是 `super-tartufo-2c6d8c`。这个ID用于为我们的项目构建一个生产URL。 如果我们访问该 URL,我们看到我们的项目确实已经成功部署!

![The familiar “Hello Next” UI, deployed at a “netlify.app” address](../../images/08_full_stack_react_23_07_the_familiar_hello_next_ui_deployed_at_a_netlify_app_address.png)

## 更新项目

让我们来谈谈我们如何对项目进行修改。

因为我们把网络项目和我们的 Github 寄存器, 当我们推动更改到 Github.

作为一个愚蠢的例子,假设我做出以下改变:

```diff
function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <footer>Copyright Josh Inc.</footer>
      </body>
    </html>
  );
}
```

我创造了一个新的基特承诺 与这个变化 `main` 树枝,推它 Github。网易检测到这一变化并立即开始新的部署。 我们在“部署”标签上可以看到:

![Screenshot of the “Deploys” view showing a brand-new deploy with the commit message “Add footer”.](../../images/08_full_stack_react_23_08_screenshot_of_the_deploys_view_showing_a_brand_new_deploy_with_the_commit_messag.png)

当然了,再过一两分钟,我们的新脚踏车可以在我们的应用程序的直播版本中看到!

![The familiar “Hello Next” UI, deployed at a “netlify.app” address, with a new footer that reads “Copyright Josh Inc.”.](../../images/08_full_stack_react_23_09_the_familiar_hello_next_ui_deployed_at_a_netlify_app_address_with_a_new_footer_t.png)

如果你已经使用 Git 来管理您的项目, 这是零额外步骤来部署您的修改。 当你按你的代码 Github,Netlify将重建您的应用程序,新版本将在一两分钟内上架.

## 支部部署

让我们谈谈Netlify提供的最酷的功能之一: **branch deploys.**

当我们加上这个项目时,Netlife推断“生产”分支是: `main`当我们承诺 `main` Netlify将重新部署我们的项目 推出新版网站

但是如果我们想部署一个 *different* 树枝? 但是如果Netlife能创造出一个 *additional* 与设计团队分享我们的工作 类似的东西

必须明确启用这一功能。 进入项目设置,找到 **Branches and deploy contexts** 节:

![Vercel settings](../../images/08_full_stack_react_23_10_vercel_settings.png)

单击“配置”,然后将“布局”改为“全部”,并保存:

![Vercel settings](../../images/08_full_stack_react_23_11_vercel_settings.png)

现在,当你推动一个改变 Github 在不同的分支下,Netlify将自动开始新的部署:

![A list of deploys, highlighting the branch deploy](../../images/08_full_stack_react_23_12_a_list_of_deploys_highlighting_the_branch_deploy.png)

点击该部署,然后向下滚动以找到“审查”按钮:

![The deploy info page, with a highlighted 'Preview' button](../../images/08_full_stack_react_23_13_the_deploy_info_page_with_a_highlighted_preview_button.png)

这将打开我们的新部署, 揭示随机生成的 URL :

![Our deployed branch in a browser window. The website address is https://67a11a7abfb0550008afd74c--super-tartufo-2c6d8c.netlify.app/](../../images/08_full_stack_react_23_14_our_deployed_branch_in_a_browser_window_the_website_address_is_https_67a11a7abfb.png)

这一功能有时在其他主机供应商上称为“部署预览”。 以测试在重复生产环境中的事物。

> 构建分钟
>
> 有一点我要指出:网络化计划附带有限的“建设时间”。 这是Netlify每月花在建筑和运送我们生产部署上的时间。 就像那些旧的手机计划 限制了你能花多少时间打电话。
>
> 根据自由计划,我们每月有300分钟的建设时间。 这对大多数爱好者使用的案例来说应该足够多了:建造我们的网站只需要大约1m30s,所以我们每月可以做~200次. **But branch deploys do count towards this total.**
>
> 所以,如果你是那种将项目推向 Github 每天有几次,你不妨放弃“支部部署”功能。 否则,你可能会发现,你的建设 分钟耗尽相当快!
>
> “Pro”计划为每月19美元, 将这个限制加到每月25 000分钟,

## 自定义域

正如我们所看到的那样,Netlify生成了我们可以利用的定制域,用于两个分支的部署以及我们的主要生产部署. 这对爱好项目来说是方便的 但我们可能不想推出一个严肃的项目 `.netlify.app` 域名 !

如果你拥有一个你想使用的领域, `hello-next-josh.com`让我们看看如何把它连接起来 这样这个域指向我们的新项目

在边栏中,选择“域管理”,并点击“Add域”:

![screenshot of the domain management page in the Netlify dashboard, highlighting the “Add domain” button](../../images/08_full_stack_react_23_15_screenshot_of_the_domain_management_page_in_the_netlify_dashboard_highlighting_t.png)

您将被提示进入您想要使用的域 。

如果域名尚未注册, 您可以通过Netlify注册 。 否则, 您需要编辑 DNS 设置, 将您的域指向 Netlify 。

每个登记员都有自己的DNS编辑程序,但您应该能够在网上找到指令. 您可以点击域管理面板中的“等待外部 DNS” 链接查找特定的 DNS 值 :

![Screenshot of Netlify’s Domain Management panel showing the DNS link for the new custom domain](../../images/08_full_stack_react_23_16_screenshot_of_netlifys_domain_management_panel_showing_the_dns_link_for_the_new.png)

全世界DNS服务器需要几个小时 才能收到你最新消息 很快,你的域名将指向 你的Netlife部署!

Netlify将自动生成并应用SSL证书. 您的网站将使用 HTTPS , 无需您做任何事情 。 @ @ info

> 通过Netlify购买域
>
> 如果您尚未拥有您想要使用的域名,且该域名未被他人注册,您可以选择直接通过Netlify购买此域名.
>
> 我个人没有这样做, 因为我喜欢在主机供应商 和我的域名登记员之间 有一些分离。 如果Netlify出事(重大停业、破产、黑客攻击等), 我可以在其他地方部署我的项目, 如果Netlify也拥有这个域名,并且他们的所有服务都倒闭了,我们就失去了这个选项.
>
> 所以,虽然它可能有点偏执, 我的建议是 在别的地方注册你的领域。 这样,必要时可以将域指向一个新的主机.
