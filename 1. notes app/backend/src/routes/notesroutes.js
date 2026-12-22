const express = require('express');
const {getAllNotes,postNote,updateNote,delNotes}=require('../controllers/controllers')
const router = express.Router();

router.get('/',getAllNotes)
router.post('/',postNote)
router.put('/',updateNote)
router.delete('/',delNotes)

module.exports={router}