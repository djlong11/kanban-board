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
      id: Date.now().toString(),
      content: newTask,
    });

    setColumns(updatedColumns);
    setNewTask("");
  };

  const removeTask = (columnId, taskId) => {
    const updatedColumns = { ...columns };

    updatedColumns[columnId].items = updatedColumns[columnId].items.filter((item) => item.id !== taskId);

    setColumns(updatedColumns);
  };

  const handleDragStart = (columnId, item) => {
    setDraggedItem({ columnId, item });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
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











// function App() {
//   const [columns, setColumns] = useState({
//     todo: {
//       name: "To Do",
//       items: [
//         { id: "1", content: "Market research" },
//         { id: "2", content: "Write Projects" },
//       ],
//     },
//     inProgress: {
//       name: "In Progress",
//       items: [
//         { id: "3", content: "Design UI mockups" }
//       ],
//     },
//     done: {
//       name: "Done",
//       items: [
//         { id: "4", content: "Set up repository" }
//       ],
//     },
//   });

//   const [newTask, setNewTask] = useState("");
//   const [activeColumns, setActiveColumn] = useState("todo");
//   const [draggedItem, setDraggedItem] = useState(null);

//   const addNewTask = () => {
//     if (newTask.trim() === "") return;

//     const updatedColumns = { ...columns };

//     updatedColumns[activeColumns].items.push({
//       id: Date.now().toString(),
//       content: newTask,
//     });

//     setColumns(updatedColumns);
//     setNewTask("");
//   };

//   const removeTask = (columnId, taskId) => {
//     const updatedColumns = { ...columns };

//     updatedColumns[columnId].items = updatedColumns[columnId].items.filter((item) => item.id !== taskId)

//     setColumns(updatedColumns);
//   };

//   const handleDragStart = (columnId, item) => {
//     setDraggedItem({ columnId, item })
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//   };

//   const handleDrop = (e, columnId) => {
//     e.preventDefault();

//     if (!draggedItem) return;

//     const { columnId: sourceColumnId, item } = draggedItem;

//     if (sourceColumnId === columnId) return;

//     const updatedColumns = { ...columns };

//     updatedColumns[sourceColumnId].items = updatedColumns
//     [sourceColumnId].items.filter((i) => i.id != item.id);

//     updatedColumns[columnId].items.push(item);

//     setColumns(updatedColumns);
//     setDraggedItem(null);
//   };

//   return (
//     <>
//       <div className={styles.container}>
//         <div className={styles.board}>
//           <h1 className={styles.title}>Kanban Board</h1>
//           <div className={styles.input}>
//             <input
//               type="text"
//               value={newTask}
//               autoFocus
//               onChange={(e) => setNewTask(e.target.value)}
//               placeholder="Add a new task..."
//               onKeyDown={(e) => e.key === "Enter" && addNewTask()}
//             />
//             <select
//               value={activeColumns}
//               onChange={(e) => setActiveColumn(e.target.value)}
//               className={styles.select}>
//               {Object.keys(columns).map((columnId) => (
//                 <option
//                   value={columnId}
//                   key={columnId}>
//                   {columns[columnId].name}
//                 </option>
//               ))}
//             </select>
//             <button
//               onClick={addNewTask}
//               className={styles.button}>
//               Add
//             </button>
//           </div>
//           <div className={styles.columns}>
//             {Object.keys(columns).map((columnId) => (
//               <div
//                 key={columnId}
//                 onDragOver={(e) => handleDragOver(e, columnId)}
//                 onDrop={(e) => handleDrop(e, columnId)}
//               >
//                 <div className={styles.header}>
//                   {columns[columnId].name}
//                 </div>
//                 <div className={styles.tasks}>
//                   {columns[columnId].items.length === 0 ? (
//                     <div><i>Drop tasks here</i></div>
//                   ) : (
//                     columns[columnId].items.map((item) => (
//                       <div
//                         className={styles.item}
//                         key={item.id}
//                         draggable
//                         onDragStart={() => handleDragStart(columnId, item)}
//                       >
//                         <span>{item.content}</span>
//                         <button className={styles.close} onClick={() => removeTask(columnId, item.id)}>
//                           {/* <span className={styles.close}>x</span> */}
//                           x
//                         </button>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default App