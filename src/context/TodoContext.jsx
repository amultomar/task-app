import { createContext, useReducer } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const TodoContext = createContext();

const initialState = [];

const reducer = (state, action) => {
  switch (action.type) {
    case "INIT":
      return action.payload;
    case "ADD":
      return [...state, action.payload];
    case "EDIT":
      return state.map((todo) =>
        todo.id === action.payload.id ? action.payload : todo
      );
    case "DELETE":
      return state.filter((todo) => todo.id !== action.payload);
    case "TOGGLE":
      return state.map((todo) =>
        todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
      );
    default:
      return state;
  }
};

export const TodoProvider = ({ children }) => {
  const [savedTodos, setSavedTodos] = useLocalStorage("todos", initialState);
  const [todos, dispatch] = useReducer(reducer, savedTodos);

  // Sync reducer state to localStorage
  const syncTodos = () => setSavedTodos(todos);

  return (
    <TodoContext.Provider value={{ todos, dispatch, syncTodos }}>
      {children}
    </TodoContext.Provider>
  );
};
