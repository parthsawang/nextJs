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