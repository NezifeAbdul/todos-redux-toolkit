import { createSlice } from "@reduxjs/toolkit";
import type { todoType } from "../../types/todos.model";

const initialState: todoType[] = [
    {
        id: "1",
        text: "Todo one"
    },
    {
        id: "2",
        text: "Todo two"
    },

]


const todoSlice = createSlice(
    {
        name: "todo",
        initialState,
        reducers: {
            add: (state, action) => {

                const newTodo: todoType = {
                    id: crypto.randomUUID(),
                    text: action.payload
                }
                state.push(newTodo)

                // return [...state, newTodo]


            },

            deleteTodo: (state, action) => {
                return state.filter((item => item.id !== action.payload));

            },

            editTodo: (state, action) => {
                const { id, text } = action.payload;
                return state.map((item) =>
                    item.id === id ? { ...item, text } : item
                );

            }
        }
    }
)

export default todoSlice.reducer;

export const { add, deleteTodo, editTodo } = todoSlice.actions