import React from 'react'
import { Routes,Route } from 'react-router'
import HomePage from './pages/HomePage'
import CreatePage from './pages/CreatePage'
import toast from 'react-hot-toast'
import NoteDetail from './pages/NoteDetail'
import Navbar from './components/navbar'
import axios from 'axios'
function App() {
  const api = axios.create({
    baseURL:'http://localhost:5001/api/notes',
    headers:{'Content-Type':'application/json'}
  })
  const Services = {
    getAll:()=>api.get('/').then(res=>res.data),
    getbyId:(id)=>api.get(`/${id}`).then(res=>res.data),
    create:(data)=>api.post('/',data).then(res=>res.data),
    put:(id,data)=>api.put(`/${id}`,data).then(res=>res.data),
    delete:(id)=>api.delete(`/${id}`).then(res=>res.data)
  }
  return (
    <>
    {/* toast.success , toast.error */}
    {/* <button onClick={()=>toast.success('success')} className='text-red-500 bg-pink-300'>Click me</button> */}
    <Navbar/>
    <Routes>
      <Route path='/' element={<HomePage services={Services}/>} />
      <Route path='/create' element={<CreatePage services={Services}/>}/>
      <Route path='/note/:id' element={<NoteDetail services={Services}/>}/>

    </Routes>
    </>
  )
}

export default App