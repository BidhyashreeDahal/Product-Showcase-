import { useParams } from "react-router-dom";
import productsData from "../data/products.json";

function ProductDetail() {
    const { id } = useParams();
    const product = productsData.find((p) => p.id === parseInt(id));

    if (!product) return <p>Product not found.</p>;

    return (
        <div className="card">
            <img src={product.image} alt={product.name} className="w-full h-60 object-cover rounded-md" />
            <h2 className="text-2xl font-bold mt-4">{product.name}</h2>
            <p className="text-lg text-gray-700">${product.price.toFixed(2)}</p>
            <p className="mt-2">{product.description}</p>
        </div>
    );
}

export default ProductDetail;
