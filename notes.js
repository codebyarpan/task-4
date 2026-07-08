const noteInput = document.getElementById('noteInput');
const addNoteBtn = document.getElementById('addNoteBtn');
const noteList = document.getElementById('noteList');

// Load notes from localStorage
function getNotes() {
  return JSON.parse(localStorage.getItem('notes')) || [];
}

function saveNotes(notes) {
  localStorage.setItem('notes', JSON.stringify(notes));
}

function renderNotes() {
  const notes = getNotes();
  noteList.innerHTML = '';

  notes.forEach((note, index) => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = note;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
      const updatedNotes = getNotes();
      updatedNotes.splice(index, 1);
      saveNotes(updatedNotes);
      renderNotes();
    });

    li.appendChild(span);
    li.appendChild(removeBtn);
    noteList.appendChild(li);
  });
}

function addNote() {
  const text = noteInput.value.trim();
  if (text === '') return;

  const notes = getNotes();
  notes.push(text);
  saveNotes(notes);

  noteInput.value = '';
  renderNotes();
}

addNoteBtn.addEventListener('click', addNote);
noteInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addNote();
});

renderNotes();
