import {SquarePen,Trash} from 'lucide-react'
import {useNavigate} from 'react-router'
import {useEffect,useState} from 'react'
function HomePage({services}) {
  const nav = useNavigate()
  const editHandler = (id)=>{
    nav(`/note/${id}`)
  }
  const [notes,setNotes]=useState([])
  useEffect(()=>{
    async function get (){
      const m = await services.getAll();
      setNotes(m.all)
    }
    get()
  },[])
  
  return (
    <div className='p-5 flex flex-col md:flex-row justify-around'>
      {notes.forEach(element => {
      return( 
      <div className="card bg-base-100 w-96 shadow-sm shadow-green-400">
        <div className="card-body items-center text-center">
          <h2 className='card-title'>{element.title}</h2>
          <p>{element.content}</p>
          <div className="card-actions flex justify-between w-full">
            <p className='flex-none'>{element.createdAt}</p>
            <div className='flex'>
              <SquarePen className='hover:cursor-pointer' onClick={()=>editHandler()}/>
              <Trash className='text-red-400 hover:cursor-pointer'/>
            </div>

          </div>
        </div>
        
      </div>
      )})}
      <div className="card bg-base-100 w-96 shadow-sm shadow-green-400">
        <div className="card-body items-center text-center">
          <h2 className='card-title'>Note</h2>
          <p>Note description</p>
          <div className="card-actions flex justify-between w-full">
            <p className='flex-none'>date</p>
            <div className='flex'>
     
              <SquarePen className='hover:cursor-pointer'/>
              <Trash className='text-red-400 hover:cursor-pointer'/>
            </div>

          </div>
        </div>
        
      </div>
      
    </div>
  )
}

export default HomePage