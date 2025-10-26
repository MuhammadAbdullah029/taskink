import express from 'express';
import { createNote, deleteNote, getCreate, getNotes, updateNote } from '../controllers/note.controllers';

const router = express.Router();

// Frontend

router.get('/create', getCreate);

router.post('/create', createNote);
router.get('/notes', getNotes);
router.get('/delete/:id', deleteNote);
router.post('/update/:id', updateNote);

export default router;