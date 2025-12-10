import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const links = [
    { name: "Home", path: "/" },
    { name: "Profile", path: "/profile" },
    { name: "Products", path: "/products" },
    { name: "Register", path: "/register" },
    { name: "Todo", path: "/todos" },
    { name: "Gallery", path: "/gallery" },
  ];

  return (
    <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex flex-col md:flex-row md:justify-between items-center">
      <h1 className="text-2xl font-bold">Task Dashboard</h1>

      <div className="flex flex-col md:flex-row items-center gap-4 mt-2 md:mt-0">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `px-4 py-2 rounded transition hover:bg-gray-200 dark:hover:bg-gray-700 ${
                isActive
                  ? "bg-gray-200 dark:bg-gray-700 font-bold"
                  : ""
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}

        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded bg-gray-800 text-white dark:bg-yellow-500 dark:text-black transition"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </nav>
  );
}
