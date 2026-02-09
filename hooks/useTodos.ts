import { useReducer } from "react";

export type Task = {
  id: string;
  text: string;
  done: boolean;
};

type Action =
  | { type: "add"; text: string }
  | { type: "toggle"; id: string }
  | { type: "remove"; id: string };

function reducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case "add": {
      const text = action.text.trim();
      if (!text) return state;
      const newTask: Task = {
        id: String(Date.now()),
        text,
        done: false,
      };
      return [newTask, ...state];
    }
    case "toggle":
      return state.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t
      );
    case "remove":
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}

export function useTodos(initial: Task[] = []) {
  const [tasks, dispatch] = useReducer(reducer, initial);

  const addTask = (text: string) => dispatch({ type: "add", text });
  const toggleTask = (id: string) => dispatch({ type: "toggle", id });
  const removeTask = (id: string) => dispatch({ type: "remove", id });

  return { tasks, addTask, toggleTask, removeTask };
}