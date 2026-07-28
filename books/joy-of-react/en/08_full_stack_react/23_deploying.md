# Deploying

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.04-deploying

Alright, so you've created a local project, and you want to show it to the world! Let's learn how to ship it.

Working with full-stack frameworks like Next can be a bit tricky. We can't really use “off the shelf” hosting companies like GoDaddy; these services only work if you have a bunch of static HTML/CSS/JS files, but with Next, we need a live-running Node.js server, so we can do our on-demand server side rendering.

A few years ago, this was a really daunting challenge. Essentially, we'd need to provision a Linux server, set up SSH, get an SSL certificate, learn how to configure nginx, figure out a deployment strategy, the list goes on.

**Fortunately, it's way way easier nowadays.** Several companies have made it their mission to make this stuff as simple as possible.

Here are some examples of these sorts of companies:

- Netlify
- Vercel
- Render
- Heroku

In this lesson, we’ll explore how to deploy your Next.js process on Netlify, which is my current top choice. The instructions should be quite similar on other providers.

An earlier version of this lesson used Vercel instead of Netlify. If you’d prefer to deploy on Vercel, you can check out the [old version](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.04B-deploying-on-vercel) of this lesson.

> Git deploy triggers
>
> Modern providers like Netlify use a Git-based workflow; when you push your project to the origin (eg. Github, Gitlab), your project will automatically be deployed in the background.
>
> If you’re not familiar with Git, you can learn the basics here:
>
> - Introduction to Git and Github
>
> Certain providers like Netlify also provide the option to upload your site by [dragging and dropping](https://docs.netlify.com/site-deploys/create-deploys/#drag-and-drop), but unfortunately, this is meant purely for pure HTML/CSS/JS sites. It doesn’t seem to work for Next.js applications.

## Managed vs. self hosting

Before we go through the step-by-step process of deploying with Netlify, I want to quickly answer the question: **Should we use a managed hosting provider, or do it ourselves?**

Netlify, Vercel, Render, and Heroku are all examples of “managed” hosting providers. These services offer a layer of abstraction that sits above the actual hardware.

We don't *have* to use one of these services, we could manage the hosting ourselves. The classic way to do this is to rent a VPS? and set everything up from scratch. A more modern alternative is to use a cloud infrastructure provider like AWS Lambda.

But these options are *hard*. It's an entire engineering discipline ("DevOps"). Speaking as someone who has gone the “classic” route before, there are *so many* things we have to consider. Things like ongoing maintenance (updating software to patch security vulnerabilities) and scaling (provisioning additional servers and a load balancer).

If we use Amazon Web Services or Google Cloud, we can avoid some of this pain, but these services are notoriously difficult to learn. There are “AWS Certification” programs that take *months* to complete.

Modern managed providers like Netlify are built on top of cloud infrastructure providers like AWS and Google Cloud. They wrap over these complex services and provide a super-user-friendly way to use them. That's their main value proposition.

They *do* charge for this service, of course. At scale, services like Netlify or Vercel charge more than the underlying cloud infrastructure providers like AWS. And, in general, AWS / Google Cloud are more expensive than managing your own provisioned server.

That said, almost every provider has a free “hobby” tier, and these tiers are usually generous enough for most non-professional use cases. And even for commercial projects, the costs can be surprisingly low. My blog, for example, gets a couple million pageviews a year and can be hosted for about $20/month.

> Watch out for that curve!
>
> As generous as this pricing structure is for small-to-medium projects, I should warn you that pricing scales up *dramatically* after the 1TB mark.
>
> For example, here’s what pricing looks like based on bandwidth usage for Vercel’s “Pro” plan:
>
> Netlify's pricing model is nearly identical: $20 for the first 1TB, and then $55/100GB beyond that.
>
> Both Vercel and Netlify have “Enterprise” plans as well, but my understanding is that you need to be spending thousands per month before qualifying for these plans.
>
> These are all pretty big numbers, and likely not anything you'd need to worry about for a while when starting a new project. But I wanted to point it out, because it can become significant in certain cases.
>
> Learn more about pricing:
>
> - Vercel pricing
> - Netlify pricing

## Our first deploy

Alright, enough jibber-jabber! Let's get to work.

First, we need a project we want to deploy. I'm going to use the [“hello-next” project](https://github.com/joy-of-react/hello-next) we saw earlier in the course.

You'll need your own copy of this project on Github. The easiest way to accomplish this is to “fork” it. Click this little button:

![Screenshot of the Github UI with the “fork” button highlighted](../../images/08_full_stack_react_23_01_screenshot_of_the_github_ui_with_the_fork_button_highlighted.png)

You should wind up with your own personal copy of the project:

![Screenshot of a forked project on Github](../../images/08_full_stack_react_23_02_screenshot_of_a_forked_project_on_github.png)

This is the project I'll use in this lesson, but you should feel free to use any React project you want! It really doesn't matter, the process is the same regardless.

Now that we have our project, we're ready to get started.

### Netlify Onboarding

Visit the [signup page](https://app.netlify.com/signup), and go through the onboarding flow.

After answering some basic questions, you’ll be directed to this page:

![Signup screen asking the user to connect their Git account to start the first deploy](../../images/08_full_stack_react_23_03_signup_screen_asking_the_user_to_connect_their_git_account_to_start_the_first_de.png)

> Not quite what you see?
>
> Companies like Netlify are constantly iterating on their product. As you follow along with this lesson, you might notice that there are some discrepancies between what you're seeing and what's shown in these screenshots.
>
> If you’re not sure how to proceed, feel free to ask on Discord!

We first need to connect our Github account to our new Netlify account, so that we can select our project and have it automatically deploy when that project is updated.

Click "GitHub" (or whichever Git provider you use), and follow the instructions in the popup window to complete the authorization.

Once connected, you should see a list of your Github projects in the Netlify application. You can filter to find the project you’d like to deploy:

![Screenshot showing a list of git repositories, to be deployed on Netlify](../../images/08_full_stack_react_23_04_screenshot_showing_a_list_of_git_repositories_to_be_deployed_on_netlify.png)

Click on the project. Netlify will examine it, and determine that it’s a Next.js project. We shouldn’t need to adjust the build settings at all. Click the big green “deploy” button:

![A confirmation screen showing basic details about our project, with a button to confirm and deploy.](../../images/08_full_stack_react_23_05_a_confirmation_screen_showing_basic_details_about_our_project_with_a_button_to_c.png)

This creates a new Netlify project, and brings us to the main Netlify dashboard, showing a deploy in progress:

![The Netlify dashboard showing a deploy in progress.](../../images/08_full_stack_react_23_06_the_netlify_dashboard_showing_a_deploy_in_progress.png)

With super-small projects like this, it should only take a minute or two to deploy. You should see a success message pretty quickly!

> Build errors
>
> If your build doesn’t succeed, it’s likely because Next.js was unable to successfully complete a production build.
>
> To troubleshoot this, run a [local production build](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.03-building). Once you get it working locally, it should also work on Netlify.

Netlify generates a unique ID for all projects. In my case, that ID is `super-tartufo-2c6d8c`. This ID is used to construct a production URL for our project. If we visit that URL, we see that our project has indeed been successfully deployed! 🌈

![The familiar “Hello Next” UI, deployed at a “netlify.app” address](../../images/08_full_stack_react_23_07_the_familiar_hello_next_ui_deployed_at_a_netlify_app_address.png)

## Updating the project

Let's talk about how we deploy changes to our project.

Because we've synced our Netlify project with our Github repository, our application will automatically be updated whenever we push changes to Github.

As a silly example, suppose I make the following change:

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

I create a new Git commit with this change in the `main` branch and push it to Github. Netlify detects this change and immediately starts a new deploy. We can see this on the “Deploys” tab:

![Screenshot of the “Deploys” view showing a brand-new deploy with the commit message “Add footer”.](../../images/08_full_stack_react_23_08_screenshot_of_the_deploys_view_showing_a_brand_new_deploy_with_the_commit_messag.png)

Sure enough, after another minute or two, our new footer can be seen in the live version of our app!

![The familiar “Hello Next” UI, deployed at a “netlify.app” address, with a new footer that reads “Copyright Josh Inc.”.](../../images/08_full_stack_react_23_09_the_familiar_hello_next_ui_deployed_at_a_netlify_app_address_with_a_new_footer_t.png)

If you're already using Git to manage your project, it's zero extra steps to deploy your changes. Whenever you push your code to Github, Netlify will rebuild your application, and the new version will be up within a minute or two.

## Branch deploys

Let's talk about one of the coolest features that Netlify offers: **branch deploys.**

When we added this project, Netlify inferred that the “production” branch is `main`. When we commit to the `main` branch, Netlify will re-deploy our project, launching a new version of the site.

But what if we want to deploy a *different* branch? We don’t want this change to go live for our users, but it would be super helpful if Netlify could create an *additional* deployment, so that we can test our changes in a production environment, share our work with the design team, stuff like that.

This feature has to be enabled explicitly. Go into the project settings, and find the **Branches and deploy contexts** section:

![Vercel settings](../../images/08_full_stack_react_23_10_vercel_settings.png)

Click “Configure”, and then change “Branch deploys” to “all”, and save:

![Vercel settings](../../images/08_full_stack_react_23_11_vercel_settings.png)

Now, when you push a change to Github under a different branch, Netlify will automatically start a new deploy:

![A list of deploys, highlighting the branch deploy](../../images/08_full_stack_react_23_12_a_list_of_deploys_highlighting_the_branch_deploy.png)

Click on that deploy, and scroll down to find the “Preview” button:

![The deploy info page, with a highlighted 'Preview' button](../../images/08_full_stack_react_23_13_the_deploy_info_page_with_a_highlighted_preview_button.png)

This will open our new deployment, revealing the randomly-generated URL:

![Our deployed branch in a browser window. The website address is https://67a11a7abfb0550008afd74c--super-tartufo-2c6d8c.netlify.app/](../../images/08_full_stack_react_23_14_our_deployed_branch_in_a_browser_window_the_website_address_is_https_67a11a7abfb.png)

This feature is sometimes called “deploy previews” on other hosting providers. It’s a wonderful feature, allowing us to spin up disposable versions of our site to test things in a duplicated production environment.

> Build minutes
>
> One thing I should point out: Netlify plans come with a finite number of “build minutes”. This is the amount of time each month that Netlify will spend building and shipping our production deployments. Like those old cell phone plans that limited how much time you could spend in calls.
>
> On the Free plan, we get 300 build minutes a month. This should be more than enough for most hobby use cases: it only takes about 1m30s to build our site, so we can do this ~200 times per month. **But branch deploys do count towards this total.**
>
> So, if you’re the type of person who pushes your project to Github several times per day, you may wish to leave the “branch deploys” feature disabled. Otherwise, you may find that your build minutes run out pretty quickly!
>
> The “Pro” plan, which is $19/month, bumps this limit up to 25,000 build minutes per month, which is quite a bit (to put this in context, there are only roughly 43,200 minutes per month in total!).

## Custom domains

As we've seen, Netlify generates custom domains we can use, for both branch deploys as well as our main production deploy. This is convenient for hobby projects, but we probably don't want to launch a serious project with a `.netlify.app` domain!

Suppose you own a domain you want to use, `hello-next-josh.com`. Let's look at how to wire it up so that this domain points to our new project.

In the sidebar, select “Domain management”, and click “Add domain”:

![screenshot of the domain management page in the Netlify dashboard, highlighting the “Add domain” button](../../images/08_full_stack_react_23_15_screenshot_of_the_domain_management_page_in_the_netlify_dashboard_highlighting_t.png)

You’ll be prompted to enter the domain you wish to use.

If the domain hasn’t been registered, you’ll be able to register it through Netlify. Otherwise, you’ll need to edit the DNS settings to point your domain to Netlify.

Every registrar has its own process for editing DNS, but you should be able to find instructions online. You can find the specific DNS values by clicking the “Awaiting External DNS” link in the Domain Management panel:

![Screenshot of Netlify’s Domain Management panel showing the DNS link for the new custom domain](../../images/08_full_stack_react_23_16_screenshot_of_netlifys_domain_management_panel_showing_the_dns_link_for_the_new.png)

It can take a few hours for DNS servers all over the world get word of your update. Soon enough, however, your domain will be pointing to your Netlify deployment!

Netlify will automatically generate and apply an SSL certificate. Your site will use HTTPS without you needing to do anything at all. ✨

> Buying domains through Netlify
>
> If you don't already own the domain you wish to use, and it's not registered by someone else, you can choose to purchase this domain directly through Netlify.
>
> I haven't personally done this, because I like having some separation between my hosting provider and my domain registrar. If anything happens with Netlify (significant outage, bankruptcy, hacking attack, whatever), I can deploy my project somewhere else, and point the domain to this new location. If Netlify also owns the domain and all of their services are down, we lose this option.
>
> So, while it might be a bit paranoid, my recommendation is to register your domain somewhere else. That way, you can point the domain to a new host if necessary.
