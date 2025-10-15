
import { useState } from "react";
import { Note } from "../api/notesApi";

interface Props {
  initial?: Note;
  onSubmit: (note: Note) => Promise<void>;
}

export const NoteForm = ({ initial, onSubmit }: Props) => {
  const [note, setNote] = useState<Note>(initial || { title: "", content: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(note);
    setNote({ title: "", content: "" });
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="mb-4">
        <input
          name="title"
          placeholder="Note Title"
          value={note.title}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      <div className="mb-4">
        <textarea
          name="content"
          placeholder="Write your note here..."
          value={note.content}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
      >
        {loading ? "Saving..." : "Save Note"}
      </button>
    </form>
  );
};
// import { useState } from "react";
// import { Note } from "../api/notesApi";

// interface Props {
//   initial?: Note;
//   onSubmit: (note: Note) => Promise<void>;
// }

// export const NoteForm = ({ initial, onSubmit }: Props) => {
//   const [note, setNote] = useState<Note>(initial || { title: "", content: "" });
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setNote({ ...note, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     await onSubmit(note);
//     setNote({ title: "", content: "" });
//     setLoading(false);
//   };

//   return (
//     <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
//       <input
//         name="title"
//         placeholder="Title"
//         value={note.title}
//         onChange={handleChange}
//         required
//       />
//       <textarea
//         name="content"
//         placeholder="Content"
//         value={note.content}
//         onChange={handleChange}
//       />
//       <button type="submit" disabled={loading}>
//         {loading ? "Saving..." : "Save"}
//       </button>
//     </form>
//   );
// };
