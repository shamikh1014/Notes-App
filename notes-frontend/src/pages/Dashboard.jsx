import React, { useEffect, useState } from 'react';
import API from '../api';
import NoteForm from '../components/NoteForm';

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [editing, setEditing] = useState(null);

  const loadNotes = async () => {
    try {
      const res = await API.get('/api/notes');
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const addNote = async (data) => {
    try {
      const res = await API.post('/api/notes', data);
      setNotes((prev) => [res.data, ...prev]);
    } catch (err) {
      alert('Error creating note');
    }
  };

  const updateNote = async (id, data) => {
    try {
      const res = await API.put(`/api/notes/${id}`, data);
      setNotes((prev) => prev.map((n) => (n._id === id ? res.data : n)));
      setEditing(null);
    } catch (err) {
      alert('Error updating note');
    }
  };

  const deleteNote = async (id) => {
    if (!confirm('Delete this note?')) return;
    try {
      await API.delete(`/api/notes/${id}`);
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      alert('Error deleting note');
    }
  };

  return (
    <div>
      <h2>Notes Dashboard</h2>
      <NoteForm onSubmit={addNote} />
      <hr />
      {notes.map((note) => (
        <div key={note._id} style={{ border: '1px solid #ddd', padding: 8, margin: 6 }}>
          {editing === note._id ? (
            <NoteForm
              initial={{ title: note.title, description: note.description }}
              onSubmit={(data) => updateNote(note._id, data)}
            />
          ) : (
            <>
              <h3>{note.title}</h3>
              <p>{note.description}</p>
              <button onClick={() => setEditing(note._id)}>Edit</button>
              <button onClick={() => deleteNote(note._id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
