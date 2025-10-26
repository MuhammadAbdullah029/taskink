import mongoose, { Document } from "mongoose";

export interface INote extends Document{
    title: string;
    desc: string;
}

const notesSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    desc: {
        type: String,
        required: true
    },

}, { timestamps: true });

const Note = mongoose.model<INote>('Note', notesSchema);
export default Note;