import products from "../data/products.json";

function Products() {
    return (
        <div>
            <h1>Products</h1>
            <ul>
                {products.map((product) => (
                    <li key={product.id}>
                        <h2>{product.name}</h2>
                        <p>{product.description}</p>
                        <strong>${product.price}</strong>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Products;
