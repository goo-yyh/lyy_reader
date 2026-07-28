# 提升国家

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/08-lifting-state-up

如果你已经花时间在 React 社区,有一个很好的机会 你听到这个词 *lift state up*它会成为 *catchphrase* 会 议 日 程 和 议 程 React 开发者!

虽有妙理. 提升状态是一个 **incredibly important idea,** 每一个组织中的一个重要工具 React 开发者的工具箱. 因此,这是整个课程中最关键的教训之一!

我们探索提升状态的概念,看看它如何帮助我们在样本应用中:

视频摘要

- 通过州的主要途径 React 应用程序是通过道具
  
  *
  
  这意味着这种状态总是由父母传给子女。 兄弟姐妹无法直接分享状态.
- 因此,解决方案是将状态带入母体成分,这样它就可以分发给两个需要它的兄弟姐妹.
- 我们也可以通过
  
  状态强化函数
  
  ,允许儿童更新状态.
- 这是一个复杂的想法。 让我们一步一步地走过去:
  
  - 首先,用户在文本框中键入. 这引发了一个变化事件。
  - 我们作为道具传递的状态设置功能被引用.
  - 因为这个国家是属于
    
    应用
    
    组件,这触发了
    
    应用
    
    ,意味着两者
    
    搜索论坛
    
    和
    
    搜索结果
    
    也将重新提交
  - 搜索论坛
    
    将新值
    
    搜索时间
    
    状态,并更新输入
  - 搜索结果
    
    也传递了新值
    
    搜索时间
    
    ,因此可以显示。
- 为什么不把所有州提升到应用程序的顶端?
  
  除非你的应用非常小,它不实用。 这将导致重大的业绩问题,更不用说不必要的复杂问题。

> 视频跳过 。

> 你的头在旋转吗?
>
> 我记得我第一次遇到 提升状态的想法。 有点伤脑筋 父母传下去的想法 *function* 这样孩子就可以更新父母的状态是野性的,你第一次见到它!
>
> 花点时间玩玩下面提供的游乐场. 希望一些实际实验能帮助这个想法。 我鼓励你多加点 `console.log` 打电话,这样你就可以看清哪个组件能产生,什么时候产生!

以下是视频的原始代码:

```html
import React from 'react';

import SearchForm from './SearchForm';
import SearchResults from './SearchResults';

function App() {
  return (
    <>
      <header>
        <a className="logo" href="/">
          Wanda’s Fruits
        </a>
        <SearchForm />
      </header>
      <main>
        <SearchResults />
      </main>
    </>
  );
}

export default App;
```

这是最后的代码 国家解除:

```html
import React from 'react';

import SearchForm from './SearchForm';
import SearchResults from './SearchResults';

function App() {
  const [searchTerm, setSearchTerm] = React.useState('');

  return (
    <>
      <header>
        <a className="logo" href="/">
          Wanda’s Fruits
        </a>
        <SearchForm
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </header>
      <main>
        <SearchResults searchTerm={searchTerm} />
      </main>
    </>
  );
}

export default App;
```
