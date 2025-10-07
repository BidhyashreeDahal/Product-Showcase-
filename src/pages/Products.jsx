import React from "react";
import ProductList from "../ui/ProductList";

function Products() {
    return (
        <section className="products-section" aria-label="Products section">
            <h1 className="products-title">Our Products</h1>
            <ProductList />
        </section>
    );
}
export default Products;