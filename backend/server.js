const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 5000;

let notes = [];
let id = 1;

app.use(cors());
app.use(bodyParser.json());

// ✅ Root shows notes array
app.get('/', (req, res) => {
  res.json(notes);
});

// Get all notes (API)
app.get('/api/notes', (req, res) => {
  res.json(notes);
});

// Add a note
app.post('/api/notes', (req, res) => {
  const { text } = req.body;
  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Note text is required' });
  }
  const newNote = { id: id++, text: text.trim() };
  notes.push(newNote);
  res.json(newNote);
});

// Delete a note
app.delete('/api/notes/:id', (req, res) => {
  const noteId = parseInt(req.params.id);
  notes = notes.filter((note) => note.id !== noteId);
  res.json({ message: 'Note deleted', notes });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
