import React, { useState } from 'react';
import styles from './TaskInput.module.css';

const TaskInput = ({ newTask, setNewTask, activeColumns, setActiveColumn, columns, onAddTask }) => {
    return (
        <div className={styles.input}>
            <input
                type="text"
                value={newTask}
                autoFocus
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Add a new task..."
                onKeyDown={(e) => e.key === "Enter" && onAddTask()}
            />
            <select
                value={activeColumns}
                onChange={(e) => setActiveColumn(e.target.value)}
                className={styles.select}
            >
                {Object.keys(columns).map((columnId) => (
                    <option value={columnId} key={columnId}>
                        {columns[columnId].name}
                    </option>
                ))}
            </select>
            <button
                onClick={onAddTask}
                className={styles.button}
            >
                Add
            </button>
        </div>
    );
};

export default TaskInput;
