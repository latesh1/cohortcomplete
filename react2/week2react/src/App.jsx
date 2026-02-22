import { useEffect, useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  let [counterVisible,setcountercisible] = useState(true);
  const[count,setcount]=useState(0);
  return (
    <div>
      
      { counterVisible? <Counter></Counter>:null}
      {counterVisible&& <Counter></Counter>}
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);
console.log("counter");
useEffect(function(){
  console.log("there");
  setInterval(function(){
    console.log("from inside")
  setCount(c=>c+1) 
},1000);},[])
  function increaseCount() {
    setCount(count + 1);
  } 
  function decreaseCount() {
    setCount(count - 1);
  }
  function resetCount() {
    setCount(0);
  }



  return (
    <div>
      <h1 id="text">{count}</h1>
      <button onClick={increaseCount}>Increase Count</button>
             <button onClick={decreaseCount}>decreaseCount </button>
             <button onClick={resetCount}>resetCount </button>

    </div>
  );
}

export default App;
