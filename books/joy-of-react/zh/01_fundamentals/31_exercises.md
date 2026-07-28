# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/08.01-range-exercises

## 图表

在此课程后期,我们将挖掘出不同的基于服务器的渲染策略. 为了帮助解释一切是如何运作的, 这些课程嵌入了像这个这样的动态图表:

默认( 不懒惰的加载)

默认

懒惰装入

0

10

20

30

40

服务器

客户端

渲染应用程序

水合剂

下载 JS

当我建造这样的东西时,我一般不使用数据-可视化的图书馆. 相反,我每天用友好的方式建造它们 DOM 节点!

**In this exercise, we'll reconstruct the bottom edge of this graph:**

0

10

20

30

40

下面,你会找到一个 `Graph` 含有一些标记的组件。 所有样式都已提供。 你的任务是根据组件收到的道具来更新代码,以便它能使正确数目的钉子.

**Acceptance Criteria:**

- 那个
  
  图
  
  组件应使用所提供的
  
  范围
  
  函数以生成给定的正确比对
  
  从
  
  和
  
  改为:
  
  道具ps.
- 钉子应该总是增加10,而且
  
  包容性
  
  双方
  
  从
  
  和
  
  改为:
  
  数值。
- 你可以假设
  
  从
  
  和
  
  改为:
  
  将永远是10倍数。
- 控制台里不应该有任何与密钥相关的警告.

为了澄清其中一些接受标准,现举出一些例子,说明我们期望根据不同标准编写的UI。 `from`/`to` 数值 :

<

图

从

=

{

0

}

改为:

=

{

40

}

/>

0

10

20

30

40

<

图

从

=

{

20

}

改为:

=

{

70

}

/>

20

30

40

50

60

70

<

图

从

=

{

-

20

}

改为:

=

{

20

}

/>

-20

-10

0

10

20

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
>
> import { range } from './utils';
>
> function Graph({ from, to }) {
>   return (
>     <div className="graph">
>       {range(from, to + 1, 10).map((num) => (
>         <div key={num} className="peg">
>           {num}
>         </div>
>       ))}
>     </div>
>   );
> }
>
> export default Graph;
> ```
