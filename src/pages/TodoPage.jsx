import TodoForm from "../components/Todo/TodoForm";
import TodoList from "../components/Todo/TodoList";
import { ThemeContext } from "../context/ThemeContext";
import { useContext } from "react";

export default function TodoPage() {
  const { toggleTheme, theme } = useContext(ThemeContext);

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Todo App</h1>
        <button onClick={toggleTheme} className="bg-gray-500 text-white px-4 py-2">
          Toggle {theme === "light" ? "Dark" : "Light"}
        </button>
      </div>
      <TodoForm />
      <TodoList />
    </div>
  );
}
