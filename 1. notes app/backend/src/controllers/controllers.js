const {noteModel} = require('../models/Note')

const getAllNotes = async (_,res)=>{
    try{

        const getAll = await noteModel.find().sort({createdAt:-1}) //newest first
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
        const {title,content}=req.body
        const newNote = new noteModel({title:title,content:content})
        await newNote.save();
        res.status(201).json({
            message:'created succefully',
            obj:newNote
        })
    }catch(err){
        res.status(500).json({
            message:err.message
        })
    }
}

const updateNote = async (req,res)=>{
    try{
        const id = req.params.id
        const {title,content}=req.body
        // new:true give the object after updating
       const up = await noteModel.findByIdAndUpdate(id,{title,content},{new:true})
        if(!up){
            return res.status(404).json({
                message:'not found'
            })
        }
       res.status(200).json(
            {message:'note updated successfully',up}
        )
    }catch(err){
        res.status(500).json({
            message:err
        })
    }
    }
    


const delNotes = async (req,res)=>{
    try{
        const id= req.params.id
        const deleted = await noteModel.findByIdAndDelete(id);
        if(!deleted){
            return res.status(404).json({
                message:'note not found'
            })
        }
        return res.status(200).json({
            message:'note deleted successfully',
            note:deleted
        })
    }catch(err){
        return res.status(500).json({
            message:'internal sever error'
        })
    }
    res.status(200).json({
        message:'done'
    })
}

const getById = async (req,res)=>{
    const id = req.params.id
    const note = await noteModel.findById(id)
    if(!note){
        return res.status(400).json({
            message:'not found'
        })
    }
    return res.status(200).json({
        note:note,
        message:'succefully'
    })
}


module.exports= {getAllNotes,postNote,updateNote,delNotes,getById}