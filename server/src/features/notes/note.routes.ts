import { Router } from "express";
import { getAllNotes, createNote, updateNote, deleteNote } from "./note.controller";

const router = Router();
router.route("/")
  .get(getAllNotes)
  .post(createNote);

router.route("/:id")
  .put(updateNote)
  .delete(deleteNote);

export default router;
