# Next.js: Server-Side Rendering vs Client-Side Rendering

## 1. Overview

The main question is **where the page content is built**.

- **Server-side rendering (SSR):** The server gets the data, builds the HTML and sends a ready page to the browser.
- **Client-side rendering (CSR):** The browser first gets a loading screen, then JavaScript gets the data and shows it.

The examples use the **App Router** (the `app/` folder), where every component is a Server Component by default.

## 2. Browser interaction flow

### Server-side rendering

```mermaid
sequenceDiagram
    actor U as User
    participant B as Browser
    participant S as Next.js server
    participant A as API / Database
    U->>B: Opens /users
    B->>S: Request page
    S->>A: Fetch data
    A-->>S: Return data
    S-->>B: HTML with user names
    B->>U: Shows names
    Note over B: JavaScript hydrates client parts
```

### Client-side rendering

```mermaid
sequenceDiagram
    actor U as User
    participant B as Browser
    participant S as Next.js server
    participant A as API
    U->>B: Opens /users-client
    B->>S: Request page
    S-->>B: HTML with "Loading..."
    B->>U: Shows "Loading..."
    Note over B: JavaScript hydrates, useEffect runs
    B->>A: Fetch data
    A-->>B: Return data
    B->>U: Shows names
```

## 3. SSR example

```jsx
// app/users/page.js
export default async function UsersPage() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    cache: 'no-store', // get fresh data on every request
  });
  if (!res.ok) throw new Error('Failed to load users');
  const users = await res.json();

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

No `useState` or `useEffect` is needed.

## 4. CSR example

```jsx
// app/users-client/page.js
'use client';
import { useState, useEffect } from 'react';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load users');
        return res.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

> `'use client'` does not mean "runs only in the browser". Next.js still creates the first HTML on the server.

## 5. Comparison

| Point | SSR | CSR |
|---|---|---|
| First load of data | Usually faster | Shows loading first |
| SEO | Very good | Weaker for fetched data |
| Clicks, state, hooks | Needs a Client Component | Yes |
| Secret API keys | Safe in server code | Not safe |
| Good for | Blogs, product pages | Search boxes, live filters, dashboards |

## 6. Using both together

Keep the page on the server and make only the interactive part a Client Component.

```jsx
// app/product/LikeButton.js
'use client';
import { useState } from 'react';

export default function LikeButton() {
  const [likes, setLikes] = useState(0);
  return <button onClick={() => setLikes(likes + 1)}>👍 {likes}</button>;
}
```

```jsx
// app/product/page.js  (Server Component)
import LikeButton from './LikeButton';

export default function ProductPage() {
  return (
    <main>
      <h1>My Product</h1>
      <LikeButton />
    </main>
  );
}
```

**Simple rule:** use the server by default. Add `'use client'` only when you need clicks, hooks or browser features such as `localStorage`.

## 7. Practice

1. Run the app and open `/users` and `/users-client`.
2. Right-click and choose **View Page Source** on each.
3. Check where the user names appear.