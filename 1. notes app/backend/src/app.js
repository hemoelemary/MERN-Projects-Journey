const express = require('express');
const {router} = require('./routes/notesroutes');
const { conn } = require('./config/db');
const dotenv = require('dotenv')
const app = express()
dotenv.config()

console.log(process.env.Mongo_URI)
const PORT = process.env.PORT || 5001
// middleware
app.use(express.json())
//       prefix      routing object
app.use('/api/notes',router)
conn()


// mongodb+srv://darelemary_db_user:7NWcSjkln9QzvPxf@cluster0.pbkl83k.mongodb.net/

//endpoint
// an endpoint is a combination of a URL + HTTP method that lets the client interact with a specific resource

// app.get('/api/notes',(req,res)=>{  
//     res.status(200).send('you got 5 notes');
// })

// app.post('/api/notes',(req,res)=>{
//     res.status(201).json({
//         message:'post created successfully'
//     })
// })

// app.put('/api/notes/:id',(req,res)=>{
//     const id = req.params.id
//     res.status(201).json({
//         message:'post updated successfully'
//     })
// })

// app.delete('/api/notes/:id',(req,res)=>{
//     const id = req.params.id
//     res.status(201).json({
//         message:'post deleted successfully'
//     })
// })

app.listen(PORT,()=>{
    console.log('server started on port',PORT)
})