import React from 'react'
import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router'
import {toast} from 'react-hot-toast'
function CreatePage({services}) {
  const nav = useNavigate()
  const backHandler=()=>{
    nav('/')
  }
  console.log(services)
  const formHandler = async (e)=>{
    e.preventDefault()
    const formData = new FormData(e.target)
    const form = Object.fromEntries(formData.entries())
    try{
      console.log(form)
      await services.create(form)
      nav('/')
      toast.success('created successfully')
    }catch(err){
      return err
    }
  }
  return (
    <div className='p-7'>
      <div className='flex hover:cursor-pointer' onClick={backHandler}>
        <ChevronLeft /> Back 
      </div>
      <div className='bg-[#15110E] py-5 px-7 my-4'>
          <h2 className='text-xl'>Create New Note</h2>
          <form className='flex flex-col gap-4 my-4' onSubmit={formHandler}>
            <label htmlFor="title">Title</label>
            <input type="text" name='title' id='title' placeholder='Note title' className='rounded-full border border-gray-500 p-3' />
            <label htmlFor="content">Content</label>
            <textarea type="text" name='content' id='content' placeholder='Content' className='rounded-full border  p-3 border-gray-500' />
            <button className='btn btn-primary w-1/4 self-end'>Create Note</button>
          </form>
      </div>
    </div>

  )
}

export default CreatePage