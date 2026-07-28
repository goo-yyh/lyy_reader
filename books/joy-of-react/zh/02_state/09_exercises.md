# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/03.04-use-state-exercises

## Bastions 和 Basilis 错误

你正在打造一个浏览器角色扮演游戏, *Bastions and Basilisks*但你碰到麻烦了! 当用户的字符级别上升时, 就会向用户显示错误的值 。

你的任务是修复虫子

**Acceptance Criteria:**

- 当单击“向上”按钮时,
  
  警报
  
  弹出应该显示
  
  更新
  
  强度/强度/智能值。
- 例如,第一次点击按钮时,“强度”应该显示为7,而不是6。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
>
> function Character() {
>   const [strength, setStrength] = React.useState(6);
>   const [dexterity, setDexterity] = React.useState(9);
>   const [intelligence, setIntelligence] = React.useState(15);
>
>   function triggerLevelUp() {
>     const nextStrength = strength + 1;
>     const nextDexterity = dexterity + 2;
>     const nextIntelligence = intelligence + 3;
>
>     setStrength(nextStrength);
>     setDexterity(nextDexterity);
>     setIntelligence(nextIntelligence);
>
>     window.alert(`
>       Congratulations! Your hero now has the following stats:
>       Str: ${nextStrength}
>       Dex: ${nextDexterity}
>       Int: ${nextIntelligence}
>     `);
>   }
>
>   return (
>     <div className="wrapper">
>       <img
>         alt="8-bit wizard character"
>         src="https://sandpack-bundler.vercel.app/img/mage-sprite.gif"
>       />
>       <button onClick={triggerLevelUp}>
>         Level Up
>       </button>
>     </div>
>   );
> }
>
> export default Character;
> ```
