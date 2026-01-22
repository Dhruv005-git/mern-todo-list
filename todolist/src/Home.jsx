import { useState } from 'react'
import Create from './Create'
import { useEffect } from 'react'
import axios from 'axios'
import { BsFillTrashFill, BsCircleFill, BsFillCheckCircleFill } from "react-icons/bs";

function Home() {
    const [todos,setTodos] = useState([])
    const [isLoading,setIsLoading] = useState(true)
    useEffect(()=>{
        axios.get('http://localhost:3001/get')
        .then(result => {
            setTodos(result.data)
            setIsLoading(false)
        })
        .catch(err => console.log(err))
    },[])

    const handleEdit = async (id, currentStatus) => {
    try {
        const newStatus = !currentStatus;

        await axios.put('http://localhost:3001/update/'+id, { done: newStatus })
        
        setTodos(prevTodos => 
            prevTodos.map(todo => {
                if (todo._id === id) {
                    return { ...todo, done: newStatus } 
                } else {
                    return todo 
                }
            })
        )
    } catch (error) {
        console.log(error)
    }
}

    const handleDelete = async (id) => {
        try {
            await axios.delete('http://localhost:3001/delete/'+id)
            //location.reload() OLD BAD WAY
            setTodos(prevTodos => prevTodos.filter(todo => todo._id !== id))
        } catch (error) {
            console.log(error)
        }
    }

    const addTodoToState = (newTask) => {
        setTodos(prevTodos => [...prevTodos,newTask])
    }

  return (
    <div className="home">
        <h2>Todo List</h2>
        <Create onCreate={addTodoToState}/>
        {isLoading ? (
            <div><h2>Loading...</h2></div>
        )
        :todos.length === 0
            ?
            (<div><h2>No Record</h2></div>)
            :
            (todos.map(todo => (
                <div className='task' key={todo._id}>
                    <div className='checkbox' onClick={() => handleEdit(todo._id, todo.done)}>
                        {todo.done ? <BsFillCheckCircleFill className='icon'/>
                        : <BsCircleFill className='icon'/>}
                        <p className={todo.done ? "line_through" : ""}>{todo.task}</p>
                    </div>
                    <div>
                        <span><BsFillTrashFill className='icon' onClick={()=>{handleDelete(todo._id)}}/></span>
                    </div>
                </div>
            )))
        }
    </div>
  )
}

export default Home