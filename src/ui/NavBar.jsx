import { NavLink } from "react-router-dom";

function NavBar() {
    return (
        <nav aria-label="Main navigation" className="navbar">
            <ul className="navbar-list">
                <li>
                    <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
                </li>
                <li>
                    <NavLink to="/products" className={({ isActive }) => (isActive ? "active" : "")}>Products</NavLink>
                </li>
            </ul>
        </nav>
    );
}
export default NavBar;