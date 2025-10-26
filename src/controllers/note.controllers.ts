import { Request, Response } from 'express';
import Note from '../models/note.model';

export const getCreate = async (req: Request, res:Response) =>{
    try {

        res.render('create');
    } catch (error) {
        console.error('Error in getCreate Routes: ', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

export const createNote = async (req: Request, res:Response) =>{
    try {

        const { title, desc } = req.body;
        if(!title || !desc) return res.status(400).json({ message: 'All Fields are required' });

        const note = await Note.create({ title, desc });
        res.redirect('/notes');
    } catch (error) {
        console.error('Error in createNote Routes: ', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

export const getNotes = async (req: Request, res:Response) =>{
    try {
        const notes = await Note.find();
        res.render('notes', {notes});
    } catch (error) {
        console.error('Error in getNotes Routes: ', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

export const updateNote = async ( req:Request, res:Response ) =>{
     try {
        const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if(!note) return res.status(400).json({ message: 'Note not found' });
        res.redirect('/notes');
    } catch (error) {
        console.error('Error in deleteNote Routes: ', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

export const deleteNote = async ( req:Request, res:Response ) =>{
     try {
        const note = await Note.findByIdAndDelete(req.params.id);
        if(!note) return res.status(400).json({ message: 'Note not found' });
        res.redirect('/notes');
    } catch (error) {
        console.error('Error in deleteNote Routes: ', error);
        res.status(500).json({ message: 'Server Error' });
    }
};