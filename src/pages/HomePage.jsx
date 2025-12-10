import TaskCard from "../components/TaskCard";

export default function HomePage() {
  const tasks = [
    { title: "Profile", description: "View & Edit Profile", link: "/profile", color: "bg-blue-500" },
    { title: "Products", description: "Search, Filter & Pagination", link: "/products", color: "bg-green-500" },
    { title: "Registration", description: "Multi-Step Form Wizard", link: "/register", color: "bg-purple-500" },
    { title: "Todo App", description: "CRUD & Theme Switcher", link: "/todos", color: "bg-yellow-500" },
    { title: "Gallery", description: "Upload & Preview Images", link: "/gallery", color: "bg-pink-500" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Welcome to the Task App - Amul Tomar</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map((task, index) => (
          <TaskCard key={index} {...task} />
        ))}
      </div>
    </div>
  );
}
