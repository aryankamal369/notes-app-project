import React, { useState } from 'react'


const App = () => {
  const [title, setTitle] = useState('')
  const [data, setData] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault();
    console.log(title);
    console.log(data);

    const copyTask = [...task];

    copyTask.push({title, data})

    setTask(copyTask)

    setTitle('')
    setData('')
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task]
    copyTask.splice(idx, 1)

    setTask(copyTask)
  }


  return (
    <div className='h-screen bg-black text-white px-20'>

      <form onSubmit={(e)=>{
        submitHandler(e)
      }} 
      className='flex items-start justify-between gap-4 py-10' >
      <div className='flex items-start flex-col gap-4 w-1/2 '>

        <input type="text" placeholder='Enter notes heading' className='px-5 py-2 w-full border-2 outline-none rounded' 
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
        }}
        />

        <textarea type="text" placeholder='Write Details' className='px-5 py-2 h-32 items-start flex-row w-full border-2 outline-none rounded' 
        value={data}
        onChange={(e)=>{
          setData(e.target.value)
        }}
        />

        <button className='bg-white text-black px-5 py-2 w-full outline-none rounded'>Add Notes</button>

      </div>

      <img src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png" alt="" className='h-60 rotate-y-180'/>

      </form>

      <div className='flex-col flex gap-5'>
        <h1 className='text-xl font-bold'>Your notes</h1>
        <div className='flex flex-wrap gap-5'>
          {task.map(function(elem, idx){

            return <div key={idx} className="relative flex flex-col px-5 py-5 items-start justify-between h-52 w-40 rounded-2xl text-black border bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover bg-no-repeat bg-center">
            <div>
              <h3 className='font-bold'>{elem.title}</h3>
              <p className=''>{elem.data}</p>
            </div>

            <button onClick={()=>{
              deleteNote(idx)
            }}
            
            className='rounded-full cursor-pointer active:scale-95 text-xs font-bold bg-red-600 text-white w-full py-1'>Delete</button>
            </div>
          })}
          
        </div>
      </div>

    </div>
  )
}

export default App
