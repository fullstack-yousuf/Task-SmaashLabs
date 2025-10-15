import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

export interface Note {
  _id?: string;
  title: string;
  content?: string;
}

export const api = axios.create({ baseURL: BASE_URL });

export const NotesAPI = {
  getAll: () => api.get("/notes"),
  create: (note: Note) => api.post("/notes", note),
  update: (id: string, note: Note) => api.put(`/notes/${id}`, note),
  delete: (id: string) => api.delete(`/notes/${id}`)
};
