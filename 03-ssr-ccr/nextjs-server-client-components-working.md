# How Server and Client Components Work in Next.js

> Beginner-friendly Hinglish notes based on the official Next.js App
> Router documentation.

## 1. Overview

Next.js handles Server Components and Client Components differently
depending on whether the user is:

1.  Loading the website for the first time (**initial page load**).
2.  Moving between pages after the website has loaded (**subsequent
    client-side navigation**).

The two flows are different, so understand them separately.

## 2. On the server

Next.js uses React's rendering APIs to orchestrate rendering.

For a route, the server:

1.  Renders Server Components and produces the React Server Components
    (RSC) Payload.
2.  Uses the RSC Payload and Client Component instructions to pre-render
    HTML.

Example:

``` tsx
// app/jobs/page.tsx
import JobCard from "./JobCard";

export default async function JobsPage() {
  const jobs = await getJobs();

  return (
    <div>
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
```

`JobsPage` is a Server Component by default. It fetches jobs on the
server and includes a Client Component called `JobCard` in its UI.

## 3. On the client: initial page load

When a user opens a route for the first time, three important steps
happen.

### Step 1: HTML is displayed immediately

The browser receives pre-rendered HTML and can display the page before
Client Components have finished hydrating.

For example, a job card and its Apply button may already be visible.
However, the button's JavaScript interaction may not be ready yet.

### Step 2: The RSC Payload is processed

The browser receives and processes the RSC Payload.

It contains information React needs about the rendered Server Component
tree, Client Component references, and props passed to Client
Components.

React uses this information to reconcile the component tree.

**Reconciliation** means React works out how the server-produced
component information fits into the UI tree.

### Step 3: JavaScript hydrates Client Components

The browser loads the JavaScript needed by Client Components.

React hydrates the pre-rendered HTML by attaching the necessary event
handlers and making those components interactive.

Example:

``` tsx
// app/jobs/ApplyButton.tsx
"use client";

export default function ApplyButton() {
  return (
    <button onClick={() => alert("Applied!")}>
      Apply Now
    </button>
  );
}
```

The button can appear in the initial HTML. After hydration, its
`onClick` handler works.

### Initial-load flow

``` text
User opens a route
        |
        v
Next.js server renders the route
        |
        +----------------------+
        |                      |
        v                      v
    RSC Payload          Pre-rendered HTML
        |                      |
        +----------+-----------+
                   |
                   v
            Browser receives
                   |
          +--------+---------+
          |                  |
          v                  v
   Display HTML       Process RSC Payload
                             |
                             v
                    Load Client JavaScript
                             |
                             v
                         Hydration
                             |
                             v
                    Interactive UI
```

Remember the three stages:

1.  HTML gives the browser an initial visual page.
2.  RSC Payload provides React with component-tree information.
3.  Hydration makes Client Components interactive.

## 4. Subsequent client-side navigation

Now suppose the user is already on `/jobs` and clicks a link to
`/saved-jobs`.

This is not the first page load. The App Router can navigate without a
full browser page reload.

During subsequent navigation:

1.  Next.js can prefetch and cache the destination route's RSC Payload.
2.  When navigation happens, Next.js uses the available payload or
    fetches what is needed.
3.  Client Components are rendered entirely in the browser, without new
    server-rendered HTML for that navigation.

### Step 1: Prefetching

Prefetching means fetching route information before the user navigates
to that route.

Example:

``` tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href="/jobs">Jobs</Link>
      <Link href="/saved-jobs">Saved Jobs</Link>
    </nav>
  );
}
```

Next.js `Link` can automatically prefetch visible routes, subject to its
prefetching and caching rules.

The destination route's RSC Payload may be fetched and cached before the
user clicks.

### Step 2: User clicks the link

When the user clicks `/saved-jobs`, Next.js can use the cached RSC
Payload to update the route.

If the payload is not available or is stale, Next.js may request the
required route data from the server.

### Subsequent-navigation flow

``` text
User is on /jobs
       |
       v
Destination route may be prefetched
       |
       v
RSC Payload is cached
       |
       v
User clicks /saved-jobs
       |
       v
Next.js uses cached payload
(or fetches required payload)
       |
       v
Client Components render in browser
       |
       v
New route is displayed
```

Prefetching is not guaranteed for every route or navigation. It depends
on route and prefetching behavior.

## 5. Initial load vs subsequent navigation

  -----------------------------------------------------------------------
  Behavior                Initial page load       Subsequent navigation
  ----------------------- ----------------------- -----------------------
  HTML                    Pre-rendered on the     No new server-rendered
                          server                  HTML for the
                                                  client-side navigation

  RSC Payload             Used                    Prefetched/cached or
                                                  fetched as needed

  Client Components       Hydrated                Rendered in the browser

  JavaScript              Needed for hydration    Existing client runtime
                                                  is used
  -----------------------------------------------------------------------

## 6. Important terms

### HTML pre-rendering

Next.js generates HTML on the server so the browser can display the
initial page.

### RSC Payload

A special serialized representation of the React Server Component tree.
It includes rendered Server Component information, Client Component
references, and props passed across the boundary.

It is not the same thing as ordinary HTML or plain JSON.

### Reconciliation

React processes the component-tree information and coordinates it with
the UI being rendered.

### Hydration

React makes pre-rendered Client Component HTML interactive by attaching
event handlers and connecting it to the React runtime.

### Prefetching

Next.js may fetch a destination route's data before the user navigates
to it, helping make navigation faster.

## 7. Interview-ready answer

**Question: How do Server and Client Components work in Next.js?**

On the initial page load, Next.js renders Server Components into the RSC
Payload and uses the Client Components along with this payload to
pre-render HTML. The browser displays the HTML, processes the RSC
Payload to reconcile the component tree, and hydrates Client Components
using JavaScript to make them interactive.

On subsequent client-side navigations, Next.js can prefetch and cache
the RSC Payload. Client Components are rendered in the browser without
receiving new server-rendered HTML for that navigation.

## 8. Quick revision

-   Initial page load and subsequent navigation have different rendering
    flows.
-   On the initial load, HTML is pre-rendered on the server.
-   RSC Payload contains component-tree information React needs.
-   Hydration makes Client Components interactive.
-   Prefetching can fetch route information before navigation.
-   During subsequent client-side navigation, Client Components render
    in the browser.
-   A cached RSC Payload may be reused; otherwise, Next.js can fetch the
    required payload.

## 9. Practice questions

1.  What are the three steps that happen on the initial page load?
2.  What is hydration?
3.  What is the difference between HTML and RSC Payload?
4.  What does prefetching mean?
5.  Why is subsequent client-side navigation different from the initial
    page load?
6.  Does Next.js always have a cached RSC Payload for every navigation?

**Practice task:** Create two routes, `/jobs` and `/saved-jobs`, add a
navigation link between them, and observe how App Router navigation
works.
