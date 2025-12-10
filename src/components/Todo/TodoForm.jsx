import { useState, useContext } from "react";
import { TodoContext } from "../../context/TodoContext";

export default function TodoForm() {
  const { dispatch } = useContext(TodoContext);
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch({ type: "ADD", payload: { id: Date.now(), text, completed: false } });
    setText("");
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add Todo"
        className="border p-2 flex-1"
      />
      <button onClick={handleAdd} className="bg-blue-500 text-white px-4 py-2">Add</button>
    </div>
  );
}
