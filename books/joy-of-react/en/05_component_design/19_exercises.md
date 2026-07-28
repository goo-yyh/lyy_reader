# Exercises

## Replace prop drilling with Context

Update the component tree from the previous lesson so `ModuleList` reads the current user from Context instead of receiving it through `DashboardLayout` and `DashboardPage`.

### Acceptance criteria

- Create `UserContext` in its own module with `null` as the fallback.
- `App` provides the current `user`.
- `ModuleList` reads the user from Context.
- Remove the unused `user` prop from intermediate layout components.
- `AccountDropdown` may continue receiving `user` directly because it is an immediate child of `App`.
- Throw a useful error if the consumer Hook is used outside the provider.

### Solution

```jsx
// user-context.js
import {
  createContext,
  useContext,
} from 'react';

export const UserContext = createContext(null);

export function useCurrentUser() {
  const context = useContext(UserContext);

  if (context === null) {
    throw new Error(
      'useCurrentUser must be used inside UserContext'
    );
  }

  return context.user;
}
```

```jsx
// App.js
import React from 'react';

import AccountDropdown from './AccountDropdown';
import DashboardLayout from './DashboardLayout';
import { UserContext } from './user-context';
import useUser from './use-user';

function App() {
  const user = useUser();

  return (
    <UserContext value={{ user }}>
      <AccountDropdown user={user} />
      <DashboardLayout />
    </UserContext>
  );
}

export default App;
```

```jsx
// ModuleList.js
import React from 'react';

import { useCurrentUser } from './user-context';

function ModuleList() {
  const user = useCurrentUser();

  return (
    <p>
      User email: {user?.email || 'Not provided'}
    </p>
  );
}

export default ModuleList;
```

`AccountDropdown` does not need to switch to Context merely because the value is available there. A direct prop clearly expresses the dependency and does not require an extra subscription. Context becomes useful on the deeper path because it removes forwarding from components that do not use `user`.

The context value wraps `user` in an object so `null` can continue to represent a signed-out or loading user. The outer `null` fallback remains available to detect a missing provider.
