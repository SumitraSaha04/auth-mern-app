import CalculatorImage from "../../assets/calculatorimg.jpg"
import {Link,useNavigate} from "react-router-dom";
import "./calculator.css"
function Calculator(){
    const navigate=useNavigate();
    function changeRoute(){
       navigate("/calculatorDetails");
    }
return(
    <>
    <div className="task-wrapper">
         <div className="image">
           <img src={CalculatorImage} alt="Calculator" />
         </div>

        <div className="task-info">
            <h1>Calculator</h1>
            <p>Calculate with Ease, Anytime</p>
        </div>
        
        <button  onClick={changeRoute}>Open App</button>
    </div>
    </>
);

}
export default Calculator;