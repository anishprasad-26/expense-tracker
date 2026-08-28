import { useState, useEffect } from "react";
export default function Expense(){

    const[expense, setExpense]=useState({description:"",amount:""})
    const[expenses,setExpenses]=useState(()=>{
        const savedExpenses= localStorage.getItem("expenses")
        return savedExpenses ? JSON.parse(savedExpenses) : [];
    })

    useEffect(()=>{
        localStorage.setItem("expenses", JSON.stringify(expenses))
    },[expenses])

    function handleDescription(evt){
        setExpense({...expense,description:evt.target.value})
        
    }
    function handleAmount(evt){
        setExpense({...expense,amount:evt.target.value})
        
    }

    function handleAddTask(){
        if(expense.description!=="" && expense.amount!==""){
        setExpenses([...expenses,expense]);
        setExpense({description:"",amount:""});
        }
    }

    function handleKeyDown(evt) {
        if (evt.key === "Enter") {
            handleAddTask();
        }
    }

    function deleteTask(index){
        const updatedExpenses = expenses.filter((_,i)=>{
             return i !==index
        })
        setExpenses(updatedExpenses);
    }
     const Total= expenses.reduce((prev,next)=>{
        return prev + Number(next.amount);
    },0)


    return(
        <div className="container">
            <h2>Expense Tracker</h2>
            <span className="desc">Description:</span>
            <input type="text" 
                   placeholder="Enter Description" 
                   value={expense.description}
                   onChange={handleDescription}/>
                <br/>
            <span className="amt">Amount:</span>
            <input type="number" 
                   placeholder="Enter Amount" 
                   value={expense.amount}
                   onChange={handleAmount}
                   onKeyDown={handleKeyDown}
                   className="amount-box"/><br/>
            <button  className="add-btn" onClick={handleAddTask}>Add Expense</button>
            <hr/>
            <ul>
                {expenses.map((item,idx)=>{
                    return (<li key={idx}>
                                <span className="item-description">{item.description}</span>
                                <span className="amount-description">₹{item.amount}</span>
                                <button className="delete-btn" onClick={()=> deleteTask(idx)}>Delete</button>
                            </li>);
                })}
            </ul><hr/>
            <span className="total-display">Total: ₹{Total}</span>
        </div>
    );

}