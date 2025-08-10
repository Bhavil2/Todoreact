
import './App.css'
import { useState } from 'react'
import { Createtodo } from './components/Createtodo'
import { Todos } from './components/Todo'
function App() {
  // const [count, setCount] = useState(0)
  const[todos , SetTodos] = useState([])

  // fetch("http://localhost:3000/todos")
  // .then(async function(res){
  //   const json = await res.json();
  //   SetTodos(json.todos)
  // })
  return (
    <div>
      <Createtodo> </Createtodo>

      <Todos todos ={todos
      }></Todos>

    </div>
  )

  
}

export default App
