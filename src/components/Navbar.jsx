
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="flex flex-wrap justify-center md:justify-end items-center gap-4 md:gap-8 px-6 md:px-8 py-5 text-base md:text-lg font-semibold bg-black text-white border-b border-red-500/30 sticky top-0 z-50">

            <Link to="/" className="hover:text-red-500 transition-colors duration-200">
                Home
            </Link>

            <Link to="/skills" className="hover:text-red-500 transition-colors duration-200">
                Skills
            </Link>

            <Link to="/education" className="hover:text-red-500 transition-colors duration-200">
                Education
            </Link>

            <Link
                to="/contact"
                className="hover:text-red-500 transition-colors duration-200"
            >
                Contact
            </Link>

            <Link to="/projects" className="hover:text-red-500 transition-colors duration-200">
                My Projects
            </Link>

        </nav>
    );
}

export default Navbar;
