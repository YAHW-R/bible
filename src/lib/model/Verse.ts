import { Schema, model, models, Document } from "mongoose";

export interface IVerse extends Document {
    _id: number;
    book: string;
    chapter: number;
    verse_id: number;
    text: string;
    book_id: number;
}

const versesSchema = new Schema({
    _id: { type: Number, require: true, unique: true },
    book: { type: String, require: true },
    chapter: { type: Number, require: true },
    verse_id: { type: Number,require: true },
    text: { type: String, require: true },
    book_id: {type: Number, require: true }
})

export default models.Verse || model<IVerse>("Verse", versesSchema)