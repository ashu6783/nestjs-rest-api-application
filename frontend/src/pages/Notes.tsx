import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { notesAPI } from '../services/api';
import type { Note, CreateNoteData } from '../services/api';
import { NoteCard } from '../components/NoteCard';
import { NoteForm } from '../components/NoteForm';

export const Notes = () => {
    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingNote, setEditingNote] = useState<Note | null>(null);
    const { logout } = useAuth();

    const fetchNotes = async () => {
        try {
            setLoading(true);
            const response = await notesAPI.getAll();
            setNotes(response.data);
            setError('');
        } catch (err: any) {
            setError('Failed to fetch notes. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    const handleCreate = async (data: CreateNoteData) => {
        try {
            const response = await notesAPI.create(data);
            setNotes([response.data, ...notes]);
            setShowForm(false);
            setError('');
        } catch (err: any) {
            setError('Failed to create note. Please try again.');
            console.error(err);
        }
    };

    const handleUpdate = async (id: number, data: CreateNoteData) => {
        try {
            const response = await notesAPI.update(id, data);
            setNotes(notes.map((note) => (note.id === id ? response.data : note)));
            setEditingNote(null);
            setError('');
        } catch (err: any) {
            setError('Failed to update note. Please try again.');
            console.error(err);
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Are you sure you want to delete this note?')) {
            return;
        }

        try {
            await notesAPI.delete(id);
            setNotes(notes.filter((note) => note.id !== id));
            setError('');
        } catch (err: any) {
            setError('Failed to delete note. Please try again.');
            console.error(err);
        }
    };

    const handleEdit = (note: Note) => {
        setEditingNote(note);
        setShowForm(true);
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingNote(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <nav className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <h1 className="text-2xl font-bold text-gray-800">Notes Mania</h1>
                        <button
                            onClick={logout}
                            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {error && (
                    <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                        {error}
                    </div>
                )}

                <div className="mb-6 flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-gray-800">
                        {notes.length} {notes.length === 1 ? 'Note' : 'Notes'}
                    </h2>
                    {!showForm && (
                        <button
                            onClick={() => setShowForm(true)}
                            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
                        >
                            + New Note
                        </button>
                    )}
                </div>

                {showForm && (
                    <div className="mb-8">
                        <NoteForm
                            note={editingNote}
                            onSubmit={editingNote ? (data) => handleUpdate(editingNote.id, data) : handleCreate}
                            onCancel={handleCancel}
                        />
                    </div>
                )}

                {loading ? (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                        <p className="mt-4 text-gray-600">Loading notes...</p>
                    </div>
                ) : notes.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-lg shadow-md">
                        <p className="text-gray-600 text-lg">No notes yet. Create your first note!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {notes.map((note) => (
                            <NoteCard
                                key={note.id}
                                note={note}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

