import { useState } from "react";
import "./App.css";

import 'bootstrap/dist/css/bootstrap.min.css';
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount } from "./redux/counterslice";


function App() {
  const mycounter=useSelector((state)=>state.counter.value);
  const dispatch=useDispatch();
  console.log(mycounter);
  const [mynumber, setmynumber] = useState(0)

  return (
    <div className="App">
  
    <h1>counter start from {mycounter}</h1>
    <button onClick={()=>dispatch(increment())}>+</button>
    <button onClick={()=>dispatch(decrement())}>-</button>
    <h5>Give a new number to add</h5>
    <input type="text" onChange={(e)=>setmynumber(e.target.value)}/>
    <button onClick={()=>dispatch(incrementByAmount(parseInt(mynumber)))} >add</button>

    </div>
  );
}

export default App;
