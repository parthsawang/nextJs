export default async function ProductDetails({ params }) {

  const { id } = await params;
  console.log({id})

  return (
    <>
      <h1>Product Details</h1>
      <h2>Product ID: {id}</h2>
    </>
  );
}