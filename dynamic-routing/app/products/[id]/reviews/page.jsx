export default async function Reviews({ params }) {
    const { id } = await params;

    return (
        <>
            <h1>Product Reviews</h1>
            <h2>Product ID: {id}</h2>
        </>
    );
}