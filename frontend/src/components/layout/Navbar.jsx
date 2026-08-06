import { Link, NavLink } from "react-router-dom";


const Navbar = () => {
  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">
        
        <Link
          to="/"
          className="text-2xl font-bold text-orange-600"
        >
          Recipe Hub
        </Link>

        <div className="flex items-center gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "font-semibold text-orange-600"
                : "text-gray-600 hover:text-orange-600"
            }
          >
            Home
          </NavLink>

          {/* <NavLink
            to="/add-recipe"
            className={({ isActive }) =>
              isActive
                ? "font-semibold text-orange-600"
                : "text-gray-600 hover:text-orange-600"
            }
          >
            Add Recipe
          </NavLink> */}
        </div>
        
      </nav>
    </header>
  );
};

export default Navbar;