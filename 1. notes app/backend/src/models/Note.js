const mongoose = require('mongoose')
// 1- creat schema
// 2-model based

const noteSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },

},
{
    timestamps:true
})


const noteModel = mongoose.model('Notes',noteSchema)

module.exports = {noteModel}