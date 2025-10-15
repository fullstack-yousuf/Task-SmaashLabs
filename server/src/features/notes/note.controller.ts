import { Request, Response } from "express";
import { asyncHandler } from "../../core/asyncHandler";
import { Note } from "./note.model";

export const getAllNotes = asyncHandler(async (_req, res) => {
  const notes = await Note.find().sort({ createdAt: -1 });
  res.json({ success: true, data: notes });
});

export const createNote = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  const note = await Note.create({ title, content });
  res.status(201).json({ success: true, data: note });
});

export const updateNote = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  const note = await Note.findByIdAndUpdate(id, { title, content }, { new: true });
  if (!note) return res.status(404).json({ success: false, message: "Note not found" });
  res.json({ success: true, data: note });
});

export const deleteNote = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const note = await Note.findByIdAndDelete(id);
  if (!note) return res.status(404).json({ success: false, message: "Note not found" });
  res.json({ success: true, message: "Note deleted" });
});
