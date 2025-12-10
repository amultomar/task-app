import { useContext } from "react";
import { TodoContext } from "../../context/TodoContext";

export default function TodoItem({ todo }) {
  const { dispatch } = useContext(TodoContext);

  return (
    <div className="flex justify-between items-center p-2 border-b">
      <div className={todo.completed ? "line-through" : ""}>{todo.text}</div>
      <div className="flex gap-2">
        <button onClick={() => dispatch({ type: "TOGGLE", payload: todo.id })} className="bg-yellow-400 px-2">Toggle</button>
        <button onClick={() => dispatch({ type: "DELETE", payload: todo.id })} className="bg-red-500 text-white px-2">Delete</button>
      </div>
    </div>
  );
}
