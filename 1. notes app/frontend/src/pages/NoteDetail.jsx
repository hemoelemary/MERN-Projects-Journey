import React from 'react'
import {useEffect,useState} from 'react'
import {useParams} from 'react-router'
import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router'
import {toast} from 'react-hot-toast'
function NoteDetail({services}) {
  const [note,setNote]=useState({title:'',content:''})
  const {id} = useParams()
  const nav = useNavigate()
  const formHandler =(e)=>{
    e.preventDefault()
    const formData= new FormData(e.target);
    const obj = Object.fromEntries(formData.entries());
    const {title,content}=obj
    async function updating(){
      let returned = {}
      if(title && content){
        returned =await services.put(id,{title:title,content:content})
      }else if(title){
        returned = await services.put(id,{title:title})
      }else if(content){
        returned = await services.put(id,{content:content})
      }
      console.log(returned)
      nav('/')
      toast.success('Updated successfully')
      return returned
    }
    updating();
  }
  useEffect(()=>{
    async function get(){
      const data = await services.getbyId(id);
      setNote(data.note)
    } 
    get()
  },[])  
  const backHandler=()=>{
    nav('/')
  }

  return (
    <div className='p-7'>
          <div className='flex hover:cursor-pointer' onClick={backHandler}>
            <ChevronLeft /> Back 
          </div>
          <div className='bg-[#15110E] py-5 px-7 my-4'>
              <h2 className='text-xl'>Update Note</h2>
              <form className='flex flex-col gap-4 my-4' onSubmit={formHandler}>
                <label htmlFor="title">Title</label>
                <input type="text" name='title' id='title' placeholder={note.title}  className='rounded-full border border-gray-500 p-3' />
                <label htmlFor="content">Content</label>
                <textarea type="text" name='content' id='content' placeholder={note.content} className='rounded-full border  p-3 border-gray-500' />
                <button className='btn btn-primary w-1/4 self-end'>Update Note</button>
              </form>
          </div>
        </div>
    
  )
}

export default NoteDetail