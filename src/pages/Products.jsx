import ProductList from "../ui/ProductList";

function Products() {
    return (
        <div className="p-10 bg-gray-50 min-h-screen">
            <h1 className="text-4xl font-bold text-center text-indigo-700 mb-12">Our Products</h1>
            <ProductList />
        </div>
    );
}

export default Products;
