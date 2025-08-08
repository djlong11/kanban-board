import React from 'react';
import styles from './Column.module.css';
import TaskItem from './TaskItem';

const TaskColumn = ({ columnId, column, onDragOver, onDrop, onDragStart, onRemoveTask }) => {
    return (
        <div
            onDragOver={(e) => onDragOver(e, columnId)}
            onDrop={(e) => onDrop(e, columnId)}
        >
            <div className={styles.header}>
                {column.name}
            </div>
            <div className={styles.tasks}>
                {column.items.length === 0 ? (
                    <div><i>Drop tasks here</i></div>
                ) : (
                    column.items.map((item) => (
                        <TaskItem
                            key={item.id}
                            item={item}  // item contains the id 
                            columnId={columnId}
                            onDragStart={onDragStart}
                            onRemoveTask={onRemoveTask}  // this fucntion will receive the taskId
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default TaskColumn;
