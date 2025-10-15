
import { Note } from "../api/notesApi";

interface Props {
  notes: Note[];
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

export const NoteList = ({ notes, onEdit, onDelete }: Props) => {
  if (!notes.length) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <p className="text-gray-500 text-lg">No notes yet. Create your first note above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <div
          key={note._id}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-2">{note.title}</h3>
          <p className="text-gray-600 mb-4 whitespace-pre-wrap">{note.content}</p>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(note)}
              className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors font-medium"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(note._id!)}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
// import { Note } from "../api/notesApi";

// interface Props {
//   notes: Note[];
//   onEdit: (note: Note) => void;
//   onDelete: (id: string) => void;
// }

// export const NoteList = ({ notes, onEdit, onDelete }: Props) => {
//   if (!notes.length) return <p>No notes yet.</p>;

//   return (
//     <div>
//       {notes.map((note) => (
//         <div key={note._id} style={{ border: "1px solid #ccc", marginBottom: 8, padding: 8 }}>
//           <h3>{note.title}</h3>
//           <p>{note.content}</p>
//           <button onClick={() => onEdit(note)}>Edit</button>
//           <button onClick={() => onDelete(note._id!)}>Delete</button>
//         </div>
//       ))}
//     </div>
//   );
// };
