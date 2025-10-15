import express from "express";
import cors from "cors";
import { json } from "body-parser";
import notesRouter from "./features/notes/note.routes";
import { errorHandler } from "./core/errorHandler";

export const app = express();

app.use(cors());
app.use(json());

app.use("/api/notes", notesRouter);

app.use(errorHandler);
