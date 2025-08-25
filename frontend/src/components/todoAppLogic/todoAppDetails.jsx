import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import "./todoAppDetails.css";

function TodoAppDetails() {
  const [tasks, setTasks] = useState([]); 
  const [newTask, setNewTask] = useState("");

  
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

 
  useEffect(() => {
    if(tasks.length>0)
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function isUserLoggedIn(){
    const token=localStorage.getItem("token");
    if(token){
      console.log("Access Token",token);
      return token;
    }else{
      console.log("User Not Logged In");
      return null;
    }
  }

  //sending the token to server side for validation
  async function addTaskInDB(task){
    const token=isUserLoggedIn();
    http://localhost:5174/todoappdetails
    console.log("-------------------FETCHIMGGGGGG---------------",JSON.stringify(task))
    if(token){
      const url="http://localhost:8080/todo"
      const response=await fetch(url,{
        method:"POST",
        headers:{
         "Authorization":`Bearer ${token}`,
         "Content-Type": "application/json",
        },
        body:JSON.stringify(task)
      })
    }
  }

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }

  function addTask() {
    if (newTask.trim() === "") return;

    const newTaskObj = {
      id: Date.now(), // unique id
      name: newTask,
      isCompleted: false,
    };

    setTasks([...tasks, newTaskObj]);
    addTaskInDB(newTaskObj)
    setNewTask(""); // clear input after adding
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function toggleCompleted(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  }

  return (
    <div className="to-do-wrapper">
      <h1>TO DO LIST</h1>

      <div className="input-container">
        <input
          type="text"
          value={newTask}
          placeholder="Enter a Task.."
          onChange={handleInputChange}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        /> 

        <button className="add-button" onClick={addTask}>
          Add
        </button>
      </div>

      <div className="lists-container">
        <ol>
          {tasks.map((task) => (
            <li key={task.id} className={task.isCompleted ? "completed" : "not-completed"}>
              <span>{task.name}</span>

              <button  className="complete-btn" onClick={() => toggleCompleted(task.id)}>
                {task.isCompleted ? "Completed" : "Complete"}
              </button>

              <button className="delete-btn" onClick={() => deleteTask(task.id)}><FaTrash/> </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default TodoAppDetails;
