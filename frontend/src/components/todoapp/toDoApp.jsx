import ToDoImage from "../../assets/todoimg.webp"
import {Link,useNavigate} from "react-router-dom";
import "./todoapp.css"
function ToDoApp(){
    const navigate=useNavigate();
    function changeRoute(){
       navigate("/todoappdetails");
    }
return(
    <>
    <div className="task-wrapper">
         <div className="image">
           <img src={ToDoImage} alt="ToDoApp" />
         </div>

        <div className="task-info">
            <h1>To Do App</h1>
            <p>Organize Today, Conquer Tomorrow</p>
        </div>
        
        <button onClick={changeRoute}>Open App</button>
    </div>
    </>
);

}
export default ToDoApp;