import { createContext } from "react";
import { useReducer } from "react";
import { todosReducer } from "../reducers/todosReducer";
export let TodosContext = createContext([]);
export function TodosProvider({ children }) {
  let [todos, todosDispatch] = useReducer(todosReducer, []);

  return (
    <TodosContext.Provider
      value={{ todosState: todos, dispatch: todosDispatch }}
    >
      {children}
    </TodosContext.Provider>
  );
}
