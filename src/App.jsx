import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import './App.css'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  const saveToLS = (updatedTodos) => {
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  };

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])


  const handleChange = (e) => {
    setTodo(e.target.value)

  }

  const handleAdd = () => {
    const newTodos = [
      ...todos,
      {
        id: uuidv4(),
        todo,
        isCompleted: false,
      },
    ];

    setTodos(newTodos);
    saveToLS(newTodos);
    setTodo("");
  };

  const handleCheckbox = (e) => {
    // console.log(e.target.name)
    let Id = e.target.name
    let index = todos.findIndex(item => {
      return item.id === Id
    })
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    saveToLS(newTodos);
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
    saveToLS(newTodos);
  }

  const handleEdit = (e, id) => {
    let newTodo = todos.filter(i => i.id === id)
    // console.log(newTodo[0])
    setTodo(newTodo[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
    saveToLS(newTodos);
  }

  const toggleFinished=() => {
    setshowFinished(!showFinished)
  }
  
  
  return (
    <>
      <Navbar />
      <div className="container my-4 bg-violet-200 mx-auto w-[90%] rounded-xl px-4 min-h-[70vh]">
        <div className="addTodo">
          <div className="pt-7 pb-1 font-bold text-lg">Add a todo</div>
          <div className="flex gap-3">
            <input onChange={handleChange} name='add' className='bg-white w-1/2' type="text" value={todo} />
            <button onClick={handleAdd} disabled={todo.length<=3} className='cursor-pointer bg-violet-600 hover:bg-violet-800 rounded-lg p-3 py-1 text-white font-bold'>Add</button>
          </div>
        </div>
        <input onChange={toggleFinished} type="checkbox" checked={showFinished} />Show finished
        <div className="yourTodos">

          <h1 className='font-bold text-lg pt-4'>Your Todos</h1>
          {todos.length === 0 && <div>No todos to display</div>}
          {todos.map(item => {
            return (showFinished || !item.isCompleted) && <div key={item.todo} className="flex gap-3 items-center my-2 w-1/4 justify-between">
              <div className='flex gap-2'>
                <input onChange={handleCheckbox} type="checkbox" name={item.id} id="" checked={item.isCompleted} />
                <span className={item.isCompleted ? "line-through" : ""}>{item.todo}</span>
              </div>
              <div className='flex h-full'>
                <button onClick={(e) => { handleEdit(e, item.id) }} className='cursor-pointer bg-violet-600 hover:bg-violet-800 rounded-lg p-3 py-1 text-white font-bold mx-1'>Edit</button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='cursor-pointer bg-violet-600 hover:bg-violet-800 rounded-lg p-3 py-1 text-white font-bold mx-1'>Delete</button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
