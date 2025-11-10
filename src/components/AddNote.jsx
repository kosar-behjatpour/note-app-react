import { useState } from "react";

function AddNote({onAddNote}) {
  const [noteTitle, setNoteTitle] = useState("");
  const [noteDes, setNoteDes] = useState("");
//   const [notes, setNotes] = useState([]);   
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!noteTitle || !noteDes) return alert("please complete form");
    const newNotes = {
      noteTitle,
      noteDes,
      id: Date.now(),
      isCompelet: false,
      createdAt: new Date().toISOString(),
    };
    
    onAddNote(newNotes);
    setNoteTitle("");
    setNoteDes("");
    
    console.log(onAddNote);
  };

  return (
    <div className="add-new-note">
      <form className="note-form" onSubmit={handleSubmit}>
        <input
          value={noteTitle}
          className="text-field"
          type="text"
          onChange={(e) => setNoteTitle(e.target.value)}
        />
        <input
          value={noteDes}
          className="text-field"
          type="text"
          onChange={(e) => setNoteDes(e.target.value)}
        />
        <button type="submit" className="btn btn--primary">
          Add New Note
        </button>
      </form>
    </div>
  );
}

export default AddNote;
