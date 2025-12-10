import { useContext, useEffect } from "react";
import { TodoContext } from "../../context/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos, syncTodos } = useContext(TodoContext);

  useEffect(() => {
    syncTodos();
  }, [todos]);

  if (todos.length === 0) return <div>No todos yet</div>;

  return (
    <div className="border rounded">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
