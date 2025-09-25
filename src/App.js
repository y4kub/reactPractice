import "./App.css";
import { useState } from "react";
function App() {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState([
    { id: 1, title: "Note1" },
    { id: 2, title: "Note 2" },
  ]);
  const [nextId, setNextId] = useState(3); // Initialize the counter
  const [editMode, setEditMode] = useState(false);
  const [isEditable, setIseditable] = useState("");
  const changleTitleHandler = (e) => {
    setTitle(e.target.value);
  };
  const submitHandler = (e) => {
    e.preventDefault();
    if (title.trim() === "") {
      return alert("Please add your text");
    }
    const createNote = { id: nextId, title: title };
    setNotes([...notes, createNote]);
    setNextId((prevId) => prevId + 1);
    setTitle("");
  };
  const removeNotesHandler = (noteId) => {
    const updatedNotes = notes.filter((item) => item.id !== noteId);
    setNotes(updatedNotes);
  };
  return (
    <div className="App">
      <form onSubmit={submitHandler}>
        <input type="text" value={title} onChange={changleTitleHandler} />
        <button type="submit">Add</button>
      </form>
      <div className="noteList">
        <h2>To-do List</h2>
        <ul>
          {notes.map((note) => {
            return (
              <li key={note.id}>
                <span>
                  {note.id}
                  {note.title}
                </span>
                <button>Edit</button>
                <button onClick={() => removeNotesHandler(note.id)}>
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default App;
