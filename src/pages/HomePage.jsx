export default function HomePage() {
  return (
    <div>
      <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
        Dashboard Overview - Click on the Side bar to Explore Tasks
      </h2>

      <p className="text-gray-600 mb-10 max-w-2xl">
        This dashboard showcases multiple React tasks implemented using
        Context API, routing, and reusable components with a modern UI.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        <Card title="Profile Management" />
        <Card title="Product Filtering" />
        <Card title="Multi-Step Form" />
        <Card title="Theme-based Todo App" />
        <Card title="Image Gallery" />
      </div>
    </div>
  );
}

function Card({ title }) {
  return (
    <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-xl hover:scale-[1.02] transition">
      <h3 className="text-xl font-semibold text-indigo-700">
        {title}
      </h3>
      <p className="text-gray-600 mt-2">
        Implemented using clean architecture and global state management.
      </p>
    </div>
  );
}
