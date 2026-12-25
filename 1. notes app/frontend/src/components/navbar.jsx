import React from 'react'
import {Plus} from 'lucide-react'
import { useNavigate } from 'react-router'
function Navbar() {
  const nav = useNavigate()
  const addHandler = ()=>{
    nav('/create')
  }
  return (
    <header className='bg-base-300 border-b border-base-content/10'>
        <div className='flex p-4 justify-between'>
            <h1 className='text-2xl text-green-500'>Think Board</h1>
            <button className="btn btn-primary" onClick={addHandler}><Plus/> Create Note</button>
        </div>
    </header>
  )
}

export default Navbar