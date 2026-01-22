import { useState } from 'react'
import axios from 'axios'

function Create({onCreate}) {
  const [task,setTask] = useState()

  const handleAdd = async () => {
    if(!task || task.trim === "") return;
      try {
          const result = await axios.post('http://localhost:3001/add', {task: task})
          
          onCreate(result.data)
          setTask('')
          
      } catch(err) {
          console.log(err)
      }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
        handleAdd()
    }
  }

  return (
    <div className='create_form'>
        <input type="text" 
        placeholder='Enter Task' 
        onChange={(e)=>setTask(e.target.value)}
        onKeyDown={handleKeyPress}
        value = {task || ''}
        required 
        />
        <button type="button" onClick={handleAdd}>Add</button>
    </div>
  )
}

export default Create