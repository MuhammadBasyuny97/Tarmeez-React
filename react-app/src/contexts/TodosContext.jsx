import { useReducer, createContext, useContext } from "react";
import { todolistReducer } from "../reducers/todolistReducer";

const TodosContext = createContext({});
function TodosProvider({ children }) {
  const [todos, todosDispatch] = useReducer(todolistReducer, []);

  return (
    <TodosContext.Provider value={{ todos, todosDispatch }}>
      {children}
    </TodosContext.Provider>
  );
}

export const useTodos = () => useContext(TodosContext); //custom hooks must start with use for naming convention and best practice

export default TodosProvider;
