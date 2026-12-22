const express = require('express');
const {getAllNotes,postNote,updateNote,delNotes}=require('../controllers/controllers')
const router = express.Router();

router.get('/',getAllNotes)
router.post('/',postNote)
router.put('/:id',updateNote)
router.delete('/:id',delNotes)

module.exports={router}