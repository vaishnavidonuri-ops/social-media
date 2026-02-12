import {useState} from "react"
const Calculator=()=> {

    const [display, setDisplay] = useState("")
    const buttons = ["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"];

    const buttonClick = (value) => {
        if (value === "="){
            calculateResult();
        }
        else if (["+","-","*","/","."].includes(value)){
            handleOperatorClick(value);
        }
        else {
            handleNumberClick(value);
        }

    }

    const handleNumberClick = (number) => {
        setDisplay(display + number)
    }

    const handleOperatorClick = (operator) => {
        setDisplay(display + operator)
    }

    const calculateResult = () => {
        try {
        const result = eval(display)
        setDisplay(result.toString())
        } catch {
        setDisplay("Error")
        }
    }
    const clearInput=() =>{
        setDisplay("");
    };

    return (
        <div className="calculator">
        <h1>calculator</h1>
        <div className="display">{display || "0"}</div>

        <div className="button-grid">
            {buttons.map((btn, index) => (
            <button key={index} onClick={() => buttonClick(btn)}>{btn}</button>
            ))}

            <button className="clear" onClick={clearInput}>C</button>
        </div>
        </div>
    )
}
export default Calculator;
