const mongoose = require('mongoose');
const conn = async ()=>{
    try{
        await mongoose.connect(process.env.Mongo_URI);
        console.log('mongo db connected')
    }catch(err){
        console.error(err)
        process.exit(1)
    }
}


module.exports = {conn}