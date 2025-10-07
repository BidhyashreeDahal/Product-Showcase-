import { useParams, Link } from "react-router-dom";
import products from "../data/products.json";

function ProductDetail() {
    const { id } = useParams();
    const product = products.find((p) => p.id === parseInt(id, 10));

    if (!product) return <p>Product not found</p>;

    return (
        <div className="product-detail">
            <div className="product-detail--inner">
                <Link to="/products" className="product-detail__back">
                    ← Back to Products
                </Link>

                <h1 className="product-detail__title">{product.name}</h1>
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-detail__image"
                />
                <p className="product-detail__description">{product.description}</p>
                <p className="product-detail__price">${product.price}</p>
            </div>
        </div>
    );
}
export default ProductDetail;