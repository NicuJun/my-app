import styles from './Todo.module.css';

export default function Todo() {



    return (<div>
        <h1>My To Do List</h1>
        <input type="text" placeholder="Add a new task..." className={styles.todoInput} />
        <button className={styles.todoButton}>Add</button>
        <ul className={styles.todoList}>
            <li className={styles.todoItem}>Sample Task 1 <button className={styles.todoDelete}>Delete</button></li>
            <li className={styles.todoItem}>Sample Task 2 <button>Delete</button></li>
        </ul>
    </div>
    );
}