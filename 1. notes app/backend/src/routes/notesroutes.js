const express = require('express');
const {getAllNotes,postNote,updateNote,delNotes, getById}=require('../controllers/controllers')
const router = express.Router();

router.get('/',getAllNotes)
router.get('/:id',getById)
router.post('/',postNote)
router.put('/:id',updateNote)
router.delete('/:id',delNotes)
module.exports={router}