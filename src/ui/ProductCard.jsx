// src/components/ProductCard.jsx
import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
        <div className="product-card">
            <img
                src={product.image}
                alt={product.name}
                className="product-card__image"
            />
            <h3 className="product-card__title">{product.name}</h3>
            <p className="product-card__price">${product.price.toFixed(2)}</p>
            <Link to={`/product/${product.id}`} className="product-card__link">
                <button className="product-card__button" aria-label={`View details for ${product.name}`}>
                    View
                </button>
            </Link>
        </div>
    );
}

export default ProductCard;