import React, { useState, useEffect } from 'react';

function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');

  // Load all notes
  const loadNotes = async () => {
    const res = await fetch('http://localhost:5000/api/notes');
    const data = await res.json();
    setNotes(data);
  };

  // Add a note
  const addNote = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const res = await fetch('http://localhost:5000/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    const newNote = await res.json();
    setNotes([...notes, newNote]);
    setText('');
  };

  // Delete a note
  const deleteNote = async (id) => {
    await fetch(`http://localhost:5000/api/notes/${id}`, { method: 'DELETE' });
    setNotes(notes.filter((note) => note.id !== id));
  };

  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial', maxWidth: '600px', margin: '0 auto' }}>
      <h1>📝 Notes App</h1>

      <form onSubmit={addNote} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Enter a note"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ padding: '10px', width: '70%', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '10px 15px', marginLeft: '10px', border: 'none',
          borderRadius: '5px', backgroundColor: '#3498db', color: '#fff', cursor: 'pointer' }}>
          Add
        </button>
      </form>

      <h2>All Notes</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {notes.map((note) => (
          <li key={note.id} style={{
            background: '#ecf0f1', margin: '10px 0', padding: '10px', borderRadius: '5px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <span>{note.text}</span>
            <button onClick={() => deleteNote(note.id)}
              style={{ border: 'none', background: '#e74c3c', color: 'white',
              padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotesApp;
