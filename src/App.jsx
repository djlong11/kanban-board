import { useState } from 'react';
import styles from './App.module.css';
import TaskInput from './Components/TaskInput';
import Column from './Components/Column';

function App() {
  const [columns, setColumns] = useState({
    todo: {
      name: "To Do",
      items: [
        { id: "1", content: "Market research" },
        { id: "2", content: "Write Projects" },
      ],
    },
    inProgress: {
      name: "In Progress",
      items: [
        { id: "3", content: "Design UI mockups" }
      ],
    },
    done: {
      name: "Done",
      items: [
        { id: "4", content: "Set up repository" }
      ],
    },
  });

  const [newTask, setNewTask] = useState("");
  const [activeColumns, setActiveColumn] = useState("todo");
  const [draggedItem, setDraggedItem] = useState(null);

  const addNewTask = () => {
    if (newTask.trim() === "") return;

    const updatedColumns = { ...columns };

    updatedColumns[activeColumns].items.push({
      id: Date.now().toString(),  // This becomes the taskId based on the current timestamp
      content: newTask,
    });

    setColumns(updatedColumns);
    setNewTask("");
  };

  const removeTask = (columnId, taskId) => {   //taskId comes from item.id when the delete button is clicked
    const updatedColumns = { ...columns };

    updatedColumns[columnId].items =
      updatedColumns[columnId].items.filter((item) => item.id !== taskId); //keep all items whose id is not equal to taskId we want to remove

    setColumns(updatedColumns);
  };

  const handleDragStart = (columnId, item) => {
    setDraggedItem({ columnId, item });
  };

  const handleDragOver = (e) => {
    e.preventDefault();  // This is necessary to allow dropping since the default behavior is to not allow it
  };

  const handleDrop = (e, columnId) => {
    e.preventDefault();

    if (!draggedItem) return;

    const { columnId: sourceColumnId, item } = draggedItem;

    if (sourceColumnId === columnId) return;

    const updatedColumns = { ...columns };

    updatedColumns[sourceColumnId].items = updatedColumns[sourceColumnId].items.filter((i) => i.id != item.id);

    updatedColumns[columnId].items.push(item);

    setColumns(updatedColumns);
    setDraggedItem(null);
  };

  return (
    <div className={styles.container}>
      <div className={styles.board}>
        <h1 className={styles.title}>Kanban Board</h1>
        <TaskInput
          newTask={newTask}
          setNewTask={setNewTask}
          activeColumns={activeColumns}
          setActiveColumn={setActiveColumn}
          columns={columns}
          onAddTask={addNewTask}
        />
        <div className={styles.columns}>
          {Object.keys(columns).map((columnId) => (
            <Column
              key={columnId}
              columnId={columnId}
              column={columns[columnId]}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onDragStart={handleDragStart}
              onRemoveTask={removeTask}
            />
          ))}
        </div>
      </div>
    </div>
  );
};


export default App;











