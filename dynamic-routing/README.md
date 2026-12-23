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
