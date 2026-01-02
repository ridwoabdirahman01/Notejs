 const noteInput = document.getElementById("note-input");
const contentInput = document.getElementById("note-content");
const createBtn = document.querySelector(".NoteTitle button");
const meetingSection = document.querySelector(".meeting");
const template = document.querySelector(".meetingNote.template");
const searchInput = document.getElementById("search-input");

let notes = [];

// Create Note
createBtn.addEventListener("click", () => {
  const title = noteInput.value.trim();
  const content = contentInput.value.trim();

  if (!title || !content) {
    alert("Fadlan buuxi title & content");
    return;
  }

  const note = {
    id: Date.now(),
    title,
    content
  };

  notes.push(note);
  renderNotes();

  noteInput.value = "";
  contentInput.value = "";
});

// 🔍 Search Event
searchInput.addEventListener("input", () => {
  renderNotes(searchInput.value.toLowerCase());
});

// Render Notes
function renderNotes(searchText = "") {
  document
    .querySelectorAll(".meetingNote:not(.template)")
    .forEach(noteEl => noteEl.remove());

  notes
    .filter(note =>
      note.title.toLowerCase().includes(searchText) ||
      note.content.toLowerCase().includes(searchText)
    )
    .forEach(note => {
      // ⬇️ HALKAN ayaa clone lagu beddelay
      const noteElement = template.cloneNode(true);

      noteElement.style.display = "flex";
      noteElement.classList.remove("template");

      noteElement.querySelector(".note-title").textContent = note.title;
      noteElement.querySelector(".note-content").textContent = note.content;

      noteElement.querySelector(".btn_del").onclick = () => deleteNote(note.id);
      noteElement.querySelector(".btn_Edit").onclick = () => editNote(note.id);

      meetingSection.appendChild(noteElement);
    });
}

// Delete
function deleteNote(id) {
  notes = notes.filter(note => note.id !== id);
  renderNotes(searchInput.value.toLowerCase());
}

// Edit
function editNote(id) {
  const note = notes.find(note => note.id === id);
  noteInput.value = note.title;
  contentInput.value = note.content;
  deleteNote(id);
}
