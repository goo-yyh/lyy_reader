# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.03-syntax-exercises

## 通过用户对象

让我们更新来自 [a couple lessons ago](https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.01-prop-drilling) 这样它就用上下文了!

**Acceptance Criteria:**

- 在 App.js 中创建新的上下文,使
  
  用户
  
  所有其他组件可用的状态变量
- 那个
  
  模块课程
  
  组件应提取
  
  用户
  
  而不是通过道具接收
- 无需更新
  
  账户降级
  
  ,它可以继续收到
  
  用户
  
  通过道具。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> // App.js
> import React from 'react';
>
> import useUser from './use-user.hook';
> import AccountDropdown from './AccountDropdown';
> import CourseIndexLayout from './CourseIndexLayout';
>
> export const UserContext = React.createContext();
>
> function App() {
>   const user = useUser();
>
>   return (
>     <UserContext.Provider value={user}>
>       <AccountDropdown user={user} />
>       <CourseIndexLayout />
>     </UserContext.Provider>
>   );
> }
>
> export default App;
> ```
>
> ```jsx
> // ModuleLessons.js
> import React from 'react';
>
> import { UserContext } from './App'
>
> function ModuleLessons() {
>   const user = React.useContext(UserContext);
>
>   return (
>     <>
>       User email: {user?.email || 'Not provided'}
>     </>
>   );
> }
>
> export default ModuleLessons;
> ```

> 为什么不使用上下文 `AccountDropdown`?
>
> 几个学生问道: 现在我们建立了 `UserContext`我们不应该更新 `AccountDropdown` 组件,这样它也能从上下文中吸引用户?
>
> 当然 *could* 这样做,但从我的观点来看, 这会使代码 变得更复杂一些 没有任何真正的好处。
>
> 不管怎样 `AccountDropdown` 将获得完全相同的 `user` 对象。 唯一的区别在于它是否被直接传递,或者它是否通过我们的秘密隧道系统漏出. 在数据没有通过几层组件钻孔的情况下, 我宁愿通过道具传递, 即使通过上下文已经提供了同样的数据。
