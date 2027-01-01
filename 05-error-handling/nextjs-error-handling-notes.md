# Next.js Error Handling --- Learning & Revision Notes

> Based on the official Next.js App Router documentation:\
> https://nextjs.org/docs/app/getting-started/error-handling
>
> Examples use **JavaScript / JSX**, not TypeScript.

------------------------------------------------------------------------

## 1. Understanding Error Handling

An application can face errors while users interact with it. For
example:

-   A user submits an invalid form.
-   An API request fails.
-   A requested blog post does not exist.
-   A component crashes because of an unexpected bug.

Next.js divides errors into two broad categories:

  -----------------------------------------------------------------------
  Error category          Meaning                 Recommended handling
  ----------------------- ----------------------- -----------------------
  Expected errors         Errors that can happen  Handle explicitly and
                          during normal           return an error
                          application usage       state/message

  Uncaught exceptions     Unexpected errors       Throw the error and let
                          caused by bugs or       an Error Boundary show
                          failures that interrupt fallback UI
                          normal execution        
  -----------------------------------------------------------------------

### Important distinction

**Expected error:** The application understands what went wrong and can
respond normally.

**Unexpected error:** The application cannot continue rendering the
affected component tree safely, so an Error Boundary takes over.

------------------------------------------------------------------------

# Part A --- Handling Expected Errors

## 2. Expected Errors in Server Functions

### Problem statement

Imagine a user is creating a blog post. They submit a form, but:

-   The title is missing.
-   The content is missing.
-   The API rejects the request.
-   The server cannot save the post.

These are expected outcomes of a form submission. We should show a
useful message instead of crashing the page.

### Solution

For expected errors in Server Functions:

1.  Validate the submitted data.
2.  Check whether the operation succeeded.
3.  Return an object describing the error.
4.  Read that returned state in the form UI using `useActionState`.

Do not use thrown errors as the normal way to report expected validation
or operation failures.

### Step 1: Create a Server Function

**`app/actions.js`**

``` js
'use server'

export async function createPost(prevState, formData) {
  const title = formData.get('title')
  const content = formData.get('content')

  // Validate the form data
  if (!title || !content) {
    return {
      message: 'Title and content are required.',
    }
  }

  // Example API request
  const res = await fetch('https://api.vercel.app/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title, content }),
  })

  if (!res.ok) {
    return {
      message: 'Failed to create post.',
    }
  }

  return {
    message: 'Post created successfully!',
  }
}
```

### Step 2: Use `useActionState` in the Client Component

**`app/ui/form.jsx`**

``` jsx
'use client'

import { useActionState } from 'react'
import { createPost } from '@/app/actions'

const initialState = {
  message: '',
}

export default function Form() {
  const [state, formAction, pending] = useActionState(
    createPost,
    initialState
  )

  return (
    <form action={formAction}>
      <label htmlFor="title">Title</label>
      <input id="title" name="title" required />

      <label htmlFor="content">Content</label>
      <textarea id="content" name="content" required />

      {state?.message && (
        <p aria-live="polite">{state.message}</p>
      )}

      <button disabled={pending}>
        {pending ? 'Creating...' : 'Create Post'}
      </button>
    </form>
  )
}
```

### Understanding `useActionState`

``` js
const [state, formAction, pending] = useActionState(
  createPost,
  initialState
)
```

  Value          Meaning
  -------------- ---------------------------------------------------
  `state`        Latest state returned by the Server Function
  `formAction`   Function passed to the form's `action` prop
  `pending`      Indicates whether the action is currently running

### Execution flow

1.  User fills in the form.
2.  User clicks the submit button.
3.  The form invokes `formAction`.
4.  Next.js executes the Server Function.
5.  The Server Function validates the data and performs the operation.
6.  It returns a state object.
7.  `useActionState` updates `state`.
8.  The UI displays the returned message.

### Key takeaway

Expected errors are represented as **return values**, not thrown
exceptions.

> Note: HTML `required` validation improves the user experience, but
> server-side validation is still necessary because client-side
> validation can be bypassed.

------------------------------------------------------------------------

## 3. Expected Errors in Server Components

### Problem statement

Imagine a Server Component fetches posts from an API.

Sometimes:

-   The API is unavailable.
-   The server returns a non-success HTTP status.
-   The requested data cannot be retrieved.

Should we throw an exception for every failed API response?

Not necessarily. If the failure is an expected part of the application's
operation, handle it explicitly.

### Solution

Check the response status and conditionally render an error message.

**`app/posts/page.jsx`**

``` jsx
export default async function PostsPage() {
  const res = await fetch('https://api.vercel.app/posts')

  if (!res.ok) {
    return <p>There was an error loading posts.</p>
  }

  const posts = await res.json()

  return (
    <div>
      <h1>Posts</h1>

      {posts.map((post) => (
        <div key={post.id}>
          <h2>{post.title}</h2>
        </div>
      ))}
    </div>
  )
}
```

### How it works

-   `fetch()` makes the request.
-   `res.ok` tells us whether the HTTP response has a successful status.
-   If it is false, the component returns an error UI.
-   Otherwise, the component parses and renders the data.

### Important distinction: HTTP errors vs thrown errors

`fetch()` does not normally throw just because the server responds with
an HTTP error status such as 404 or 500.

You need to check `res.ok`.

However, network failures can reject the `fetch()` promise. Those are
not handled by the `res.ok` check and may need a different
error-handling strategy.

### Key takeaway

Use conditional rendering for expected data-fetching failures. Use
thrown errors and Error Boundaries for unexpected failures that should
interrupt rendering.

------------------------------------------------------------------------

## 4. Handling Not Found Errors

### Problem statement

Imagine your application has dynamic blog routes:

``` text
/blog/first-post
/blog/second-post
/blog/unknown-post
```

The user opens `/blog/unknown-post`, but that post does not exist.

We should show a proper 404 UI rather than rendering an empty page or
displaying an unrelated error.

### Solution: `notFound()`

Next.js provides the `notFound()` function from `next/navigation`.

It stops rendering the current route segment and displays the closest
matching `not-found.js` UI.

### Step 1: Check whether the data exists

**`app/blog/[slug]/page.jsx`**

``` jsx
import { notFound } from 'next/navigation'

const posts = [
  { slug: 'first-post', title: 'First Post' },
  { slug: 'second-post', title: 'Second Post' },
]

export default async function BlogPost({ params }) {
  const { slug } = await params

  const post = posts.find((post) => post.slug === slug)

  if (!post) {
    notFound()
  }

  return <h1>{post.title}</h1>
}
```

### Step 2: Create the not-found UI

**`app/blog/[slug]/not-found.jsx`**

``` jsx
import Link from 'next/link'

export default function NotFound() {
  return (
    <div>
      <h1>404 - Post Not Found</h1>

      <p>The post you are looking for does not exist.</p>

      <Link href="/blog">
        Go back to blogs
      </Link>
    </div>
  )
}
```

### Execution flow

1.  User visits a dynamic route.
2.  Next.js provides the route parameters.
3.  The component searches for the requested post.
4.  If the post exists, render it.
5.  If the post does not exist, call `notFound()`.
6.  Next.js displays the nearest `not-found.jsx` UI.

### File placement

``` text
app/
└── blog/
    ├── [slug]/
    │   ├── page.jsx
    │   └── not-found.jsx
    └── page.jsx
```

### `notFound()` vs `error.js`

  -----------------------------------------------------------------------
  `notFound()`                        `error.js`
  ----------------------------------- -----------------------------------
  Handles missing resources/routes    Handles uncaught exceptions

  Explicitly called by your code      Activated when an error is thrown
                                      in the covered component tree

  Displays `not-found.js` UI          Displays `error.js` fallback UI
  -----------------------------------------------------------------------

### Key takeaway

Use `notFound()` when a requested resource does not exist. Do not treat
every missing resource as an unexpected application crash.

------------------------------------------------------------------------

# Part B --- Handling Uncaught Exceptions

## 5. Understanding Uncaught Exceptions

### Problem statement

Imagine a dashboard component depends on some data. Due to an unexpected
bug, the component throws an exception while rendering.

For example:

``` jsx
export default function Dashboard() {
  throw new Error('Something went wrong!')

  return <h1>Dashboard</h1>
}
```

The application cannot render this component normally.

We need a way to show a fallback UI instead of leaving the user with a
broken page.

### Solution: Error Boundaries

An Error Boundary catches errors in its child component tree and
displays fallback UI.

Next.js provides the special `error.js` file to create an Error Boundary
for a route segment.

------------------------------------------------------------------------

## 6. Nested Error Boundaries --- `error.js`

### Problem statement

Suppose your application has these routes:

``` text
/dashboard
/dashboard/settings
/dashboard/profile
```

If an unexpected error occurs inside the dashboard section, you may want
to show an error UI for that section rather than replacing the entire
application.

### Solution

Create an `error.js` file inside the route segment.

**`app/dashboard/error.jsx`**

``` jsx
'use client'

import { useEffect } from 'react'

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div>
      <h2>Something went wrong!</h2>

      <button onClick={() => reset()}>
        Try again
      </button>
    </div>
  )
}
```

> The special file convention is `error.js` (or `error.tsx`). Use that
> exact filename; the example above is written with JavaScript/JSX
> syntax.

### Understanding the code

#### 1. `'use client'`

``` js
'use client'
```

Error Boundary components must be Client Components because they use
client-side React features such as effects and event handlers.

#### 2. `error` prop

``` js
export default function Error({ error, reset })
```

The `error` prop contains information about the error that was caught.

You can use it for logging or diagnostics. Avoid exposing sensitive
internal error details to users.

#### 3. `useEffect`

``` js
useEffect(() => {
  console.error(error)
}, [error])
```

This logs the error when the error value changes.

In a production application, you can send error information to an
error-monitoring service.

#### 4. `reset`

``` js
<button onClick={() => reset()}>
  Try again
</button>
```

`reset()` attempts to recover by re-rendering the affected route
segment.

It does not guarantee that the underlying problem is fixed. If the same
error happens again, the fallback UI can appear again.

### File structure

``` text
app/
├── layout.jsx
├── page.jsx
└── dashboard/
    ├── layout.jsx
    ├── page.jsx
    ├── error.js
    ├── settings/
    │   └── page.jsx
    └── profile/
        └── page.jsx
```

### How nested error boundaries work

-   An error boundary handles errors in its covered child component
    tree.
-   If an error occurs, the nearest applicable boundary displays its
    fallback UI.
-   If a nested boundary cannot handle an error, it can bubble up to a
    parent boundary.
-   Different route segments can have their own error boundaries.

### Important layout behavior

A segment's `error.js` boundary wraps the segment's child content, but
does not catch errors thrown by that same segment's `layout.js` or
`template.js`.

To handle errors in a layout, a boundary higher in the route hierarchy
is needed. A root layout error requires the global error mechanism
discussed later.

### Key takeaway

`error.js` provides route-level error recovery. It allows one section of
the application to fail without necessarily taking down the entire
application.

------------------------------------------------------------------------

## 7. Component-Level Error Boundaries with `catchError`

### Problem statement

Sometimes you do not want an Error Boundary around an entire route
segment. You want to protect only one particular component or part of a
page.

### Solution

The documentation also describes `catchError` from `next/error` for
creating a component-level Error Boundary.

**`app/custom-error-boundary.jsx`**

``` jsx
'use client'

import { catchError } from 'next/error'

function ErrorFallback(props, { error, retry }) {
  return (
    <div>
      <h2>{props.title}</h2>

      <p>
        {error instanceof Error
          ? error.message
          : String(error)}
      </p>

      <button onClick={() => retry()}>
        Try again
      </button>
    </div>
  )
}

export default catchError(ErrorFallback)
```

Use the returned component as a wrapper:

**`app/some-component.jsx`**

``` jsx
import ErrorBoundary from './custom-error-boundary'

export default function SomeComponent() {
  return (
    <ErrorBoundary title="Dashboard Error">
      <DashboardWidget />
    </ErrorBoundary>
  )
}
```

### Difference between `error.js` and `catchError`

  -----------------------------------------------------------------------
  `error.js`                          `catchError`
  ----------------------------------- -----------------------------------
  Route-segment-level boundary        Component-level boundary

  Uses Next.js file convention        Creates a reusable boundary
                                      component

  Automatically applies to the        Wrap the specific component tree
  segment's child tree                you want to protect
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 8. What Error Boundaries Do Not Catch

This is an important interview topic.

Error Boundaries are designed to catch errors during rendering in their
child component tree.

They do not generally catch errors inside:

-   Event handlers.
-   Asynchronous code that runs after rendering, such as ordinary timers
    or promise callbacks.
-   Server-side rendering failures outside the boundary's supported
    mechanism.
-   Errors thrown by the Error Boundary itself.

### Example: Error inside an event handler

``` jsx
'use client'

import { useState } from 'react'

export default function Button() {
  const [error, setError] = useState(null)

  const handleClick = () => {
    try {
      throw new Error('Button operation failed')
    } catch (reason) {
      setError(reason)
    }
  }

  if (error) {
    return <p>Something went wrong: {error.message}</p>
  }

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  )
}
```

### Why do we use `try/catch` here?

The error happens after rendering, when the user clicks the button.

The Error Boundary does not automatically catch this event-handler
exception.

Therefore:

1.  Catch the error manually.
2.  Store it in React state.
3.  Render an appropriate error message.

### What about `startTransition`?

The documentation notes that unhandled errors inside `startTransition`
from `useTransition` will bubble up to the nearest Error Boundary.

Example:

``` jsx
'use client'

import { useTransition } from 'react'

export default function Button() {
  const [pending, startTransition] = useTransition()

  const handleClick = () => {
    startTransition(() => {
      throw new Error('Transition failed')
    })
  }

  return (
    <button onClick={handleClick} disabled={pending}>
      Click me
    </button>
  )
}
```

------------------------------------------------------------------------

## 9. Global Error Handling --- `global-error.js`

### Problem statement

Suppose an unexpected error happens inside the root layout itself.

A normal route-level `error.js` cannot catch an error thrown by its own
parent layout.

We need a fallback that can replace the root layout when necessary.

### Solution: `global-error.js`

Next.js provides `global-error.js` for handling errors in the root
layout.

**`app/global-error.js`**

``` jsx
'use client'

export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body>
        <h1>Something went wrong!</h1>

        <button onClick={() => reset()}>
          Try again
        </button>
      </body>
    </html>
  )
}
```

### Important points

1.  `global-error.js` is placed directly inside the root `app`
    directory.
2.  It must be a Client Component.
3.  It replaces the root layout when active.
4.  It must define its own `<html>` and `<body>` tags.
5.  It can receive `error` and `reset` props.

### File structure

``` text
app/
├── layout.jsx
├── page.jsx
├── error.js
├── global-error.js
└── dashboard/
    ├── layout.jsx
    ├── page.jsx
    └── error.js
```

### `error.js` vs `global-error.js`

  -----------------------------------------------------------------------
  `error.js`                          `global-error.js`
  ----------------------------------- -----------------------------------
  Handles errors in a route segment's Handles root layout errors
  child tree                          

  Fallback is rendered within the     Replaces the root layout
  surrounding layout                  

  Does not define its own `<html>`    Must define its own `<html>` and
  and `<body>`                        `<body>`
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# Part C --- Complete Revision

## 10. Error Handling Decision Guide

When an error occurs, ask yourself:

**Question 1: Is this an expected situation?**

-   Yes: Handle it explicitly.
-   No: Let the exception reach an appropriate Error Boundary.

**Question 2: What kind of expected situation is it?**

-   Form validation or Server Function operation failure: Return an
    error state and use `useActionState`.
-   Failed data request in a Server Component: Check the response and
    conditionally render an error UI.
-   Resource does not exist: Call `notFound()`.

**Question 3: What kind of unexpected error is it?**

-   Error in a route segment's child tree: `error.js`.
-   Error in a specific component tree: `catchError`.
-   Error in the root layout: `global-error.js`.
-   Error in an event handler or ordinary async callback: Catch it
    manually and update state.

## 11. Quick Revision Cheat Sheet

  -----------------------------------------------------------------------
  Feature                             Purpose
  ----------------------------------- -----------------------------------
  `useActionState`                    Manage state returned by a Server
                                      Function

  Return error object                 Represent expected Server Function
                                      failures

  `res.ok`                            Check whether an HTTP response is
                                      successful

  `notFound()`                        Trigger a not-found UI

  `not-found.js`                      Define custom 404 UI

  `error.js`                          Define a route-segment Error
                                      Boundary

  `reset()`                           Attempt to recover by re-rendering
                                      the affected segment

  `catchError`                        Create a component-level Error
                                      Boundary

  `try/catch`                         Handle errors in event handlers and
                                      ordinary asynchronous code

  `global-error.js`                   Handle root layout errors
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# Part D --- Interview Preparation

## 12. Common Interview Questions

### Q1. What are the two main categories of errors in Next.js?

**Answer:** Expected errors and uncaught exceptions. Expected errors are
handled explicitly and represented as return values or conditional UI.
Unexpected errors are thrown and handled through Error Boundaries.

### Q2. Why should expected errors not be thrown?

**Answer:** Expected errors are normal application outcomes, such as
validation failures. Returning an error state makes them easier to
handle and display without triggering an Error Boundary.

### Q3. What is `useActionState`?

**Answer:** It is a React Hook used to manage the state returned by an
action, such as a Server Function. It provides the current state, a form
action, and a pending indicator.

### Q4. What is the purpose of `notFound()`?

**Answer:** It terminates rendering of the current route segment and
displays the nearest matching `not-found.js` UI.

### Q5. What is an Error Boundary?

**Answer:** An Error Boundary is a React mechanism that catches
rendering errors in its child component tree and displays fallback UI.

### Q6. Why must `error.js` be a Client Component?

**Answer:** It uses client-side React functionality such as event
handlers, hooks, and stateful recovery interactions.

### Q7. What is the purpose of `reset()`?

**Answer:** It attempts to recover from an error by re-rendering the
affected route segment.

### Q8. Does an Error Boundary catch event-handler errors?

**Answer:** No. Errors inside event handlers should generally be handled
manually with `try/catch` and React state.

### Q9. What is the difference between `error.js` and `global-error.js`?

**Answer:** `error.js` handles errors in a route segment's child tree.
`global-error.js` handles root layout errors and replaces the root
layout, so it must provide its own HTML and body elements.

### Q10. Can a route's `error.js` catch an error thrown by its own layout?

**Answer:** No. The boundary does not catch errors thrown by the same
segment's layout. A higher-level boundary is needed.

------------------------------------------------------------------------

# Part E --- Practice Tasks

## 13. Practical Implementation Checklist

Build these features in a small Next.js project:

-   [ ] Create a form with title and content fields.
-   [ ] Validate form data in a Server Function.
-   [ ] Return expected errors from the Server Function.
-   [ ] Display returned messages using `useActionState`.
-   [ ] Fetch posts in a Server Component.
-   [ ] Display an error message when the API response is unsuccessful.
-   [ ] Create a dynamic blog route using `[slug]`.
-   [ ] Call `notFound()` when a post does not exist.
-   [ ] Create a custom `not-found.js`.
-   [ ] Create a dashboard route with `error.js`.
-   [ ] Trigger a rendering error to test the fallback UI.
-   [ ] Add a retry button using `reset()`.
-   [ ] Handle an event-handler error manually using `try/catch`.
-   [ ] Create `global-error.js` and understand when it is used.

## 14. Self-Test

Try answering these without looking at the notes:

1.  A user submits an empty form. Should you throw an error or return an
    error object?
2.  An API responds with HTTP 500. How can a Server Component detect
    that?
3.  A user visits a blog post that does not exist. Which Next.js
    function should you use?
4.  A component throws an error while rendering. Which file convention
    handles it?
5.  Why does `error.js` need `'use client'`?
6.  What happens when you click a button that calls `reset()`?
7.  Will an Error Boundary catch an error thrown inside a normal
    `onClick` handler?
8.  How would you handle an error in the root layout?
9.  Can a segment's own `error.js` catch errors from its `layout.js`?
10. What is the difference between `notFound()` and an Error Boundary?

------------------------------------------------------------------------

## 15. Final Mental Model

``` text
                    ERROR OCCURS
                         |
             Is it an expected error?
                    /          \
                  YES           NO
                   |             |
          Handle explicitly   Throw exception
                   |             |
          ----------------   Error Boundary
          |       |      |        |
       Form     Fetch  Missing   error.js
          |       |    resource    |
    useAction  res.ok  notFound()  Fallback UI
      State       |       |
              Error UI  not-found.js

                 Root layout error
                         |
                  global-error.js

          Event handler / ordinary async error
                         |
                 Manual try/catch
                         |
                   Update state
```

## 16. Official Documentation

-   [Next.js --- Error
    Handling](https://nextjs.org/docs/app/getting-started/error-handling)
-   [Next.js ---
    error.js](https://nextjs.org/docs/app/api-reference/file-conventions/error)
-   [Next.js ---
    not-found.js](https://nextjs.org/docs/app/api-reference/file-conventions/not-found)
-   [React ---
    useActionState](https://react.dev/reference/react/useActionState)
-   [React --- Error
    Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)

------------------------------------------------------------------------

**Revision advice:** First understand the difference between expected
errors and uncaught exceptions. Then practise `useActionState`,
`notFound()`, and `error.js` independently. Finally, test nested
boundaries and `global-error.js`.
