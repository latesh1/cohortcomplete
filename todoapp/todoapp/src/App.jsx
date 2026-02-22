import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [todos, settodos] = useState([
    {
    title:"wake up",
    description:"at 8 pm",
    done:false,
  },
]);
function addtodo(){
  let newarray =[];
  for(let i =0;i<todos.length;i++){
    newarray.push(todos[i]);
  }
  newarray.push({
     title:document.getElementById("title").value,
    description:document.getElementById("description").value,
    done:true,
  });
  settodos(newarray);
  // setTodos[...newArray,{
//      title:document.getElementById("title").value,
//      description:document.getElementById("description").value,
//      done:true,
// }]);
}
 
  return (
    <div>
      <input id="title" type="text" placeholder='title'></input>
      <input id="description" type="text" placeholder='description'></input>
      <br />
            <button onClick={addtodo}>add todo</button>
   <br />
   {todos.map((todo)=>(<Todo
      title={todo.title}
      description={todo.description}
      done ={todo.done}
   />
))}
    </div>
  );
}
function Todo(props){
  return(
    <div>
      <h1>{props.title}</h1>
      <h1>{props.description}</h1>
      <h1>{props.done?"task is done":"task is not done"}</h1>

    </div>

  )

}

export default App
