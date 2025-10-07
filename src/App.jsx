import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Header from "./ui/Header";
import NavBar from "./ui/NavBar";
import Footer from "./ui/Footer";

function App() {
    return (
        <Router>
            <Header />
            <NavBar />
            <main className="p-6">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                </Routes>
            </main>
            <Footer />
        </Router>
    );
}

export default App;
