# 挑战：无障碍多步骤表单

构建一个包含个人信息、方案选择和检查确认的三步注册流程。练习重点是状态所有权、渐进式验证、导航和焦点管理。

## 验收标准

- 一次只渲染一个步骤，同时保留已输入数据。
- 只有当前步骤通过原生表单验证后才能继续。
- 可以前往当前步骤和已经到达过的步骤，但不能跳到尚未验证的未来步骤。
- 最后一步显示摘要，并用规范化数据调用 `onSubmit`。
- 重置所有字段并返回第一步。
- 使用标签、包含 legend 的 fieldset、真实按钮和有意义的当前步骤标记。
- 导航后把焦点移动到新步骤标题。
- 不要把警告框作为唯一反馈方式。

## 提示

1. 把字段值和当前步骤保存在父组件中。
2. 分别记录已经验证到的最远步骤和当前显示步骤。
3. 一个 `<form>` 可以在不同步骤渲染不同控件。原生 `required` 和 `type="email"` 验证会作用于当前渲染的控件。
4. 为标题设置 `tabIndex={-1}`，代码就能聚焦它，又不会把它加入正常 Tab 顺序。

## 参考实现

```jsx
import * as React from 'react';

const STEPS = ['Profile', 'Plan', 'Review'];
const PLANS = [
  { value: 'starter', label: 'Starter' },
  { value: 'professional', label: 'Professional' },
  { value: 'team', label: 'Team' },
];

function SignupForm({ onSubmit }) {
  const [step, setStep] = React.useState(0);
  const [furthestStep, setFurthestStep] = React.useState(0);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [plan, setPlan] = React.useState('');
  const headingRef = React.useRef(null);

  React.useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  function goToStep(nextStep) {
    if (nextStep <= furthestStep) {
      setStep(nextStep);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (step < STEPS.length - 1) {
      const nextStep = step + 1;
      setFurthestStep((current) =>
        Math.max(current, nextStep)
      );
      setStep(nextStep);
      return;
    }

    onSubmit({
      name: name.trim(),
      email: email.trim(),
      plan,
    });
  }

  function handleReset() {
    setName('');
    setEmail('');
    setPlan('');
    setStep(0);
    setFurthestStep(0);
  }

  const selectedPlan = PLANS.find(
    (option) => option.value === plan
  );

  return (
    <form onSubmit={handleSubmit} onReset={handleReset}>
      <nav aria-label="Signup progress">
        <ol>
          {STEPS.map((label, index) => (
            <li key={label}>
              <button
                type="button"
                disabled={index > furthestStep}
                aria-current={index === step ? 'step' : undefined}
                onClick={() => goToStep(index)}
              >
                {index + 1}. {label}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <p aria-live="polite">
        Step {step + 1} of {STEPS.length}
      </p>

      {step === 0 && (
        <section aria-labelledby="profile-heading">
          <h2
            id="profile-heading"
            ref={headingRef}
            tabIndex={-1}
          >
            Personal information
          </h2>

          <label htmlFor="preferred-name">Preferred name</label>
          <input
            id="preferred-name"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setFurthestStep(0);
            }}
          />

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setFurthestStep(0);
            }}
          />
        </section>
      )}

      {step === 1 && (
        <section aria-labelledby="plan-heading">
          <h2
            id="plan-heading"
            ref={headingRef}
            tabIndex={-1}
          >
            Select a plan
          </h2>

          <fieldset>
            <legend>Plan</legend>
            {PLANS.map((option) => (
              <label key={option.value}>
                <input
                  type="radio"
                  name="plan"
                  required
                  value={option.value}
                  checked={plan === option.value}
                  onChange={(event) => {
                    setPlan(event.target.value);
                    setFurthestStep((current) =>
                      Math.min(current, 1)
                    );
                  }}
                />
                {option.label}
              </label>
            ))}
          </fieldset>
        </section>
      )}

      {step === 2 && (
        <section aria-labelledby="review-heading">
          <h2
            id="review-heading"
            ref={headingRef}
            tabIndex={-1}
          >
            Review
          </h2>

          <dl>
            <dt>Name</dt>
            <dd>{name.trim()}</dd>
            <dt>Email</dt>
            <dd>{email.trim()}</dd>
            <dt>Plan</dt>
            <dd>{selectedPlan?.label}</dd>
          </dl>
        </section>
      )}

      <div>
        <button type="reset">Reset</button>
        <button type="submit">
          {step === STEPS.length - 1 ? 'Submit' : 'Continue'}
        </button>
      </div>
    </form>
  );
}

export default SignupForm;
```

## 边界情况与测试

分别在所有必填字段为空、邮箱无效和未选方案时尝试继续。返回前一步修改数据，确认检查页会更新。从每一步执行重置。只有用户有意激活两次时才应提交两次；真实网络请求还需要等待状态和服务端幂等机制。

自动化测试应覆盖导航后的焦点、被禁用的未来步骤按钮、后退后仍保留的值、传给 `onSubmit` 的数据，以及原生键盘操作。浏览器验证可以绕过，所以服务端验证仍然必不可少。
