import { NavLink } from "react-router-dom";

export default function Sidebar({ open, close }) {
  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={close}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-gradient-to-b from-indigo-700 via-purple-700 to-pink-600 text-white z-50 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Tasks</h2>
          <button onClick={close} className="text-xl">❌</button>
        </div>

        <nav className="px-6 space-y-4">
          <SideItem to="/" close={close}>Dashboard</SideItem>
          <SideItem to="/profile" close={close}>Profile</SideItem>
          <SideItem to="/products" close={close}>Products</SideItem>
          <SideItem to="/register" close={close}>Multi-Step Form</SideItem>
          <SideItem to="/todos" close={close}>Todos</SideItem>
          <SideItem to="/gallery" close={close}>Gallery</SideItem>
        </nav>
      </aside>
    </>
  );
}

function SideItem({ to, children, close }) {
  return (
    <NavLink
      to={to}
      onClick={close}
      className={({ isActive }) =>
        `block px-4 py-3 rounded-xl font-medium transition ${
          isActive
            ? "bg-white text-indigo-700"
            : "hover:bg-white/20"
        }`
      }
    >
      {children}
    </NavLink>
  );
}
