# 练习

## Bastions and Basilisks 升级错误

假设你正在开发浏览器角色扮演游戏 *Bastions and Basilisks*。角色升级时，提示框显示了错误的属性值。

任务是修复这个问题。

**验收条件：**

- 点击“Level up”按钮后，弹出的提示框应显示力量、敏捷和智力更新后的值。
- 例如，第一次点击后，力量应显示为 7，而不是 6。

**解答：**

> 解答代码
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
