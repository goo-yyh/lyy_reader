# 运行

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/04-routing

在20世纪80年代后期,在CERN工作的计算机科学家Tim Berners-Lee有一个新想法:Hypertext,但是在互联网上.

“ Hypertext” 是一个包含“ 超链接” 的文档格式, 您可以用来从一个文档跳转到另一个文档的快捷键 。 执行和变化很多,但核心思想是每个单个文档可以包含与其他文档的链接,允许用户随意跳跃.

![Screenshot of very old software, showing a document with several links, and a web-like structure](../../images/08_full_stack_react_13_01_screenshot_of_very_old_software_showing_a_document_with_several_links_and_a_web.gif)

超文本已经围绕着一个 *long* 时间。 它可以追溯到1940年代发表的一篇学术论文,并将成为道格·恩格尔巴特1968年谈话的核心部分,俗称"The". [“Mother of All Demos”](https://www.youtube.com/watch?v=UhpTiWyVa6k)!

当互联网在80年代早期出现时, 并非立即很明显, 相反,人们利用:

- FTP(File Transfer Protocol),从特定机器上传/下载文件.
- SMTP(简易邮件传输协议),发送/接收电子邮件。
- NNTP(新闻网络传输协议),用于新闻组和在线讨论.

Tim Berners-Lee是第一个认识到在互联网上使用Hypertext的潜力的人。 而不是连接 *dozens* 我们本地机器上的文件 我们可以链接 *billions* 全世界各种文件。 他提出了一个新的协议HTTP(HyperText Transfer Protocol),其余的都是历史.

**All of this to say, links are the “killer feature” of the web.** 如果你正在构建任何一类的重要项目,你需要能够构建多个页面,并在它们之间链接.

在这些课程中,我们将深入挖掘下一步的路线原理. 我们将学习Next用来提高性能的巧妙技巧, 看看如何在程序上将人们从一个页面移到另一个页面, 甚至看看如何根据URL动态生成网页。

> 超文本和网络的历史
>
> 我知道所有这些东西 因为我一直在看蒂姆的书 [Weaving the Web](https://www.goodreads.com/book/show/821987.Weaving_the_Web)环球网是如何创建的
>
> 我也建议你看看Jakob Nielsen的 [“The History of Hypertext”](https://www.nngroup.com/articles/hypertext-history/).
