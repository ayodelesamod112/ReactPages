
import { useState } from "react";
import { useContext } from "react";
import { FaTrash,FaEdit } from "react-icons/fa";

import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [theme, setTheme]  = useState ("brown")

  //    TO Add A  Task
  const addTask = () => {
    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
      date: new Date().toLocaleString(),
    };

    setTasks([newTask, ...tasks]);
    setInput("");
  };

  // Delete Task
   const deleteTask = (id) => {
     setTasks(tasks.filter((task) => task.id !== id));
   };
// const DeleteTask =(indexToDelete) => {
//   const newTasks = tasks.filter((task, index) => index !==indexToDelete
// );
// setTasks (newTasks)
// }


  // Toggle Complete
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Edit Task
  //  const editTask = (id) => {
  //   const newText = prompt("Edit your task:");
  //    if (!newText) return;

  //   setTasks(
  //     tasks.map((task) =>
  //       task.id === id ? { ...task, text: newText } : task
  //     )
  //   );
  // };

  // Filter Tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true;
  });
  const toggleTheme = () => {
    setTheme (theme ==="brown" ? "black" : "brown")
  }

  return (
    <>
   
    <div className="container">
      <h1>TODO LIST</h1>
        
      <div className="top">
        <input style={{padding:"20px"}}
          type="text"
          placeholder="Enter task here please..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={addTask}>Add  Your  Task</button>

        <select onChange={(e) => setFilter(e.target.value)} style={{backgroundColor:"whitesmoke", color:"blue", borderRadius:"10px"}}>
          <option value="all">All Task</option>
          <option value="active">Active Task</option>
          <option value="completed">Completed Task</option>
        </select>
      </div>

      <div className="list">
        <ul>
        {filteredTasks.map((task) => (
          <div key={task.id} className="task">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />

            <div style={{ color:"blue"}}>
              <p className={task.completed ? "done" : ""}>
                {task.text}
              </p>
              { <small>{task.date}</small> }
            </div>
            <div className= {'container $ {theme}'} >
 <button onClick={toggleTheme}>{theme === "brown" ?   "brown" : "black"}</button>
            </div>
  
            <div className="actions">
             
              <button onClick={() => editTask(task.id)}><FaEdit/></button>
              <button onClick={() => deleteTask(task.id)}><FaTrash/></button>
            </div>
          </div>
        ))}
        </ul>
      </div>
      </div>
    
     </>
  );
}