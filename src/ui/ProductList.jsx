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
        <div>
            {/* Category Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-lg border transition ${
                            selectedCategory === category
                                ? "bg-indigo-600 text-white"
                                : "bg-white text-gray-700 hover:bg-gray-100"
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Product Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                    <div
                        key={product.id}
                        className="bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-48 object-cover rounded-t-2xl"
                        />
                        <div className="p-6">
                            <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
                            <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-bold text-indigo-600">${product.price}</span>
                                <Link
                                    to={`/product/${product.id}`}
                                    className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition"
                                >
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
