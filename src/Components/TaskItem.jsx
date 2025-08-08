import React from 'react';
import styles from './TaskItem.module.css';

const TaskItem = ({ item, columnId, onDragStart, onRemoveTask }) => {
    return (
        <div
            className={styles.item}
            draggable
            onDragStart={() => onDragStart(columnId, item)}
        >
            <span>{item.content}</span>
            <button
                className={styles.close}
                onClick={() => onRemoveTask(columnId, item.id)}  //item.id is the taskId
            >
                x
            </button>
        </div>
    );
};

export default TaskItem;
