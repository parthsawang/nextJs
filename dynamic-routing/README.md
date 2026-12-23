# 🔀 Dynamic Routing in Next.js

## 📑 Contents

1. [What is Dynamic Routing?](#1-what-is-dynamic-routing)
2. [Why do we need it?](#2-why-do-we-need-dynamic-routing)
3. [Creating dynamic routes](#3-how-to-create-dynamic-routes)
4. [Navigation links](#4-creating-navigation-links)
5. [Accessing params](#5-accessing-dynamic-parameters-using-params)
6. [Fetching data](#6-fetching-data-using-dynamic-parameters)
7. [Working flow](#7-working-flow-of-dynamic-routing)
8. [Important points](#8-important-points-to-remember)
9. [Interview question](#9-interview-question)

---

## 1. What is Dynamic Routing?

Dynamic Routing allows us to create a **single page** that handles multiple URLs based on dynamic values such as IDs, usernames or product IDs.

Instead of creating a separate page for every product or user, we create one dynamic route that accepts different values from the URL.

```text
/products/101
/products/102
/products/103
```

All these URLs can use the same dynamic page.

## 2. Why do we need Dynamic Routing?

Suppose we are building an e-commerce website with 1,000 products. Creating a separate folder and page for every product is not practical.

Dynamic Routing solves this by allowing one page to handle all products using their unique IDs.

## 3. How to create Dynamic Routes?

In the Next.js App Router, we use square brackets `[ ]` to create a dynamic route segment.

```text
app/
└── products/
    ├── page.jsx
    └── [id]/
        └── page.jsx
```

Here, `[id]` represents a dynamic URL parameter. The file `app/products/[id]/page.jsx` handles:

| URL | `id` value |
| --- | --- |
| `/products/101` | `"101"` |
| `/products/102` | `"102"` |
| `/products/103` | `"103"` |

## 4. Creating Navigation Links

We use the `Link` component from `next/link` to navigate between pages.

**File:** `app/products/page.jsx`

```jsx
import Link from "next/link";

export default function Products() {
  return (
    <>
      <h1>All Products</h1>

      <Link href="/products/101">iPhone</Link>
      <br />

      <Link href="/products/102">Samsung</Link>
      <br />

      <Link href="/products/103">OnePlus</Link>
    </>
  );
}
```

## 5. Accessing Dynamic Parameters using `params`

Next.js provides a `params` prop to access dynamic values from the URL.

**File:** `app/products/[id]/page.jsx`

```jsx
export default async function ProductDetails({ params }) {
  const { id } = await params;

  return (
    <>
      <h1>Product Details</h1>
      <h2>Product ID: {id}</h2>
    </>
  );
}
```

**Explanation:**

- `params` contains the dynamic route parameters.
- `id` is the value received from the URL.
- `await params` is needed because `params` is asynchronous in the modern App Router.

The same component displays different data depending on the URL.

## 6. Fetching Data using Dynamic Parameters

We can use the dynamic ID to fetch a specific product from an API.

```jsx
export default async function ProductDetails({ params }) {
  const { id } = await params;

  const response = await fetch(
    `https://dummyjson.com/products/${id}`
  );

  const product = await response.json();

  return (
    <>
      <h1>{product.title}</h1>
      <p>Price: ${product.price}</p>
      <img src={product.thumbnail} alt={product.title} />
    </>
  );
}
```

## 7. Working Flow of Dynamic Routing

1. The user clicks a product link.
2. The URL changes according to the product ID.
3. Next.js matches the URL with the `[id]` folder.
4. Next.js renders the `page.jsx` inside that folder.
5. The `params` prop provides the dynamic ID.
6. The ID is used to fetch data from an API or database.
7. The page displays the product details.

## 8. Important Points to Remember

- Dynamic routes are created using square brackets `[ ]`.
- `page.jsx` is required to expose the route.
- `params` is used to access dynamic URL values.
- Dynamic parameters are strings by default.
- One dynamic page can handle multiple URLs.
- Dynamic Routing reduces code duplication.
- Dynamic parameters can be used to fetch API or database data.

## 9. Interview Question

**Q. What is Dynamic Routing in Next.js?**

> Dynamic Routing is a feature of Next.js that allows us to create routes with dynamic URL segments using square brackets. It enables a single page to handle multiple URLs by accessing their dynamic values through the `params` prop.
>
> **Example:** `app/products/[id]/page.jsx` can handle `/products/101`, `/products/102` and other product URLs without creating separate pages.

---

## ✅ Conclusion

Dynamic Routing makes applications scalable and maintainable by handling multiple URLs with a single reusable page component.




# Dynamic Nested Routing in Next.js

## 1. What is Dynamic Nested Routing?

Dynamic Nested Routing allows us to create nested routes that contain one or more dynamic URL segments.

It combines **Nested Routing** and **Dynamic Routing**.

Instead of creating separate pages for every product, user, or review, we can create reusable dynamic routes using folder structures.

**Example:**

```text
/products
/products/101
/products/101/reviews
/products/101/reviews/1
/products/102
/products/102/reviews
/products/102/reviews/2
```

Here:
- Product ID is dynamic.
- Reviews are nested inside a product.
- Review ID is also dynamic.

## 2. Why do we need Dynamic Nested Routing?

Suppose we are building an e-commerce website.

Each product has:
- Product details
- Product reviews
- Individual review details

We want to display different product information and reviews based on their IDs.

Creating separate pages for every product and review is not practical.

Dynamic Nested Routing allows us to handle multiple URLs using a reusable folder structure.

## 3. How to create Dynamic Nested Routes?

In Next.js App Router, we use:

- Square brackets `[ ]` for dynamic route segments.
- Nested folders for nested routes.
- `page.jsx` to make a route publicly accessible.

**Folder Structure:**

```text
app/
├── products/
│   ├── page.jsx
│   │
│   └── [id]/
│       ├── page.jsx
│       │
│       └── reviews/
│           ├── page.jsx
│           │
│           └── [reviewsId]/
│               └── page.jsx
```

### URL Mapping

| File | URL |
|---|---|
| `products/page.jsx` | `/products` |
| `products/[id]/page.jsx` | `/products/101` |
| `products/[id]/reviews/page.jsx` | `/products/101/reviews` |
| `products/[id]/reviews/[reviewsId]/page.jsx` | `/products/101/reviews/5` |

Here:
- `[id]` represents the dynamic product ID.
- `[reviewsId]` represents the dynamic review ID.

## 4. Creating Navigation Links

We use the `Link` component from `next/link` to navigate between pages.

**File:** `app/products/page.jsx`

```jsx
import Link from "next/link";

export default function Products() {
  return (
    <>
      <h1>All Products</h1>

      <Link href="/products/101">
        iPhone
      </Link>

      <br />

      <Link href="/products/102">
        Samsung
      </Link>
    </>
  );
}
```

## 5. Creating Dynamic Product Details Page

**File:** `app/products/[id]/page.jsx`

```jsx
import Link from "next/link";

export default async function ProductDetails({ params }) {
  const { id } = await params;

  return (
    <>
      <h1>Product Details</h1>

      <h2>Product ID: {id}</h2>

      <Link href={`/products/${id}/reviews`}>
        View Reviews
      </Link>
    </>
  );
}
```

### Explanation:

- `params` contains dynamic URL parameters.
- `id` represents the product ID received from the URL.
- `await params` retrieves the dynamic parameters.
- `Link` navigates to the nested reviews route.
- Template literals dynamically insert the product ID into the URL.

**Example:**

If the current URL is:

```text
/products/101
```

Clicking View Reviews navigates to:

```text
/products/101/reviews
```

## 6. Accessing Parent Dynamic Parameters in Nested Routes

A nested page can access dynamic parameters from its parent route through the `params` prop.

**File:** `app/products/[id]/reviews/page.jsx`

```jsx
export default async function Reviews({ params }) {
  const { id } = await params;

  return (
    <>
      <h1>Product Reviews</h1>

      <h2>Reviews for Product: {id}</h2>
    </>
  );
}
```

**Example:**

When the URL is:

```text
/products/102/reviews
```

The params object will be:

```js
{
  id: "102"
}
```

The same reviews page can display reviews for different products based on their IDs.

## 7. Creating Another Dynamic Nested Route

Now suppose we want to display individual review details for a particular product.

For example:

```text
/products/102/reviews/5
/products/102/reviews/6
/products/103/reviews/7
```

We can create another dynamic folder called `[reviewsId]`.

**File:** `app/products/[id]/reviews/[reviewsId]/page.jsx`

```jsx
export default async function ReviewDetails({ params }) {
  const { id, reviewsId } = await params;

  return (
    <>
      <h1>Review Details</h1>

      <p>Product ID: {id}</p>

      <p>Review ID: {reviewsId}</p>
    </>
  );
}
```

### Explanation:

- `[id]` represents the product ID.
- `[reviewsId]` represents the review ID.
- Both dynamic parameters are accessible through `params`.

**Example:**

When the URL is:

```text
/products/102/reviews/5
```

The params object will be:

```js
{
  id: "102",
  reviewsId: "5"
}
```

Here, `id` identifies the product, and `reviewsId` identifies the particular review.

## 8. Working Flow of Dynamic Nested Routing

1. User visits the Products page.
2. User clicks on a particular product.
3. Next.js matches the URL with the `[id]` folder.
4. The Product Details page receives the product ID through `params`.
5. User clicks the View Reviews link.
6. Next.js navigates to the nested reviews route.
7. The Reviews page receives the product ID through `params`.
8. User can navigate to an individual review.
9. The `[reviewsId]` folder receives the review ID.
10. Both product and review IDs can be used to fetch specific data from an API or database.

## 9. Dynamic Routing vs Dynamic Nested Routing

| Dynamic Routing | Dynamic Nested Routing |
|---|---|
| Uses dynamic URL segments. | Combines dynamic and nested URL segments. |
| Example: `/products/[id]` | Example: `/products/[id]/reviews` |
| Handles dynamic product pages. | Handles nested pages belonging to dynamic resources. |
| Uses `[id]` folder. | Uses nested folders along with dynamic folders. |

## 10. Important Points to Remember

- Dynamic nested routes combine dynamic and nested routing.
- Square brackets `[ ]` represent dynamic URL segments.
- Nested folders represent nested URL segments.
- `page.jsx` makes a route publicly accessible.
- The `params` prop provides dynamic values from the URL.
- Nested pages can access dynamic parameters from their parent route.
- Multiple dynamic segments can exist in one URL.
- Dynamic parameters are strings by default.
- Dynamic nested routing helps organize complex applications.

## 11. Interview Questions

**Q1. What is Dynamic Nested Routing in Next.js?**

Dynamic Nested Routing is a routing approach in Next.js that combines nested folders with dynamic URL segments. It allows us to create reusable pages for nested resources such as product reviews, user posts, and category-specific products.

**Q2. How do you create a dynamic route in Next.js?**

We use square brackets `[ ]` around a folder name.

Example:

```text
app/products/[id]/page.jsx
```

**Q3. Can we use multiple dynamic parameters in one route?**

Yes. We can create multiple dynamic folders inside a nested route.

Example:

```text
app/products/[id]/reviews/[reviewsId]/page.jsx
```

**Q4. How do you access multiple dynamic parameters?**

We use the `params` prop.

```jsx
const { id, reviewsId } = await params;
```

**Q5. What is the difference between `[id]` and `[reviewsId]`?**

Both create dynamic route segments. Their names determine the keys available in the `params` object.

---

## Conclusion

Dynamic Nested Routing makes complex applications easier to organize and maintain.

It allows us to handle nested resources and multiple dynamic URL parameters using a structured folder system.

We can use it in applications such as e-commerce websites, blogs, dashboards, and user management systems.
