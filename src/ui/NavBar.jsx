import { Link } from "react-router-dom";

function NavBar() {
    return (
        <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-4 flex items-center justify-between shadow-lg sticky top-0 z-50">
            <h1 className="text-2xl font-bold">🛒 MyStore</h1>
            <div className="flex gap-6">
                <Link to="/" className="hover:text-yellow-300 transition">Home </Link>
                <Link to="/products" className="hover:text-yellow-300 transition">Products</Link>
            </div>
        </nav>
    );
}

export default NavBar;
