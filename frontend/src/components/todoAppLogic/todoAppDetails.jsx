import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import "./todoAppDetails.css";

function TodoAppDetails() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchUserTodo = () => {
      if (user?.userId) {
        const url = `http://localhost:8080/todo/${user?.userId}`;
        fetch(url, {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        })
          .then(async (res) => {
            const data = await res.json(); // fetched userTasks
            console.log("------res in fetchUserTodo---", res);
            console.log("------data in fetchUserTodo---", data);

            setTasks(data);
          })
          .catch((error) => {
            console.log("--------Error in Fetching--", error);
          });
      }
    };
    fetchUserTodo();
  }, [user?.userId]);

  async function addTaskInDB(task) {
    console.log(
      "-------------------FETCHIMGGGGGG---------------",
      JSON.stringify(task)
    );
    if (user?.userId) {
      try {
        const url = "http://localhost:8080/todo";
        const response = await fetch(url, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(task),
        });
        const result = await response.json();//converted to string now can send to console
        console.log("------------ Got Server Response----- ", result);

        const { success } = result;
        if (success) {
          setTasks((prev) => [...prev, result.task]);
        }
      } catch (error) {
        console.log("---------Authentication Failed---", error);
      }
    }
  }

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }

  function addTask() {
    if (newTask.trim() === "") return;

    const newTaskObj = {
      name: newTask,
      isCompleted: false,
     
    };

    addTaskInDB(newTaskObj);
  
    setNewTask(""); // clear input after adding
  }

  function deleteTask(taskId) {
    if (user?.userId) {
      const url = `http://localhost:8080/todo/${taskId}`;
      fetch(url, {
        method: "DELETE",
        credentials: "include",
        headers: {
          "content-type": "application/json",
        },
      })
        .then(async (res) => {
          const data = await res.json();
          console.log("----DEleted data----", data);
          console.log("---Res from React delete--", res);
          if (data.success) {
            setTasks((prev) => prev.filter((task) => task._id !== taskId)); 
          }
        })
        .catch((err) => console.log("----Error in todo deletion---", err));
    }
  }

  async function toggleCompleted(task) {
    try {
      const updatedTask = { ...task, isCompleted: !task.isCompleted };

      const res = await fetch(`http://localhost:8080/todo/${task._id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTask),
      });

      const result = await res.json();
      console.log('--Result from toggleComplete--',result);
      if (result.success) {
        setTasks((prev) =>
          prev.map((t) => (t._id === task._id ? result.task : t))
        );
      }
    } catch (err) {
      console.error("Error updating task:", err);
    }
  }

  return (
    <div className="to-do-wrapper">
      <h1>TO DO LIST</h1>

      <div className="input-container">
        <input
          type="text"
          value={newTask}//got it fromm the client typed input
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
            <li
              key={task?._id}
              className={task.isCompleted ? "completed" : "not-completed"}
            >
              <span>{task.name}</span>

              <button
                className="complete-btn"
                onClick={() => toggleCompleted(task)}
              >
                {task.isCompleted ? "Completed" : "Complete"}
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTask(task?._id)}//set the key of each list on task?._id so on click we can get the taskId
              >
                <FaTrash />{" "}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default TodoAppDetails;
