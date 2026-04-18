import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../tools/store'
import type { formType, todoType } from '../types/todos.model'
import Swal from 'sweetalert2'
import { VscEdit } from "react-icons/vsc";
import { CiCircleRemove } from "react-icons/ci";

// import { useRef } from 'react'
import { add, deleteTodo, editTodo } from '../tools/slices/todoSlice'
import { useState } from 'react'

const TodoApp = () => {
    const todos = useAppSelector(p => p.todo)
    console.log(todos);

    // const inputRef = useRef<HTMLInputElement| null>(null);
    const [todo, setTodo] = useState<formType>({
        text: "",
        editId: null
    })
    const dispatch = useAppDispatch()

    const todoHandleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        // dispatch(add(inputRef.current?.value))
        // inputRef.current&&(inputRef.current.value="")


        const result = await Swal.fire({
            title: "Are you sure?",
            text: todo.editId
                ? "todo will be updated!"
                : "todo will be added!",
            icon: "question",
            showCancelButton: true,

            confirmButtonText: todo.editId
                ? "Yes, update it!"
                : "Yes, add it!"
        });

        if (result.isConfirmed) {
            dispatch(
                todo.editId ? editTodo({ id: todo.editId, text: todo.text }) : add(todo.text)
            )

        }




        setTodo({ text: "", editId: null })


    }

    const handleDelete = async (id: any) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "todo will be deleted!",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!"

        });
        result.isConfirmed && dispatch(deleteTodo(id))

    }

    const handleEdit = (item: todoType) => {
        setTodo({ text: item.text, editId: item.id })
    }



    return (
        <Container>

            <Link to="/" className="btn-back mt-4 d-inline-flex">
                ← Back
            </Link>

            <div className="todo-wrapper">

                <div className="todo-header">
                    <p className="todo-label">My Workspace</p>
                    <h1>
                        Todo <span>List</span>
                    </h1>
                    <p className="todo-count">
                        You have <strong>{todos.length}</strong>
                        {todos.length === 1 ? 'task' : 'tasks'}
                    </p>
                </div>


                <div className="todo-form-card">
                    <p className="todo-form-title">
                        {todo.editId ? '✦ Edit Task' : ' New Task'}
                    </p>
                    <form onSubmit={todoHandleSubmit}>
                        <div className="todo-input-group">
                            <input
                                className="todo-input"
                                type="text"
                                placeholder={
                                    todo.editId
                                        ? 'Update your task...'
                                        : 'What needs to be done?'
                                }
                                value={todo.text}
                                onChange={e =>
                                    setTodo({ ...todo, text: e.target.value })
                                }
                            />
                            <button
                                type="submit"
                                className={`todo-submit-btn ${todo.editId ? 'is-edit' : ''} ${todo.text.length === 0 ? 'disabled' : ''}`}
                                disabled={todo.text.length === 0}
                            >
                                {todo.editId ? 'Update' : 'Add Task'}
                            </button>
                        </div>
                    </form>
                </div>


                <div className="todo-list-wrapper">
                    {todos.length === 0 ? (
                        <div className="todo-empty">
                            <span className="todo-empty-icon">✦</span>
                            <p>No tasks yet</p>
                        </div>
                    ) : (
                        <ul className="todo-list">
                            {todos.map((item: todoType, index: number) => (
                                <li key={item.id} className="todo-item">
                                    <span className="todo-index">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span className="todo-text">{item.text}</span>
                                    <div className="todo-actions">
                                        <button
                                            className="btn-action btn-edit"
                                            onClick={() => handleEdit(item)}
                                            title="Edit"
                                        >
                                            <VscEdit />
                                        </button>
                                        <button
                                            className="btn-action btn-delete"
                                            onClick={() => handleDelete(item.id)}
                                            title="Delete"
                                        >
                                            <CiCircleRemove />
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </Container>
    )
}

export default TodoApp
