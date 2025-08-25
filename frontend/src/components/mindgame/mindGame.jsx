import MindGameImage from "../../assets/mindgameimg.jpg"
import "./mindgame.css"
import {Link,useNavigate} from "react-router-dom";
function SimonSaysGame(){
    const navigate=useNavigate();
    function changeRoute(){
       navigate("/mindGameDetails");
    }
return( 
    <>
    <div className="task-wrapper">
         <div className="image">
           <img src={MindGameImage} alt="SimonSaysGame" />
         </div>

        <div className="task-info">
            <h1>Simon Says Game</h1>
            <p>Simon Says… Can You Remember?</p>
        </div>
        
        <button  onClick={changeRoute}>Open App</button>
    </div>
    </>
);

}
export default SimonSaysGame;