import "./calculatorDetails.css";
import { useState } from "react";
function CalculatorDetailsApp() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const calculate=(expression)=>{
    const tokens=expression.match(/\d+|\+|\-|\*|\//g);//7+8/2*4 converts into array
    console.log(tokens);
    if(!tokens) return "Invalid";

    let firstPass=[];
    let i=0;

    while(i<tokens.length){
        if(tokens[i]==="*"|| tokens[i]==='/'){
            const prev=parseFloat(firstPass.pop());//8
            const next=parseFloat(tokens[i+1]);//2

            let result=0;
            switch(tokens[i]){
                case "*":
                   result=prev*next ;
                   break;

                case "/":
                    if(next==0) return "Divide by 0!";
                    result=prev/next;//8/2=4
                    break; 
                default:
                    return "Invalid Operator";
            }
            firstPass.push(result);//4
            i=i+2;
        }else{
            firstPass.push(tokens[i]);
            i++
        }
      }
      let result=parseFloat(firstPass[0]);//first num
      for(let j=1;j<firstPass.length;j=j+2){
        const operator=firstPass[j];//operator
        const num=parseFloat(firstPass[j+1]);//second num
//Now check which operator
        switch(operator){
            case "+":
                result=result+num;
                break;

            case "-":
                result=result-num;
                break;
            default:
                return "Invalid Operator";
        }
      }
 
       return result;
    }

  

  const handleClick = (value) => {
    if(value==="Clear"){
        setInput("");
        setResult("");
    }else if(value==="=") {
        try{
            const output=calculate(input);
            console.log(output);
        setResult(output);
        }catch(error){
            setResult("Math Error");
        }
       
       
    }else{
         setInput(input+value);
    }
  }

  return (
    <>
      <div className="calculator-wrapper">
        <h1>Calculator</h1>
        <div className="input-screen">
          <input type="text" className="input" value={input} placeholder="0" ></input>
          <input type="text" className="result" value={result}placeholder="Result"></input>
        </div>
        <div className="board">
          {["7"," 8"," 9", "/"].map((i) => (
            <button key={i} onClick={() => handleClick(i)}>
              {i}
            </button>
          ))}
          {["4", "5"," 6", "*"].map((i) => (
            <button key={i} onClick={() => handleClick(i)}>
              {i}
            </button>
          ))}
          {["1"," 2", "3", "-"].map((i) => (
            <button key={i} onClick={() => handleClick(i)}>
              {i}
            </button>
          ))}

          <button onClick={() => handleClick("0")}>0</button>
          <button onClick={() => handleClick("+")}>+</button>
          <button onClick={() => handleClick("=")}>=</button>
          <button onClick={() => handleClick("Clear")} >Clear</button>
        </div>
      </div>
    </>
  );
}
export default CalculatorDetailsApp;
