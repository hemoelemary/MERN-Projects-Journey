import {SquarePen,Trash} from 'lucide-react'
import {useNavigate} from 'react-router'
import {useEffect,useState} from 'react'
import {toast} from 'react-hot-toast'
function HomePage({services}) {
  const nav = useNavigate()
  const editHandler = (id)=>{
    nav(`/note/${id}`)
  }
  const deleteHandler = async(id)=>{
    await services.delete(id) 
    toast.success('deleted successfully')
  }
  const [notes,setNotes]=useState([])
  const [loading,isLoading]=useState(true)
  useEffect(()=>{
    async function get (){
      const m = await services.getAll();
      setNotes(m.all)
      isLoading(false)
    }
    get()
  
  })
  if (loading){
    return(
      <span className="loading loading-dots loading-xs"></span>
    )
  }else{

  
  return (
    <div className='p-5 flex flex-col justify-center items-center md:flex-row gap-5 flex-wrap'>
      {notes.map(element => {
        const isodate = element.createdAt;
        const date = new Date(isodate);
        const formatted = date.toLocaleDateString('en-GB',{
          day:'numeric',
          month:'long',
          year:'numeric'
        }).toLowerCase()
      return( 
      <div key={element._id} className="card bg-base-100 w-1/2 md:w-1/4 shadow-sm shadow-green-400">
        <div className="card-body items-center text-center">
          <h2 className='card-title'>{element.title}</h2>
          <p>{element.content}</p>
          <div className="card-actions flex justify-center md:justify-between w-full">
            <p className='flex-none'>{formatted}</p>
            <div className='flex'>
              <SquarePen className='hover:cursor-pointer' onClick={()=>editHandler(element._id)}/>
              <Trash className='text-red-400 hover:cursor-pointer' onClick={()=>deleteHandler(element._id)}/>
            </div>

          </div>
        </div>
        
      </div>
      )
      }
      )
      }

    </div>
  )
}
}

export default HomePage