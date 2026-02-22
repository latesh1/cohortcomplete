import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// function Button(props){
//    function onButtonClick(){
//     props.setCount(props.count+1);
//    }
//    return <button onClick={onButtonClick}>Counter{props.count}</button>
// }
// function Button{props}{
//   function onButtonClick(){
//     props.setCount(count+1);
//   }
//   return React.createElement{
//      'button',{
//       onClick:onButtonClick
//      },
//      `Counter $(props.count)`
//   };
// }
// function onClickHandler(){
//   setCount(count+1);
// }
function App() {
  const [count, setCount] = useState(0);//hook
  // const count1 =0;  throw error because count1 is immutable 
  // count1 =count1+1; but array of element can be changed by updating specific element
function onClickHandler(){
  setCount(count+1);
}
function Button(props){
  return<button  onClick={props.onClickHandler}>Counter{count}</button>;
}
  return (
    <div>
        {/* <Button count ={count} setCount={setCount}></Button>      */}
          {/* <button id ="btn" onClick={onClickHandler}>Counter{count}</button> */}
          <Button onClickHandler={onClickHandler}></Button>
          </div>
  );
}


export default App
