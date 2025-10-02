import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./ui/NavBar";
import Home from "./pages/Home";
import Products from "./pages/Products";

function App() {
    return (
        <Router>
            <NavBar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
            </Routes>
        </Router>
    );
}

export default App;
