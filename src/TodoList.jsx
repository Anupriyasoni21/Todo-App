import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';

export default function TodoList() {
    let [todos, setTodos] = useState([{ task: "eat ", id: uuidv4(), isDone: false }]);
    let [newTodos, setNewTodos] = useState("");

    let updateTask = () => {
        if (newTodos.trim() === "") return;
        setTodos((prevTodos) => {
            return [...prevTodos, { task: newTodos, id: uuidv4(), isDone: false }];
        });
        setNewTodos("");
    };

    let updateTodoValue = (event) => {
        setNewTodos(event.target.value);
    }

    let deleteTask = (id) => {
        setTodos((prevTodos) => prevTodos.filter((prevTodos) => prevTodos.id != id));
    }

    let markAsDoneAll = () => {
        setTodos((prevTodos) => (
            prevTodos.map((todos) => {
                return {
                    ...todos,
                    isDone: true,
                };
            })
        ));
    };

    let markDoneOne = (id, isDone) => {
        setTodos((prevTodos) => (
            prevTodos.map((todos) => {
                if (todos.id === id) {
                    return { ...todos, isDone: !todos.isDone }
                } else {
                    return todos;
                }
            })
        ))
    }


    return (
        <div className="todo-container">
            <h2 className="todo-title">My Todo List</h2>
            <div className="input-row">
                <input type="text" placeholder="Add a task" value={newTodos} onChange={updateTodoValue}  />
                <button onClick={updateTask}>Add Task</button>
            </div>

            <hr />
            <h3 className="todo-subtitle">Tasks</h3>
            <ul className="todo-list">
                {
                    todos.map((todo) => (
                        <li key={todo.id} className="todo-item">
                            <span style={todo.isDone ? { textDecorationLine: "line-through" } : {}}>
                                {todo.task.toUpperCase()}</span>
                            <div className="task-actions">
                                <button onClick={() => { deleteTask(todo.id) }} className="delete-btn">
                                    Delete</button>
                                <button onClick={() => { markDoneOne(todo.id) }} className={todo.isDone ? "undo-btn" : "done-btn"}>
                                    {todo.isDone ? "Undo" : "Mark As Done"}
                                </button>
                            </div>
                        </li>
                    ))
                }
            </ul>
            <button onClick={markAsDoneAll} className="mark-all-btn">Mark All As Done</button>
        </div>
    )
}