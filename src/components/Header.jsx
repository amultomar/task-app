export default function Header({ toggle }) {
  return (
    <header className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white px-6 py-4 flex items-center justify-between shadow-lg">
      <div className="flex items-center gap-4">
        <button
          onClick={toggle}
          className="text-2xl hover:scale-110 transition"
        >
          ☰
        </button>
        <h1 className="text-xl font-bold tracking-wide">
          React Task Dashboard - Amul Tomar
        </h1>
      </div>

      <span className="text-sm opacity-90">Welcome</span>
    </header>
  );
}
