import type { Note } from '../services/api';

interface NoteCardProps {
    note: Note;
    onEdit: (note: Note) => void;
    onDelete: (id: number) => void;
}

export const NoteCard = ({ note, onEdit, onDelete }: NoteCardProps) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-semibold text-gray-800 mb-3 line-clamp-2">
                {note.title}
            </h3>
            <p className="text-gray-600 mb-4 line-clamp-4 whitespace-pre-wrap">
                {note.body}
            </p>
            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                    onClick={() => onEdit(note)}
                    className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
                >
                    Edit
                </button>
                <button
                    onClick={() => onDelete(note.id)}
                    className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

