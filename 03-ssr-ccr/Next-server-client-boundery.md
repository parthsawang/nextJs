# Next.js: The Server and Client Boundary

A plain-English explanation of https://nextjs.org/docs/app/guides/server-and-client-boundary

The examples below are written for these notes.

## 1. The basic idea

React Server Components (RSC) divide your app into two kinds of code:

- **Server Components** run only on the server. Their code is never sent to the browser. This is the default in the App Router.
- **Client Components** are for interactivity. Their code is sent to the browser.

Both live in one component tree. The server turns that tree into the **RSC Payload**, a serialized description of the UI. It holds the server-rendered output, placeholders (references) showing where Client Components go, and the props for them.

A **module graph** is the map of which files import which. There is a server graph and a client graph. A file used by both is compiled once for each.

**Before RSC:** all component code went to the browser, even if it was also rendered to HTML on the server. **Hydration** is the step where React attaches behavior to that HTML.

## 2. Rendering environments

The name "Client Component" is a little misleading.

| Component | Runs on server | Runs in browser |
|---|---|---|
| Server Component | Yes | No |
| Client Component | Yes | Yes |

```tsx
'use client'

export default function Hello() {
  console.log('render')
  return <p>Hello</p>
}
```

- **Opening the page directly:** the log appears in the terminal and then in the browser console.
- **Navigating to it inside the app:** it renders in the browser, with no server HTML for that step.

HTML can be produced in three ways:

| Method | When HTML is made |
|---|---|
| SSG (Static Site Generation) | At build time |
| ISR (Incremental Static Regeneration) | Regenerated after the build |
| SSR (Server-Side Rendering) | On each request |

Keep two terms apart. **Server-rendered** is about how the HTML was made. **Server Component** is about where the code runs.

**SEO:** both component types can put content into the first HTML. Content that appears only after a click or other event is missing for crawlers that don't run JavaScript.

## 3. How data enters the tree

**Older approach:** `getStaticProps` or `getServerSideProps` fetched data first, then passed it down as props.

**With Server Components:** the component can read a database, files or secrets while it renders, without a separate API route.

```tsx
export default async function Page() {
  const users = await db.user.findMany() // server only
  return <UserList names={users.map((u) => u.name)} />
}
```

**Be careful:** anything passed as a prop to a Client Component reaches the browser. Pass only the fields you need, never passwords or keys.

**Streaming:** you don't have to `await` everything. Start the request on the server and pass the unfinished promise to a Client Component.

```tsx
// page.tsx (Server Component)
<Suspense fallback={<p>Loading...</p>}>
  <Comments promise={getComments()} />
</Suspense>

// comments.tsx
'use client'
import { use } from 'react'

export function Comments({ promise }) {
  const comments = use(promise)
  return <p>{comments.length} comments</p>
}
```

The fallback shows until the data arrives. Fetching in the browser is still useful when the request depends on user input or browser-only state.

**Caching:** identical `fetch` calls during one server render are reused. With Cache Components, a function or component can be cached and refreshed on its own.

## 4. State and interactivity

Server Components can't use `useState`, `useEffect` or event handlers such as `onClick`, because their code never reaches the browser. To update their output, the server renders them again (navigation, refresh or revalidation), and React applies the changes to the page.

You don't always need a Client Component. The browser already handles:

- `<details>` opening and closing
- `<form>` submitting to a Server Function through `action`
- `<video controls>` playing and pausing

Use a Client Component when you need state that changes in the browser: a controlled input, live search or drag and drop.

## 5. Crossing the boundary

Put `'use client'` at the top of a file, before the imports, to mark an entry point into client code.

- **Code crosses through imports.** Everything a client file imports joins the browser bundle.
- **Data crosses through props.** It must be serializable (convertible into a form that can be sent).

| Prop from Server to Client | Allowed? |
|---|---|
| Strings, numbers, plain objects, arrays | Yes |
| Rendered JSX, such as `children` | Yes |
| Promises | Yes |
| Server Function (`'use server'`) | Yes, as a reference |
| Ordinary function, such as `onClick` | No, it throws |

For function props, the TypeScript plugin expects the name `action` or one ending in `Action`.

### Server content inside a Client Component

```tsx
// page.tsx (Server Component)
<Modal>
  <Cart />  {/* stays a Server Component */}
</Modal>
```

`Modal` is a Client Component. It receives the finished output of `Cart`, not its code.

### Owner and parent

- **Owner:** the component whose code writes the JSX. Here, `Page` owns `Cart`.
- **Parent:** the component that contains it in the tree. Here, `Modal` is the parent.

The owner matters for where the code runs.

### Compound components

A pattern like `Menu.Item` breaks if a Server Component imports `Menu` from a client file. It gets only a reference, so `Menu.Item` is `undefined`.

```tsx
// Works from a Server Component: named exports
import { Menu, MenuItem } from './menu'
```

### Where to put 'use client'

- Only the entry file needs it. Files imported from there are client code too.
- To keep a shared component unchanged, make a small wrapper file with `'use client'` that imports it.
- If client-only code is used without a boundary, the compiler shows where to add it.

## 6. What to read next

- Server and Client Components
- The `use client` directive
- Fetching Data
- Rendering Philosophy

## Quick revision

1. Server Components are the default, and their code stays on the server.
2. Client Components run on both the server and the browser.
3. Imports move code to the client; props move data.
4. Never pass secrets as props.
5. Pass Server Components as `children` to nest them inside Client Components.
6. Add `'use client'` only where interactivity begins.