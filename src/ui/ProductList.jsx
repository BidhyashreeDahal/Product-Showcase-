// src/components/ProductList.jsx
import { useState } from "react";
import products from "../data/products.json";
import { Link } from "react-router-dom";


function ProductList() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    // Get categories dynamically from product data
    const categories = ["All", ...new Set(products.map((p) => p.category))];

    // Filter products by selected category
    const filteredProducts =
        selectedCategory === "All"
            ? products
            : products.filter((p) => p.category === selectedCategory);

    return (
        <div className="product-list">
            {/* Category Filter Buttons */}
            <div className="product-list__filters" aria-label="Product categories">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`product-list__filter-btn ${
                            selectedCategory === category ? "is-active" : ""
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Product Cards */}
            <div className="product-list__grid">
                {filteredProducts.map((product) => (
                    <div key={product.id} className="product-card">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="product-card__image"
                        />
                        <div className="product-card__body">
                            <h2 className="product-card__title">{product.name}</h2>

                            <div className="product-card__footer">
                                <span className="product-card__price">${product.price}</span>
                                <Link to={`/product/${product.id}`} className="product-card__link">
                                    View
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;