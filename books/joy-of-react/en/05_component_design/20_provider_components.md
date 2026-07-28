# Provider Components

An application often has several unrelated values that belong in Context:

```jsx
import { createContext, useState } from 'react';

export const UserContext = createContext(null);
export const ThemeContext = createContext(null);
export const PlaybackRateContext = createContext(null);

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const [playbackRate, setPlaybackRate] = useState(1);

  return (
    <UserContext value={user}>
      <ThemeContext value={theme}>
        <PlaybackRateContext value={playbackRate}>
          <Homepage />
        </PlaybackRateContext>
      </ThemeContext>
    </UserContext>
  );
}
```

It may be tempting to combine everything:

```jsx
export const AppContext = createContext(null);

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const [playbackRate, setPlaybackRate] = useState(1);

  return (
    <AppContext value={{ user, theme, playbackRate }}>
      <Homepage />
    </AppContext>
  );
}
```

One large context is shorter in a toy example, but it couples unrelated concerns. Any change creates a new overall value and can update consumers that only care about another field. It also makes the context API grow indefinitely.

Prefer contexts organized around cohesive concerns:

- user identity, permissions, and account actions;
- theme name, tokens, and theme actions;
- playback rate and playback controls.

Splitting contexts improves readability and gives each concern its own update boundary. Do not split mechanically into one context per primitive value; group values that change together and form one coherent API.

## Extracting a provider component

As a concern grows, `App` can become crowded with its state, effects, data fetching, and action functions. A **provider component** moves that implementation behind a small component boundary.

Here is a complete user provider:

```jsx
// UserProvider.js
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

const UserContext = createContext(null);

export function UserProvider({
  initialUser = null,
  children,
}) {
  const [user, setUser] = useState(initialUser);

  const logOut = useCallback(() => {
    setUser(null);
  }, []);

  const editProfile = useCallback((updates) => {
    setUser((currentUser) => {
      if (currentUser === null) {
        return currentUser;
      }

      return {
        ...currentUser,
        ...updates,
      };
    });
  }, []);

  const value = useMemo(() => {
    return {
      user,
      logOut,
      editProfile,
    };
  }, [user, logOut, editProfile]);

  return (
    <UserContext value={value}>
      {children}
    </UserContext>
  );
}

export function useUser() {
  const context = useContext(UserContext);

  if (context === null) {
    throw new Error(
      'useUser must be used inside UserProvider'
    );
  }

  return context;
}
```

The provider owns the state and account actions. In a real application it could also own a query Hook, authentication subscription, or persistence effect. Consumers do not need to know how those details are implemented:

```jsx
// AccountDropdown.js
import { useUser } from './UserProvider';

function AccountDropdown() {
  const {
    user,
    logOut,
  } = useUser();

  if (user === null) {
    return <a href="/login">Log in</a>;
  }

  return (
    <div>
      <span>{user.email}</span>
      <button type="button" onClick={logOut}>
        Log out
      </button>
    </div>
  );
}

export default AccountDropdown;
```

`UserContext` stays private to the module. Exporting a focused `useUser` Hook gives consumers a stable API and produces a useful error when the provider is missing.

## Composing providers in the application root

`App` now describes structure rather than implementation details:

```jsx
import Homepage from './Homepage';
import {
  UserProvider,
} from './UserProvider';
import {
  ThemeProvider,
} from './ThemeProvider';
import {
  PlaybackRateProvider,
} from './PlaybackRateProvider';

function App() {
  return (
    <UserProvider>
      <ThemeProvider>
        <PlaybackRateProvider>
          <Homepage />
        </PlaybackRateProvider>
      </ThemeProvider>
    </UserProvider>
  );
}

export default App;
```

Provider nesting is normal. The order only matters when one provider reads another context. If `ThemeProvider` needs user preferences, for example, `UserProvider` must be above it.

This pattern offers three practical benefits:

1. State, effects, actions, and Context for one concern live together.
2. Consumers depend on a small custom Hook instead of internal wiring.
3. The application root exposes the major capabilities available to its subtree.

## Choosing context boundaries

Context is not automatically “global”. A provider can wrap the entire application, one route, one form, or a single compound component. Place it at the lowest ancestor that covers every real consumer.

If one context contains frequently changing state and stable actions, consumers that only need the actions will still update when the combined value changes. In performance-sensitive cases, splitting state and actions into separate contexts can create a more useful subscription boundary. Measure first; the next lesson explains how Context updates interact with memoization.
