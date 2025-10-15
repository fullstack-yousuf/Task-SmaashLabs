"use client"
import { Note, NotesAPI } from "../../api/notesApi";
import { Loader } from "../../components/Loader";
import { NoteForm } from "../../components/NoteForm";
import { NoteList } from "../../components/NoteList";
import React,{ useEffect, useState } from "react";

export default function page() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Note | null>(null);

  const loadNotes = async () => {
    setLoading(true);
    const { data } = await NotesAPI.getAll();
    setNotes(data.data);
    setLoading(false);
  };

  useEffect(() => { loadNotes(); }, []);

  const handleSave = async (note: Note) => {
    if (editing) {
      const { data } = await NotesAPI.update(editing._id!, note);
      setNotes(notes.map(n => n._id === editing._id ? data.data : n));
      setEditing(null);
    } else {
      const { data } = await NotesAPI.create(note);
      setNotes([data.data, ...notes]);
    }
  };

  const handleDelete = async (id: string) => {
    await NotesAPI.delete(id);
    setNotes(notes.filter(n => n._id !== id));
  };

  return (
    
    <div style={{ maxWidth: 800, margin: "30px auto" }}>
      <h1>📝 Notes Manager</h1>
      <NoteForm initial={editing || undefined} onSubmit={handleSave} />
      {loading ? <Loader /> : (
        <NoteList notes={notes} onEdit={setEditing} onDelete={handleDelete} />
      )}
    </div>
  );
}
