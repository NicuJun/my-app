import { useState, useEffect } from "react";
import styles from "./Todo.module.css";

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

export default function TodoApp() {
    const [todos, setTodos] = useState<Todo[]>(() =>
        JSON.parse(localStorage.getItem("todos") || "[]")
    );
    const [text, setText] = useState("");

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const totalCount = todos.length;
    const completedCount = todos.filter((t) => t.completed).length;

    const addTodo = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;
        setTodos([...todos, { id: Date.now(), text, completed: false }]);
        setText("");
    };

    const toggleTodo = (id: number) => {
        setTodos(
            todos.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        );
    };

    const deleteTodo = (id: number) => {
        setTodos(todos.filter((t) => t.id !== id));
    };

    return (
        <main>
            <header>
                <p>Всього справ: <span>{totalCount}</span></p>
                <p>Завершено: <span>{completedCount}</span></p>
            </header>

            <h1>Todo App</h1>

            <section className={styles.wrapper}>
                <form onSubmit={addTodo}>
                    <input
                        type="text"
                        placeholder="Що плануєте?"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className={styles.input}
                        maxLength={80}
                    />
                    <button type="submit" className={styles.button}>
                        ADD
                    </button>
                </form>

                <ul>
                    {todos.map((todo) => (
                        <li key={todo.id} className={styles.todo}>
                            <input
                                type="checkbox"
                                id={`todo-${todo.id}`}
                                checked={todo.completed}
                                onChange={() => toggleTodo(todo.id)}
                            />
                            <label
                                htmlFor={`todo-${todo.id}`}
                                className={styles.customCheckbox}
                            >
                                <svg
                                    fill="transparent"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M9 16.2L4.8 12L3.4 13.4L9 19L21 7L19.6 5.6L9 16.2Z" fill="#000" />
                                </svg>
                            </label>
                            <label htmlFor={`todo-${todo.id}`} className={styles.todoText}>
                                {todo.text}
                            </label>
                            <button
                                onClick={() => deleteTodo(todo.id)}
                                className={styles.deleteButton}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polyline points="3 6 5 6 21 6" />
                                    <path d="M19 6l-2 14H7L5 6" />
                                    <path d="M10 11v6" />
                                    <path d="M14 11v6" />
                                    <path d="M8 6V4h8v2" />
                                </svg>
                            </button>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}
