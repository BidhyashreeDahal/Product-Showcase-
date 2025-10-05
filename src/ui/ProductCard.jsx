import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
        <div className="card">
            <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-md" />
            <h3 className="mt-2 text-lg font-semibold">{product.name}</h3>
            <p className="text-gray-600">${product.price.toFixed(2)}</p>
            <Link to={`/product/${product.id}`}>
                <button className="mt-2">View Details</button>
            </Link>
        </div>
    );
}

export default ProductCard;
