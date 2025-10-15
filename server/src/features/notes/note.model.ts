import { Schema, model, Document } from "mongoose";

export interface INote extends Document {
  title: string;
  content: string;
}

const noteSchema = new Schema<INote>(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    content: { type: String, default: "" }
  },
  { timestamps: true }
);

export const Note = model<INote>("Note", noteSchema);
