import { Link, NavLink } from "react-router-dom";

const Header = () => {
    return (
        <header className="bg-gray-800 text-white p-4 shadow">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">MovieDB</Link>
                <nav className="space-x-4">
                    <NavLink to="/" className={({ isActive }) => isActive ? "text-yellow-400" : ""}>Home</NavLink>
                    <NavLink to="/about" className={({ isActive }) => isActive ? "text-yellow-400" : ""}>About</NavLink>
                    <NavLink to="/contact" className={({ isActive }) => isActive ? "text-yellow-400" : ""}>Contact</NavLink>
                </nav>
            </div>
        </header>
    );
};

export default Header;
