# 多步骤签名

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.07-multi-step-signup

在这个挑战中,你会建立一个多步骤的注册表:

具体来说,我们将集中关注这一挑战的前端部分:可用性,状态管理和组件架构. 我们不会担心在任何地方提交数据。

您不会从零开始建造它; 大部分的标记和样式已经提供( 尽管您需要做一些调整) 。 你的首要工作是让它互动 管理国家

## 困难

这是一个有点困难的挑战, 有很多小的怪胎。 这么说,我 *believe* 我们覆盖所有你需要知道的 在课程。

不像以前的挑战,你可能需要调整 CSS 这个

## 规则

- 不允许额外的第三方包件.
  
  - 联合国
    
    clsx 语录
    
    已包含公用软件包,以方便应用多种软件包 CSS 分类为元素。
- 随便你挑什么

## 游戏场

**Acceptance Criteria:**

- 一次只显示表单的1级.
- 头部有台阶列表. 用户应能够点击每个项目跳到适当的步骤。
- 底部的"继续"按钮应让用户进入下一步,
  
  若为
  
  他们成功完成了目前的步骤。
- 当用户处于最后一步时,"Contine"按钮应当改为"Submit". 单击按钮应触发 a
  
  窗口提醒
  
  ,作为向后端发送数据的占位符。
- "重置"按钮应清除所有窗体数据,并将用户带回第1步.
- 最后的结果应该对键盘用户以及使用屏幕阅读器的人有效.
- 你应该考虑一下整个组件结构
  
  随意提取您认为合适的新组件, 或者重构任何提供的代码 。 假装你在做这个工作,你需要做什么才能做好这个代码的制作准备?

```html
import React from 'react';
import clsx from 'clsx';

import StepList from './StepList';
import styles from './SignupForm.module.css';

function SignupForm() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <StepList />
      </header>

      <section className={styles.step}>
        <h2>Personal Information</h2>

        <label>Preferred name:</label>
        <input type="text" />

        <label>Email address:</label>
        <input type="email" />
      </section>

      <section className={styles.step}>
        <h2>Select Plan</h2>

        <ul className={styles.planList}>
          <li>
            <input type="radio" name="plan" value="trial" />
            <label>
              <span className={styles.planTitle}>
                Free Trial
              </span>
              <p>
                Start a 2-week free trial, to test the
                application out and see what you think.
              </p>
            </label>
          </li>
          <li>
            <input
              type="radio"
              name="plan"
              value="advanced"
            />
            <label>
              <span className={styles.planTitle}>
                Advanced Package
              </span>
              <p>
                Take advantage of the full suite of tools.
                For students and professionals.
              </p>
            </label>
          </li>
          <li>
            <input type="radio" name="plan" value="team" />
            <label>
              <span className={styles.planTitle}>
                Team Package
              </span>
              <p>
                Onboard the entire team, for incredible
                synergy and productivity across the
                organization.
              </p>
            </label>
          </li>
        </ul>
      </section>

      <section className={styles.step}>
        <h2>Order Summary</h2>

        <dl>
          <dt>Name:</dt>
          <dd>J. Smith</dd>
          <dt>Email:</dt>
          <dd>smith@acme.test</dd>
          <dt>Plan:</dt>
          <dd>Free Trial</dd>
        </dl>
      </section>

      <section className={styles.actions}>
        <button
          className={clsx(styles.btn, styles.secondary)}
        >
          Reset
        </button>
        <button
          className={clsx(styles.btn, styles.primary)}
        >
          Continue »
        </button>
      </section>
    </div>
  );
}

export default SignupForm;
```

> 提示
>
> 我们要追踪哪个步骤目前活跃在一个新的状态变量中. 这样,我们可以有条件地使每个 `<section>` 元素,基于它们是否是当前活跃的步骤.
>
> 您可以将当前步骤作为字符串保存( R)`"info"`)或数字(`1`). 我觉得用数字工作更好

> 提示
>
> 用户点击顶部的编号列表项目之一时,应当跳转到选定的步骤. 为了让键盘可以访问,你会想使用 `<button>` 标记。
>
> 按钮带有内置样式,但您可以用 CSS在我的方法,我移动了 `stepListItem` 分类到此新按钮, 并添加一些声明 :
>
> ```css
> .stepListItem {
>   display: flex;
>   flex-direction: column;
>   align-items: center;
>   gap: 8px;
>   width: 5rem;
>   font-size: 0.875rem;
>   color: hsl(240deg 100% 92%);
>   text-transform: uppercase;
>   font-weight: 500;
>   opacity: 0.6;
>   border: none;
>   background: transparent;
> }
> ```

> 提示
>
> 我们提供的启动码是缺少一个 `<form>` 标记。 为了最佳的可用性,我们想把所有三个步骤都用一个形式包起来,并使用“提交”活动。 这样,用户就可以使用"Enter"键来提交表单(当一个输入被聚焦).
>
> 在我的方法,我换了顶级 `<div className={styles.wrapper}>` 改为 a `<form>`.

> 提示
>
> 这项挑战最困难的部分之一是确保用户在提交最后步骤之前必须输入所有数据。
>
> 我们可以通过增加 `required` 属性 `<input>` 标记。 但用户仍可通过点击顶部的"3"跳跃到第三步,而不提供名称/电子邮件/计划.
>
> 理想的情况是,我们应该阻止用户进入下一步,直到他们输入该步骤所需的全部信息。

## 我的尝试

> 视频跳过 。

> 尝试代码
>

>
> 因此,回顾一下,我其实不 超级满意我的尝试。
>
> 用户可以在不提供姓名/电子邮件的情况下跳过第二步,这感觉很奇怪的UX. 我认为我们应该阻止这种情况发生,而不是在步骤3的最后"投降"中处理它.
>
> 为了工作,我需要做这样的事情 `StepList` 组件 :
>
> ```jsx
> <StepList
>   steps={[
>     { value: 1, label: 'Info' },
>     { value: 2, label: 'Plan' },
>     { value: 3, label: 'Summary' },
>   ]}
>   currentStep={step}
>   handleChangeStep={(newStep) => {
>     const completedStep1 = name && email && email.includes('@');
>
>     if (newStep >= 2 && !completedStep1) {
>       window.alert('Please provide a name and email before proceeding.')
>       return;
>     }
>
>     if (newStep >= 3 && !plan) {
>       window.alert('Please select a plan before proceeding.')
>       return;
>     }
>
>     setStep(newStep);
>   }}
> />
> ```
>
> 基本上,我们会检查他们是否 被授权跳到选定的步骤, 如果不是,我们会告诉他们什么是问题。 这比禁用按钮要好,因为它们向用户提供反馈.
>
> 我用着 `window.alert` 为了方便,但实际上,我们想 这样做与定制的UI,像 `<Toast>` 组件。 而不是打电话 `window.alert()`我们可以打电话 `setError("Please select a plan before proceeding")`,然后做一个祝酒,如果 `error` 状态存在。
>
> 此外,在尝试录影带中,我忘了制定所需的“计划”,即 `<input />` 无线电按钮。 我忘了加决赛 `window.alert` 显示提交的数值。
>
> 这是我的尝试代码,包括这些改进:
>
> ```html
> import React from 'react';
> import clsx from 'clsx';
>
> import StepList from './StepList';
> import styles from './SignupForm.module.css';
>
> const PLANS = [
>   {
>     value: 'trial',
>     label: 'Free Trial',
>     description:
>       'Start a 2-week free trial, to test the application out and see what you think.',
>   },
>   {
>     value: 'advanced',
>     label: 'Advanced Package',
>     description:
>       'Take advantage of the full suite of tools. For students and professionals.',
>   },
>   {
>     value: 'team',
>     label: 'Team Package',
>     description:
>       'Onboard the entire team, for incredible synergy and productivity across the organization.',
>   },
> ];
>
> function SignupForm() {
>   const [step, setStep] = React.useState(1);
>
>   const [name, setName] =
>     React.useState('');
>   const [email, setEmail] =
>     React.useState('');
>
>   const [plan, setPlan] =
>     React.useState(null);
>
>   const isFinalStep = step === 3;
>   const selectedPlanData = PLANS.find(
>     (p) => p.value === plan
>   );
>
>   function handleResetForm() {
>     setName('');
>     setEmail('');
>     setPlan(null);
>
>     setStep(1);
>   }
>
>   function handleSubmitForm(event) {
>     event.preventDefault();
>     const nextStep = step + 1;
>
>     if (isFinalStep) {
>       if (!name || !email) {
>         window.alert('missing data');
>         return;
>       }
>
>       window.alert(`Submitted:
>
> Name: ${name}
> Email: ${email}
> Plan: ${selectedPlanData?.label || 'None'}
>       `);
>
>       /*
>         In a real application, this is where we would send the data to the server, something like this:
>
>         fetch('/api/signup', {
>           method: 'POST',
>           body: JSON.stringify({
>             name,
>             email,
>             plan,
>           })
>         })
>       */
>       return;
>     }
>
>     setStep(nextStep);
>   }
>
>   function handleChangeStep(newStep) {
>     const completedStep1 =
>       name &&
>       email &&
>       email.includes('@');
>
>     if (
>       newStep >= 2 &&
>       !completedStep1
>     ) {
>       window.alert(
>         'Please provide a name and email before proceeding.'
>       );
>       return;
>     }
>
>     if (newStep >= 3 && !plan) {
>       window.alert(
>         'Please select a plan before proceeding.'
>       );
>       return;
>     }
>
>     setStep(newStep);
>   }
>
>   return (
>     <form
>       className={styles.wrapper}
>       onSubmit={handleSubmitForm}
>     >
>       <header className={styles.header}>
>         <StepList
>           steps={[
>             {
>               value: 1,
>               label: 'Info',
>             },
>             {
>               value: 2,
>               label: 'Plan',
>             },
>             {
>               value: 3,
>               label: 'Summary',
>             },
>           ]}
>           currentStep={step}
>           handleChangeStep={handleChangeStep}
>         />
>       </header>
>
>       {step === 1 && (
>         <StepOne
>           name={name}
>           email={email}
>           setName={setName}
>           setEmail={setEmail}
>         />
>       )}
>
>       {step === 2 && (
>         <section className={styles.step}>
>           <h2>Select Plan</h2>
>
>           <RadioGroup
>             values={PLANS}
>             currentValue={plan}
>             handleChangeValue={(
>               newPlan
>             ) => {
>               setPlan(newPlan);
>             }}
>           />
>         </section>
>       )}
>
>       {step === 3 && (
>         <section className={styles.step}>
>           <h2>Order Summary</h2>
>
>           <dl>
>             <dt>Name:</dt>
>             <dd>{name}</dd>
>             <dt>Email:</dt>
>             <dd>{email}</dd>
>             <dt>Plan:</dt>
>             <dd>
>               {selectedPlanData?.label ||
>                 '(None selected)'}
>             </dd>
>           </dl>
>         </section>
>       )}
>
>       <section className={styles.actions}>
>         <button
>           type="button"
>           className={clsx(
>             styles.btn,
>             styles.secondary
>           )}
>           onClick={handleResetForm}
>         >
>           Reset
>         </button>
>         <button
>           className={clsx(
>             styles.btn,
>             styles.primary
>           )}
>         >
>           {isFinalStep
>             ? 'Submit'
>             : 'Continue »'}
>         </button>
>       </section>
>     </form>
>   );
> }
>
> function StepOne({
>   name,
>   email,
>   setName,
>   setEmail,
> }) {
>   const id = React.useId();
>
>   return (
>     <section className={styles.step}>
>       <h2>Personal Information</h2>
>
>       <label htmlFor={`name-${id}`}>
>         Preferred name:
>       </label>
>       <input
>         type="text"
>         required={true}
>         id={`name-${id}`}
>         value={name}
>         onChange={(event) => {
>           setName(event.target.value);
>         }}
>       />
>
>       <label htmlFor={`email-${id}`}>
>         Email address:
>       </label>
>       <input
>         type="email"
>         required={true}
>         id={`email-${id}`}
>         value={email}
>         onChange={(event) => {
>           setEmail(event.target.value);
>         }}
>       />
>     </section>
>   );
> }
>
> function RadioGroup({
>   values,
>   currentValue,
>   handleChangeValue,
> }) {
>   const id = React.useId();
>
>   return (
>     <ul className={styles.planList}>
>       {values.map(
>         ({ value, label, description }) => {
>           const optionId = `radio-group-${id}-${value}`;
>
>           return (
>             <li key={value}>
>               <input
>                 type="radio"
>                 id={optionId}
>                 required={true}
>                 name={id}
>                 value={value}
>                 checked={
>                   value === currentValue
>                 }
>                 onChange={() => {
>                   handleChangeValue(value);
>                 }}
>               />
>               <label htmlFor={optionId}>
>                 <span
>                   className={
>                     styles.planTitle
>                   }
>                 >
>                   {label}
>                 </span>
>                 <p>{description}</p>
>               </label>
>             </li>
>           );
>         }
>       )}
>     </ul>
>   );
> }
>
> export default SignupForm;
> ```
