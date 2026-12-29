# Next.js: Server and Client Boundary

> Beginner-friendly notes based on the Next.js App Router guide: Server
> and Client Boundary.

## 1. What is the Server and Client Boundary?

In Next.js App Router, components can run in two environments:

-   **Server:** Code runs on the server. It can access databases,
    private environment variables, and backend resources.
-   **Client:** Code runs in the browser. It can handle clicks, state,
    effects, browser APIs, and interactive UI.

The boundary is the point where server-rendered parts connect to
browser-interactive parts.

A useful mental model:

-   Server Components are best for fetching and preparing data.
-   Client Components are best for interaction.
-   A page can combine both.

## 2. Server Components by default

In the App Router, pages and layouts are Server Components by default.

``` tsx
// app/page.tsx
export default async function Page() {
  const response = await fetch("https://api.example.com/products");
  const products = await response.json();

  return (
    <main>
      <h1>Products</h1>
      {products.map((product: { id: number; name: string }) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </main>
  );
}
```

Why use a Server Component?

-   Fetch data close to the data source.
-   Keep secrets and private server-only logic out of the browser
    bundle.
-   Reduce the amount of JavaScript sent to the browser.
-   Render content on the server.

Important: Server Components are not the place for browser event
handlers or React client hooks such as `useState` and `useEffect`.

## 3. Client Components

Add the `"use client"` directive at the top of a file to mark it as a
Client Component entry point.

``` tsx
// app/components/counter.tsx
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

Use a Client Component when you need:

-   `useState`, `useEffect`, or other client-side React hooks.
-   Event handlers such as `onClick`, `onChange`, and `onSubmit`.
-   Browser APIs such as `window`, `localStorage`, or `navigator`.
-   Client-side interactions or effects.

`"use client"` does not mean that the component is rendered only in the
browser. On an initial page load, Next.js can still pre-render Client
Components to HTML on the server, then hydrate them in the browser so
they become interactive.

## 4. What does the boundary actually do?

Think of `"use client"` as declaring a client entry point.

When a module is marked with `"use client"`, its imports and the modules
it imports become part of the client-side module graph. In simple terms,
the dependency tree below that entry point is treated as client code.

Example:

``` tsx
// app/components/search-box.tsx
"use client";

import SearchInput from "./search-input";

export default function SearchBox() {
  return <SearchInput />;
}
```

`SearchInput` is imported by a Client Component, so it is included in
the client module graph.

Do not add `"use client"` to every component. Put the boundary as low
and as narrowly as practical, around the interactive part.

## 5. Recommended pattern: Server Component renders a Client Component

This is usually the best approach: fetch data on the server and pass the
data needed by an interactive component as props.

``` tsx
// app/products/page.tsx
import AddToCartButton from "./add-to-cart-button";

type Product = {
  id: number;
  name: string;
};

export default async function ProductsPage() {
  const response = await fetch("https://api.example.com/products");
  const products: Product[] = await response.json();

  return (
    <main>
      <h1>Products</h1>

      {products.map((product) => (
        <div key={product.id}>
          <p>{product.name}</p>
          <AddToCartButton productId={product.id} />
        </div>
      ))}
    </main>
  );
}
```

``` tsx
// app/products/add-to-cart-button.tsx
"use client";

export default function AddToCartButton({
  productId,
}: {
  productId: number;
}) {
  return (
    <button onClick={() => console.log("Add product", productId)}>
      Add to cart
    </button>
  );
}
```

The page fetches products on the server. The button handles the browser
interaction. The numeric `productId` is serializable, so it can cross
the boundary as a prop.

## 6. Props crossing the boundary must be serializable

When a Server Component passes props to a Client Component, those props
must be serializable by React.

Usually safe examples:

-   Strings
-   Numbers
-   Booleans
-   `null`
-   Arrays and plain objects containing serializable values

Avoid passing ordinary functions, database connection objects, or
complex class instances as props across the boundary.

For example, this is not a valid way to pass a normal server function to
a Client Component:

``` tsx
<ClientButton onClick={someServerFunction} />
```

A normal function cannot be serialized and sent to the browser. For
server-side mutations, use an appropriate Next.js mechanism such as a
Server Action, following the current Server Functions documentation.

## 7. Keep server-only code out of the client graph

Never import database clients, secret-bearing modules, or other
server-only dependencies into a Client Component.

Bad architecture:

``` tsx
"use client";

import { db } from "@/lib/database";

export default function Dashboard() {
  // Browser-side component importing a server database client
  return <div>Dashboard</div>;
}
```

Better architecture:

``` tsx
// app/dashboard/page.tsx (Server Component)
import { db } from "@/lib/database";
import DashboardClient from "./dashboard-client";

export default async function DashboardPage() {
  const users = await db.user.findMany({
    select: { id: true, name: true },
  });

  return <DashboardClient users={users} />;
}
```

``` tsx
// app/dashboard/dashboard-client.tsx
"use client";

type User = { id: string; name: string };

export default function DashboardClient({ users }: { users: User[] }) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

Only pass the data the browser needs. Do not pass secrets or sensitive
server objects.

## 8. Composition: pass Server Components as children

A Client Component can visually contain server-rendered content when the
Server Component creates that content and passes it through a slot such
as `children`.

``` tsx
// app/page.tsx (Server Component)
import InteractivePanel from "./interactive-panel";
import ServerContent from "./server-content";

export default function Page() {
  return (
    <InteractivePanel>
      <ServerContent />
    </InteractivePanel>
  );
}
```

``` tsx
// app/interactive-panel.tsx
"use client";

import { useState } from "react";

export default function InteractivePanel({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);

  return (
    <section>
      <button onClick={() => setOpen(!open)}>
        Toggle content
      </button>
      {open ? children : null}
    </section>
  );
}
```

``` tsx
// app/server-content.tsx
export default function ServerContent() {
  return <p>This content is rendered as a Server Component.</p>;
}
```

Key idea: the Client Component receives already-created React content
through `children`; it does not import the Server Component module
itself.

## 9. Common mistakes

1.  **Adding `"use client"` everywhere:** This expands the client module
    graph and can send more JavaScript than needed.
2.  **Using hooks in a Server Component:** Move the interactive portion
    into a Client Component.
3.  **Passing normal functions as props:** Props crossing the boundary
    need to be serializable, except supported Server Function patterns.
4.  **Importing database code into a Client Component:** Fetch on the
    server and pass safe data down.
5.  **Assuming Client Components never render on the server:** They can
    be pre-rendered on the initial load and hydrated in the browser.
6.  **Marking a whole page client-side for one button:** Keep the
    page/server data fetching on the server and extract only the button
    into a Client Component.

## 10. Quick decision guide

  -----------------------------------------------------------------------
  Requirement                         Recommended place
  ----------------------------------- -----------------------------------
  Fetch data from a database          Server Component

  Read a private environment variable Server-only code

  Handle a button click               Client Component

  Use `useState` or `useEffect`       Client Component

  Read `localStorage` or `window`     Client Component

  Render mostly static content        Server Component

  Add a small interactive widget to a Client Component nested inside a
  page                                Server Component
  -----------------------------------------------------------------------

## 11. Remember this

-   App Router pages and layouts are Server Components by default.
-   `"use client"` marks a client entry point; it is not needed in every
    child file.
-   The imports below a client entry point join the client module graph.
-   Server Components are ideal for data access and secure server-side
    work.
-   Client Components are ideal for interactivity and browser APIs.
-   Keep the boundary small.
-   Pass serializable data from Server Components to Client Components.
-   Prefer composition: let a Server Component pass server-rendered UI
    as `children` when appropriate.

## 12. Practice task

Build a small products page:

1.  Create `app/products/page.tsx` as an async Server Component.
2.  Fetch or define a list of products on the server.
3.  Create `AddToCartButton.tsx` with `"use client"`.
4.  Add a click handler to the button.
5.  Pass only the product ID and name (or other required serializable
    data) as props.
6.  Check that the page itself does not need `"use client"`.

**Self-check:** Can you explain why the page is a Server Component while
the button is a Client Component?
