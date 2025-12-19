import { createContext, useContext } from "react";

const TodoContext = createContext({
    todo: {
        id: 1,
        todoMsg: "this is the todo msg",
        completed: false
    },
    addTodo: (todo) => {},
    deleteTodo: (id) => {},
    updateTodo: (id, todo) => {},
    toggleComplete: (id) => {}
})

export const TodoContextProvider = TodoContext.Provider

export default function useTodo() {
    return useContext(TodoContext)
}