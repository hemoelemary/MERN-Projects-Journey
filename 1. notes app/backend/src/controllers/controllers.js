const {noteModel} = require('../models/Note')

const getAllNotes = async (req,res)=>{
    try{

        const getAll = await noteModel.find({})
        res.status(200).json({
            message:'done',
            all:getAll
        })
    }catch(err){
        console.error('error in getAll controller',err)
        res.status(500).json({message:'internal server error'})
    }
    
}

const postNote = async (req,res)=>{
    try{
        const {name,description}=req.body
        const modelCreate = model.create()
    }catch(err){

    }
    res.status(200).json({
        message:'done'
    })
}

const updateNote = async (req,res)=>{
    res.status(200).json({
        message:'done'
    })
}

const delNotes = async (req,res)=>{
    res.status(200).json({
        message:'done'
    })
}



module.exports= {getAllNotes,postNote,updateNote,delNotes}